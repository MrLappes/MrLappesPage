import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  createPlatePayload, cutText, eatIntentUrl, eatLink, eatQrLink, eatWebUrl, isAndroid, isPostId,
  postUrl, trackIntentUrl, trackLink,
} from './links.js'
import { withConfig } from '../../test/helpers.js'

const golden = JSON.parse(readFileSync('test/payload-golden.json', 'utf8'))

const post = {
  id: 'abcdefghijkl',
  title: 'Linsen-Dal mit Reis',
  caption: 'Schnell, günstig, sättigend.',
  ingredients: [{ name: 'Rote Linsen', amount: 200, unit: 'g' }],
}

function fromBase64Url(value) {
  const b64 = value.replace(/-/g, '+').replace(/_/g, '/')
  return Uint8Array.from(atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4)), (c) => c.charCodeAt(0))
}
const decode = (p) => JSON.parse(new TextDecoder().decode(fromBase64Url(createPlatePayload(p))))
const graphemes = (text) => [...new Intl.Segmenter().segment(text)].length

describe('links', () => {
  it('post ids are 12 URL-safe characters', () => {
    expect(isPostId('abcdefghijkl')).toBe(true)
    expect(isPostId('AB_-09zzZZyy')).toBe(true)
    for (const bad of ['short', 'abcdefghijklm', 'abcdefghijk!', '../../etc/x', '', null, undefined, 12]) expect(isPostId(bad)).toBe(false)
  })

  it('builds the public post and track links', () => {
    expect(postUrl('abcdefghijkl')).toBe('https://plate-pal.de/recipes/p/abcdefghijkl')
    expect(trackLink('abcdefghijkl')).toBe('https://plate-pal.de/go/track/abcdefghijkl')
  })

  it('builds the Tracker intent with the tester steps page as fallback', () => {
    expect(trackIntentUrl('abcdefghijkl')).toBe('intent://plate-pal.de/go/track/abcdefghijkl#Intent;scheme=https;package=com.platepal.platepaltracker;S.browser_fallback_url=' + encodeURIComponent('https://plate-pal.de/go/test/tracker') + ';end')
  })

  it('the Tracker intent falls back to the store page once the app is out of testing', () => {
    withConfig({ tracker: { testing: false } }, () => {
      expect(trackIntentUrl('abcdefghijkl')).toContain('S.browser_fallback_url=' + encodeURIComponent('https://play.google.com/store/apps/details?id=com.platepal.platepaltracker') + ';end')
    })
  })

  it('the create-plate payload decodes to name, description and ingredient names only', () => {
    expect(decode(post)).toEqual({ v: 1, source: 'platepal-tracker', name: 'Linsen-Dal mit Reis', description: 'Schnell, günstig, sättigend.', ingredients: ['Rote Linsen'] })
    expect(createPlatePayload(post)).toMatch(/^[A-Za-z0-9_-]+$/)
  })

  it('omits an empty description', () => {
    expect(decode({ ...post, caption: '' })).not.toHaveProperty('description')
    expect(decode({ ...post, caption: undefined })).not.toHaveProperty('description')
  })

  it('matches the Tracker app byte for byte (golden vectors from buildPlatePalCreateUri)', () => {
    for (const [name, { post: fixture, d }] of Object.entries(golden)) {
      expect(createPlatePayload(fixture), name).toBe(d)
    }
  })

  it('cuts a title in UTF-16 units without splitting a grapheme', () => { // Review Focus 4
    const flag = '🇩🇪' // one grapheme, 4 units
    expect(decode({ ...post, title: 'a' + flag.repeat(20) }).name).toBe('a' + flag.repeat(12))
    expect(cutText('ä'.repeat(49) + flag, 50)).toBe('ä'.repeat(49))
    expect(cutText('e\u0301'.repeat(30), 50)).toBe('e\u0301'.repeat(25)) // 50 units, no lone accent
  })

  it('drops zero-width joiners like the app, so a ZWJ emoji becomes its parts', () => {
    expect(decode({ ...post, title: '👨\u200d👩\u200d👧' }).name).toBe('👨👩👧')
  })

  it('cuts the title at 50 and the description at 300 units like the app', () => {
    const d = decode({ ...post, title: 'a'.repeat(80), caption: 'b'.repeat(400) })
    expect(d.name).toHaveLength(50)
    expect(d.description).toHaveLength(300)
  })

  it('cutText leaves short text and handles non-strings', () => {
    expect(cutText('abc', 5)).toBe('abc')
    expect(cutText('abcdef', 3)).toBe('abc')
    expect(cutText(undefined, 3)).toBe('')
  })

  it('has no link for an empty name', () => {
    const empty = { ...post, title: ' \u200b\n ' }
    expect(createPlatePayload(empty)).toBeNull()
    expect(eatLink(empty)).toBeNull()
    expect(eatWebUrl(empty)).toBeNull()
    expect(eatIntentUrl(empty)).toBeNull()
  })

  it('eatWebUrl is the live create-plate link and is null while the config turns it off', () => {
    expect(eatWebUrl(post)).toBe('https://use.plate-pal.de/create-plate?d=' + createPlatePayload(post))
    withConfig({ platepal: { webCreatePlate: false } }, () => {
      expect(eatWebUrl(post)).toBeNull()
    })
  })

  it('eatLink is the web link with the payload', () => {
    expect(eatLink(post)).toBe('https://use.plate-pal.de/create-plate?d=' + createPlatePayload(post))
  })

  it('eatIntentUrl opens PlatePal and falls back to the web link', () => {
    expect(eatIntentUrl(post)).toBe('intent://create-plate?d=' + createPlatePayload(post) + '#Intent;scheme=platepal;package=com.lappalis.plate_pal;S.browser_fallback_url=' + encodeURIComponent(eatWebUrl(post)) + ';end')
  })

  it('eatIntentUrl falls back to the tester page when the web app does not accept create-plate', () => {
    withConfig({ platepal: { webCreatePlate: false } }, () => {
      expect(eatIntentUrl(post)).toContain('S.browser_fallback_url=' + encodeURIComponent('https://plate-pal.de/go/test/platepal') + ';end')
    })
  })

  it('isAndroid', () => {
    expect(isAndroid('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36')).toBe(true)
    expect(isAndroid('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1')).toBe(false)
    expect(isAndroid('Mozilla/5.0 (X11; Linux x86_64) Chrome/126.0 Safari/537.36')).toBe(false)
    expect(isAndroid('')).toBe(false)
    expect(isAndroid(undefined)).toBe(false)
  })

  it('the Eat QR code holds the short landing link, never the whole create-plate URL', () => {
    expect(eatQrLink(post)).toBe('https://plate-pal.de/go/eat/abcdefghijkl')
    expect(eatQrLink({ ...post, id: 'ab cd/ef&gh?' })).toBe('https://plate-pal.de/go/eat/ab%20cd%2Fef%26gh%3F')
    expect(eatQrLink({ ...post, title: ' ' })).toBeNull()
    const big = {
      ...post,
      caption: 'x'.repeat(300),
      ingredients: Array.from({ length: 50 }, (_, i) => ({ name: `Zutat Nummer ${i} mit einem langen Namen ${'ä'.repeat(70)}`, amount: 1, unit: 'g' })),
    }
    expect(eatLink(big).length).toBeGreaterThan(2900) // too much for a QR code
    expect(eatQrLink(big).length).toBeLessThan(60)
  })
})
