import { describe, expect, it } from 'vitest'
import {
  createPlatePayload, cutText, eatIntentUrl, eatLink, eatWebUrl, isAndroid, isPostId,
  postUrl, trackIntentUrl, trackLink,
} from './links.js'
import { withConfig } from '../../test/helpers.js'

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

  it('cuts a title without splitting an emoji', () => { // Review Focus 4
    const family = '👨‍👩‍👧'
    const name = decode({ ...post, title: 'ä'.repeat(49) + family + 'x' }).name
    expect(graphemes(name)).toBe(50)
    expect(name.endsWith(family)).toBe(true)
  })

  it('cuts the title at 50 and the description at 300 like the app', () => {
    const d = decode({ ...post, title: 'a'.repeat(80), caption: 'b'.repeat(400) })
    expect(d.name).toHaveLength(50)
    expect(d.description).toHaveLength(300)
  })

  it('cutText leaves short text and handles non-strings', () => {
    expect(cutText('abc', 5)).toBe('abc')
    expect(cutText('abcdef', 3)).toBe('abc')
    expect(cutText(undefined, 3)).toBe('')
  })

  it('keeps at most 50 ingredient names of 100 characters and drops empty ones', () => {
    const many = Array.from({ length: 60 }, (_, i) => ({ name: i === 3 ? '  ' : `Zutat ${i}` }))
    const d = decode({ ...post, ingredients: many })
    expect(d.ingredients).toHaveLength(50)
    expect(d.ingredients).not.toContain('')
    expect(decode({ ...post, ingredients: [{ name: 'x'.repeat(150) }] }).ingredients[0]).toHaveLength(100)
  })

  it('stays within 16 KiB even with 4-byte characters', () => {
    const wide = Array.from({ length: 50 }, () => ({ name: '😀'.repeat(100) }))
    const bytes = fromBase64Url(createPlatePayload({ ...post, ingredients: wide })).length
    expect(bytes).toBeLessThanOrEqual(16 * 1024)
    expect(decode({ ...post, ingredients: wide }).ingredients.length).toBeGreaterThan(0)
  })

  it('eatWebUrl is null until the web app accepts create-plate', () => {
    expect(eatWebUrl(post)).toBeNull()
    withConfig({ platepal: { webCreatePlate: true } }, () => {
      expect(eatWebUrl(post)).toBe('https://use.plate-pal.de/create-plate?d=' + createPlatePayload(post))
    })
  })

  it('eatLink is the live web link with the payload', () => {
    expect(eatLink(post)).toBe('https://use.plate-pal.de/create-plate?d=' + createPlatePayload(post))
  })

  it('eatIntentUrl opens PlatePal and falls back to the tester page', () => {
    expect(eatIntentUrl(post)).toBe('intent://create-plate?d=' + createPlatePayload(post) + '#Intent;scheme=platepal;package=com.lappalis.plate_pal;S.browser_fallback_url=' + encodeURIComponent('https://plate-pal.de/go/test/platepal') + ';end')
  })

  it('eatIntentUrl falls back to the web link when the web app accepts create-plate', () => {
    withConfig({ platepal: { webCreatePlate: true } }, () => {
      expect(eatIntentUrl(post)).toContain('S.browser_fallback_url=' + encodeURIComponent(eatWebUrl(post)) + ';end')
    })
  })

  it('isAndroid', () => {
    expect(isAndroid('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36')).toBe(true)
    expect(isAndroid('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1')).toBe(false)
    expect(isAndroid('Mozilla/5.0 (X11; Linux x86_64) Chrome/126.0 Safari/537.36')).toBe(false)
    expect(isAndroid('')).toBe(false)
    expect(isAndroid(undefined)).toBe(false)
  })
})
