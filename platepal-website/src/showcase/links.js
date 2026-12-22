import { appLinks, installUrl } from '../config/appLinks.js'

const SITE = 'https://plate-pal.de'
// Port of buildPlatePalCreateUri in the Tracker app (lib/services/data/platepal_share.dart),
// so the website and the app produce the same link for the same recipe. Lengths are
// UTF-16 code units, as PlatePal checks them. The contract allows 100 / 500; the plate
// form accepts 50 / 300.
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

const LIST_MARKER = /^(?:[-*\u2013\u2014]+\s*|\d{1,2}[.)]\s+)/

// C0/C1 controls, zero-width and bidi override/isolate characters, unpaired surrogates.
function isForbidden(code) {
  return code < 0x20 || (code >= 0x7f && code <= 0x9f) || (code >= 0x200b && code <= 0x200f)
    || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)
    || code === 0xfeff || (code >= 0xd800 && code <= 0xdfff)
}

function sanitize(input, keepNewlines = false) {
  const normalized = String(input ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  let out = ''
  for (const char of normalized) {
    const code = char.codePointAt(0)
    if (code === 0x0a || code === 0x09) out += keepNewlines ? char : ' '
    else if (!isForbidden(code)) out += char
  }
  return (keepNewlines ? out : out.replace(/\s+/g, ' ')).trim()
}

// At most `max` UTF-16 units, never splitting a grapheme.
export function cutText(text, max) {
  if (typeof text !== 'string' || !text) return ''
  if (text.length <= max) return text
  let out = ''
  for (const { segment } of new Intl.Segmenter().segment(text)) {
    if (out.length + segment.length > max) break
    out += segment
  }
  return out.trimEnd()
}

function ingredientNames(post) {
  const result = []
  const seen = new Set()
  for (const ingredient of post.ingredients || []) {
    const cleaned = cutText(sanitize(ingredient?.name).replace(LIST_MARKER, '').trim(), INGREDIENT_MAX)
    if (!cleaned || seen.has(cleaned.toLowerCase())) continue
    seen.add(cleaned.toLowerCase())
    result.push(cleaned)
    if (result.length === INGREDIENTS_MAX) break
  }
  return result
}

function toBase64Url(bytes) {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

// base64url (no padding) of the create-plate v1 JSON, or null when the recipe has no
// usable name or the payload cannot be made small enough.
export function createPlatePayload(post) {
  const name = cutText(sanitize(post.title), NAME_MAX)
  if (!name) return null
  const description = cutText(sanitize(post.caption, true), DESCRIPTION_MAX)
  const ingredients = ingredientNames(post)
  const payload = { v: 1, source: 'platepal-tracker', name }
  if (description) payload.description = description
  payload.ingredients = ingredients
  const encoder = new TextEncoder()
  const encode = () => encoder.encode(JSON.stringify(payload))
  let bytes = encode()
  while (bytes.length > PAYLOAD_MAX_BYTES && ingredients.length > 0) {
    ingredients.pop()
    bytes = encode()
  }
  if (bytes.length > PAYLOAD_MAX_BYTES) {
    delete payload.description
    bytes = encode()
  }
  if (bytes.length > PAYLOAD_MAX_BYTES) return null
  return toBase64Url(bytes)
}

function webCreatePlate(post) {
  const payload = createPlatePayload(post)
  return payload ? `${appLinks.platepal.webUrl}/create-plate?d=${payload}` : null
}

// The link PlatePal's web app opens (live); used for the QR code. Null for an empty name.
export function eatLink(post) {
  return webCreatePlate(post)
}

// What the Eat QR code holds: the short landing link, which fits any recipe (the full
// create-plate URL of a big recipe is too long for a QR code). Null for an empty name.
export function eatQrLink(post) {
  if (!createPlatePayload(post)) return null
  return `${SITE}/go/eat/${encodeURIComponent(post.id)}`
}

// Null while the config says the web app does not accept create-plate.
export function eatWebUrl(post) {
  return appLinks.platepal.webCreatePlate ? webCreatePlate(post) : null
}

// Null for an empty name, so the button stays hidden.
export function eatIntentUrl(post) {
  const payload = createPlatePayload(post)
  if (!payload) return null
  const fallback = encodeURIComponent(eatWebUrl(post) ?? installUrl('platepal'))
  return `intent://create-plate?d=${payload}#Intent;scheme=platepal;package=${appLinks.platepal.packageId};S.browser_fallback_url=${fallback};end`
}
