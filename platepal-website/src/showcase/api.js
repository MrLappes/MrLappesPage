// Client for the public showcase API. Read-only except the report form and the
// admin calls. The website never holds the moderation key; moderation runs on
// the backend only, and nothing here sends cookies.
export const API_BASE = import.meta.env.VITE_SHOWCASE_API || 'https://tracker.plate-pal.de/v1'

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message || code)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

function query(params) {
  const search = new URLSearchParams()
  for (const [key, value] of params) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value))
  }
  const text = search.toString()
  return text ? `?${text}` : ''
}

// The admin session lends its token to the public reads while the showcase is in
// preview. adminSession registers the source (api.js cannot import it: cycle).
let publicBearer = () => ''
export function setPublicBearerSource(source) {
  publicBearer = typeof source === 'function' ? source : () => ''
}

async function request(method, path, { body, token, fetchImpl, publicRead = false } = {}) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) {
    throw new ApiError(0, 'bad_path', 'API paths start with a single slash')
  }
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const bearer = token || (publicRead ? publicBearer() : '')
  if (bearer) headers.Authorization = `Bearer ${bearer}`
  const init = { method, headers, credentials: 'omit' }
  if (body !== undefined) init.body = JSON.stringify(body)

  let response
  try {
    response = await (fetchImpl || fetch)(`${API_BASE}${path}`, init)
  } catch {
    throw new ApiError(0, 'network')
  }
  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }
  if (!response.ok) {
    throw new ApiError(response.status, data?.error?.code || `http_${response.status}`, data?.error?.message)
  }
  return data
}

export function getFeed({ cursor, lang, origin } = {}, fetchImpl) {
  const q = query([['origin', origin], ['lang', lang], ['cursor', cursor]])
  return request('GET', `/showcase/posts${q}`, { fetchImpl, publicRead: true })
}

export function getPost(id, fetchImpl) {
  return request('GET', `/showcase/posts/${encodeURIComponent(id)}`, { fetchImpl, publicRead: true })
}

export function getAuthor(publicId, cursor, fetchImpl) {
  return request('GET', `/showcase/authors/${encodeURIComponent(publicId)}${query([['cursor', cursor]])}`, { fetchImpl, publicRead: true })
}

export function getTransparency(fetchImpl) {
  return request('GET', '/showcase/transparency', { fetchImpl, publicRead: true })
}

export function sendReport(body, fetchImpl) {
  return request('POST', '/reports', { body, fetchImpl })
}

// A 401 means the session is over; the caller logs out.
export function adminRequest(method, path, body, token, fetchImpl) {
  return request(method, path, { body, token, fetchImpl })
}

// An admin image: the bearer cannot ride on an <img>, so the bytes come through
// fetch and the page shows them from an object URL.
export async function adminBlob(path, token, fetchImpl) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) {
    throw new ApiError(0, 'bad_path', 'API paths start with a single slash')
  }
  let response
  try {
    response = await (fetchImpl || fetch)(`${API_BASE}${path}`, {
      method: 'GET', headers: { Authorization: `Bearer ${token}` }, credentials: 'omit',
    })
  } catch {
    throw new ApiError(0, 'network')
  }
  if (!response.ok) {
    let data = null
    try { data = await response.json() } catch { data = null }
    throw new ApiError(response.status, data?.error?.code || `http_${response.status}`, data?.error?.message)
  }
  return response.blob()
}

// True when the answer means "the showcase is not open yet" (feature off or preview).
export function isNotOpenYet(error) {
  return error instanceof ApiError
    && ((error.status === 404 && error.code === 'platepal_not_found')
      || (error.status === 503 && error.code === 'platepal_showcase_off'))
}
