import { ref } from 'vue'
import { ApiError, adminBlob, adminRequest, setPublicBearerSource } from './api.js'

// The admin token lives in this ref and nowhere else: not in localStorage, not in
// sessionStorage, not in a cookie, and it is never logged. A reload logs out.
export const token = ref('')
// Public showcase reads carry it while a session is active (preview).
setPublicBearerSource(() => token.value)

let onUnauthorized = () => {}
// The router registers where a lost session goes (avoids an import cycle).
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

export async function login(email, password, code) {
  const result = await adminRequest('POST', '/admin/login', { email, password, code })
  if (typeof result?.token !== 'string' || !result.token) throw new ApiError(0, 'bad_answer')
  token.value = result.token
}

// The token is dropped first, so a failing logout call still ends the session here.
export async function logout() {
  const current = token.value
  token.value = ''
  if (!current) return
  try {
    await adminRequest('POST', '/admin/logout', {}, current)
  } catch {
    // the server session ends by itself after 30 idle minutes
  }
}

async function guarded(run) {
  if (!token.value) {
    onUnauthorized()
    throw new ApiError(401, 'platepal_admin_unauthorized')
  }
  try {
    return await run(token.value)
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      token.value = ''
      onUnauthorized()
    }
    throw error
  }
}

// Any call with the bearer; a 401 clears the token and returns to the login.
export function call(method, path, body) {
  return guarded((bearer) => adminRequest(method, path, body, bearer))
}

export function blob(path) {
  return guarded((bearer) => adminBlob(path, bearer))
}
