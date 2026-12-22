import { appLinks, installUrl } from '../config/appLinks.js'

const SITE = 'https://plate-pal.de'
// Limits of the create-plate v1 payload (PlatePal accepts name 100, description 500).
// The Tracker app cuts the name at 50 and the description at 300; match it.
const NAME_MAX = 50
const DESCRIPTION_MAX = 300
const INGREDIENT_MAX = 100
const INGREDIENTS_MAX = 50
const PAYLOAD_MAX_BYTES = 16 * 1024

export function isAndroid(userAgent) {
  return typeof userAgent === 'string' && /\bAndroid\b/i.test(userAgent)
}

export function isPostId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{12}$/.test(value)
}

export function postUrl(id) {
  return `${SITE}/recipes/p/${id}`
}

export function trackLink(id) {
  return `${SITE}/go/track/${id}`
}

export function trackIntentUrl(id) {
  const fallback = encodeURIComponent(installUrl('tracker'))
  return `intent://plate-pal.de/go/track/${id}#Intent;scheme=https;package=${appLinks.tracker.packageId};S.browser_fallback_url=${fallback};end`
}

// Cuts by grapheme so an emoji or a combined letter is never split.
export function cutText(text, max) {
  if (typeof text !== 'string' || !text) return ''
  const segments = []
  for (const { segment } of new Intl.Segmenter().segment(text)) {
    if (segments.length === max) break
    segments.push(segment)
  }
  return segments.join('')
}

function toBase64Url(bytes) {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function createPlatePayload(post) {
  const encoder = new TextEncoder()
  const names = (post.ingredients || [])
    .map((ingredient) => cutText(String(ingredient?.name ?? '').trim(), INGREDIENT_MAX))
    .filter(Boolean)
    .slice(0, INGREDIENTS_MAX)
  const description = cutText(post.caption, DESCRIPTION_MAX)
  const build = () => ({
    v: 1,
    source: 'platepal-tracker',
    name: cutText(post.title, NAME_MAX),
    ...(description ? { description } : {}),
    ingredients: names,
  })
  let bytes = encoder.encode(JSON.stringify(build()))
  while (bytes.length > PAYLOAD_MAX_BYTES && names.length > 0) {
    names.pop()
    bytes = encoder.encode(JSON.stringify(build()))
  }
  return toBase64Url(bytes)
}

function webCreatePlate(post) {
  return `${appLinks.platepal.webUrl}/create-plate?d=${createPlatePayload(post)}`
}

// The link PlatePal's web app opens (live); used for the QR code.
export function eatLink(post) {
  return webCreatePlate(post)
}

// Null while the config says the web app does not accept create-plate.
export function eatWebUrl(post) {
  return appLinks.platepal.webCreatePlate ? webCreatePlate(post) : null
}

export function eatIntentUrl(post) {
  const fallback = encodeURIComponent(eatWebUrl(post) ?? installUrl('platepal'))
  return `intent://create-plate?d=${createPlatePayload(post)}#Intent;scheme=platepal;package=${appLinks.platepal.packageId};S.browser_fallback_url=${fallback};end`
}
