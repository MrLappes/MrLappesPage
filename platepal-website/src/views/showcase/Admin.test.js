import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import router from '../../router/index.js'
import { token, logout } from '../../showcase/adminSession.js'
import { makeI18n } from '../../../test/mountHelpers.js'
import { grepSources } from '../../../test/helpers.js'
import en from '../../locales/en.js'
import de from '../../locales/de.js'
import cs from '../../locales/cs.js'
import jp from '../../locales/jp.js'

const HASH = 'a'.repeat(64)
let calls
let routes
let observers
let urls
let mounted = []

const okJson = (data, status = 200) => ({ ok: true, status, json: async () => data, blob: async () => new Blob(['x']) })
const failJson = (status, code) => ({ ok: false, status, json: async () => ({ error: { code } }) })

function post(over = {}) {
  return {
    id: 'post00000001', origin: 'tracker', status: 'in_review', scan: 'clear', scan_categories: [], scan_note: null,
    content_hash: HASH, created_at: '2026-12-22T10:00:00Z', submitted_at: '2026-12-22T10:00:00Z',
    payload: {
      title: 'Linsen-Dal', caption: 'Schnell und günstig.', lang: 'de', servings: 2,
      ingredients: [{ name: 'Rote Linsen', amount: 160, unit: 'g', nutrition: { calories: 353 } }],
      nutrition: { calories: 565 },
    },
    image: { full: 'https://tracker.plate-pal.de/v1/admin/posts/post00000001/image/full' },
    author: { public_id: 'mara', display_name: 'Mara', approved: 3, rejected: 0 },
    energy_check: 560,
    ...over,
  }
}
const lanes = (counts = {}) => ['review', 'held', 'unscreened', 'published'].map((id) => ({ id, count: counts[id] ?? 0 }))

// Every call goes through this stub; nothing reaches the network.
function stubApi(handlers = {}) {
  calls = []
  routes = {
    'GET /admin/queue?lane=review': () => okJson({ lanes: lanes({ review: 1 }), posts: [post()] }),
    'GET /admin/posts/post00000001/image/full': () => okJson(null),
    'GET /admin/notices': () => okJson({ notices: [] }),
    'GET /admin/log': () => okJson({ events: [], next_cursor: null }),
    'POST /admin/logout': () => okJson({ ok: true }),
    ...handlers,
  }
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    const path = url.replace('https://tracker.plate-pal.de/v1', '')
    const body = init?.body ? JSON.parse(init.body) : undefined
    calls.push({ method: init.method, path, body, headers: init.headers, init })
    const handler = routes[`${init.method} ${path}`]
    if (!handler) return failJson(404, 'platepal_not_found')
    return handler(body, init)
  }))
}
const sent = (path) => calls.filter((c) => c.path === path && c.method === 'POST')

class FakeObserver {
  constructor(callback) {
    this.callback = callback
    observers.push(this)
  }
  observe() {}
  disconnect() {}
  see() {
    this.callback([{ isIntersecting: true }])
  }
}

async function mountApp(path, locale = 'en') {
  await router.push(path)
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [makeI18n(locale), router] }, attachTo: document.body })
  mounted.push(wrapper)
  await flushPromises()
  return wrapper
}
const t = (w, name) => w.find(`[data-test=${name}]`)

async function signedIn(path = '/recipes/admin') {
  token.value = 'ppad_testtoken'
  return mountApp(path)
}
async function unlock(w, index = 0) {
  await w.findAll('[data-test=photo]')[index].trigger('load')
  observers.at(-1 - (w.findAll('[data-test=post]').length - 1 - index)).see()
  await flushPromises()
}

beforeEach(async () => {
  observers = []
  urls = []
  token.value = ''
  vi.stubGlobal('IntersectionObserver', FakeObserver)
  URL.createObjectURL = vi.fn((blob) => {
    urls.push(blob)
    return `blob:test/${urls.length}`
  })
  URL.revokeObjectURL = vi.fn()
  stubApi()
  await router.push('/').catch(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  for (const w of mounted) w.unmount()
  mounted = []
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('admin session and guard', () => {
  it('/recipes/admin redirects to the login without a token', async () => {
    await mountApp('/recipes/admin')
    expect(router.currentRoute.value.path).toBe('/recipes/admin/login')
    expect(calls).toHaveLength(0)
  })

  it('the login form asks for a one-time code and signs in', async () => {
    stubApi({ 'POST /admin/login': () => okJson({ token: 'ppad_abc', expires_at: 'x' }) })
    routes['GET /admin/queue?lane=review'] = () => okJson({ lanes: lanes(), posts: [] })
    const w = await mountApp('/recipes/admin/login')
    expect(t(w, 'code').attributes('autocomplete')).toBe('one-time-code')
    expect(t(w, 'password').attributes('type')).toBe('password')
    await t(w, 'email').setValue('admin@example.test')
    await t(w, 'password').setValue('pw')
    await t(w, 'code').setValue('123456')
    await t(w, 'login-form').trigger('submit')
    await flushPromises()
    expect(sent('/admin/login')[0].body).toEqual({ email: 'admin@example.test', password: 'pw', code: '123456' })
    expect(sent('/admin/login')[0].init.credentials).toBe('omit')
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/recipes/admin'))
  })

  it('the token is kept in memory only', async () => {
    stubApi({ 'POST /admin/login': () => okJson({ token: 'ppad_secret', expires_at: 'x' }) })
    routes['GET /admin/queue?lane=review'] = () => okJson({ lanes: lanes(), posts: [] })
    const log = vi.spyOn(console, 'log')
    const w = await mountApp('/recipes/admin/login')
    await t(w, 'email').setValue('a@b.test')
    await t(w, 'password').setValue('pw')
    await t(w, 'code').setValue('123456')
    await t(w, 'login-form').trigger('submit')
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/recipes/admin'))
    expect(token.value).toBe('ppad_secret')
    // vue-router keeps its own scroll key in sessionStorage; the token is nowhere in storage
    for (const store of [localStorage, sessionStorage]) {
      expect(JSON.stringify(Object.entries(store))).not.toContain('ppad_')
    }
    expect(localStorage.length).toBe(0)
    expect(document.cookie).toBe('')
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/ppad_secret|123456/)
  })

  it('a failed login shows an error and clears the password and code', async () => {
    stubApi({ 'POST /admin/login': () => failJson(401, 'platepal_admin_login_failed') })
    const w = await mountApp('/recipes/admin/login')
    await t(w, 'email').setValue('a@b.test')
    await t(w, 'password').setValue('pw')
    await t(w, 'code').setValue('000000')
    await t(w, 'login-form').trigger('submit')
    await flushPromises()
    expect(t(w, 'login-error').text()).toBe(en.showcase.admin.login.failed)
    expect(t(w, 'password').element.value).toBe('')
    expect(t(w, 'code').element.value).toBe('')
    expect(token.value).toBe('')
  })

  it('a 401 from any call returns to the login and drops the token', async () => {
    stubApi({ 'GET /admin/queue?lane=review': () => failJson(401, 'platepal_admin_unauthorized') })
    await signedIn()
    expect(token.value).toBe('')
    expect(router.currentRoute.value.path).toBe('/recipes/admin/login')
  })

  it('logout calls the backend and clears the token', async () => {
    const w = await signedIn()
    await t(w, 'logout').trigger('click')
    await flushPromises()
    expect(sent('/admin/logout')).toHaveLength(1)
    expect(sent('/admin/logout')[0].headers.Authorization).toBe('Bearer ppad_testtoken')
    expect(token.value).toBe('')
    expect(router.currentRoute.value.path).toBe('/recipes/admin/login')
  })

  it('logout still ends the session when the backend call fails', async () => {
    stubApi({ 'POST /admin/logout': () => failJson(500, 'x') })
    token.value = 'ppad_x'
    await logout()
    expect(token.value).toBe('')
  })

  it.each([['en', en], ['de', de], ['cs', cs], ['jp', jp]])('%s has the admin strings, same keys as English', (_code, messages) => {
    const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))
    expect(keys(messages.showcase.admin).sort()).toEqual(keys(en.showcase.admin).sort())
  })

  it('shows user content as text and uses no v-html', () => {
    expect(grepSources(/v-html/).filter((p) => /[Aa]dmin/.test(p))).toEqual([])
  })
})

describe('moderation queue', () => {
  it('links to the public feed so the admin can look at it', async () => {
    const w = await signedIn()
    expect(t(w, 'view-feed').attributes('href')).toBe('/recipes')
    expect(t(w, 'view-feed').text()).toBe('View feed')
  })

  it('the lanes come from the server and switch the list', async () => {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes({ review: 4, held: 2 }), posts: [post()] }),
      'GET /admin/queue?lane=held': () => okJson({ lanes: lanes({ review: 4, held: 2 }), posts: [post({ id: 'post00000002', payload: { ...post().payload, title: 'Held one' }, scan: 'held' })] }),
    })
    const w = await signedIn()
    expect(t(w, 'tab-review').text()).toContain('4')
    expect(t(w, 'tab-held').text()).toContain('2')
    expect(t(w, 'title').text()).toBe('Linsen-Dal')
    await t(w, 'tab-held').trigger('click')
    await flushPromises()
    expect(t(w, 'title').text()).toBe('Held one')
  })

  it('fetches the photo with the bearer and shows it from an object URL, revoked on unmount', async () => {
    const w = await signedIn()
    const image = calls.find((c) => c.path === '/admin/posts/post00000001/image/full')
    expect(image.headers.Authorization).toBe('Bearer ppad_testtoken')
    expect(t(w, 'photo').attributes('src')).toBe('blob:test/1')
    w.unmount()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test/1')
  })

  it('Approve and Reject stay disabled until the image has loaded and the ingredient list was scrolled into view', async () => {
    const w = await signedIn()
    expect(t(w, 'approve').attributes('disabled')).toBeDefined()
    expect(t(w, 'reject').attributes('disabled')).toBeDefined()
    await t(w, 'photo').trigger('load')
    expect(t(w, 'approve').attributes('disabled')).toBeDefined()
    observers.at(-1).see()
    await flushPromises()
    expect(t(w, 'approve').attributes('disabled')).toBeUndefined()
    expect(t(w, 'reject').attributes('disabled')).toBeUndefined()
  })

  it('a photo that fails to load keeps the decision locked', async () => {
    const w = await signedIn()
    await t(w, 'photo').trigger('error')
    observers.at(-1).see()
    await flushPromises()
    expect(t(w, 'approve').attributes('disabled')).toBeDefined()
    expect(t(w, 'photo-state').text()).toBe(en.showcase.admin.post.photoError)
  })

  it('a post without a photo only needs the list seen', async () => {
    stubApi({ 'GET /admin/queue?lane=review': () => okJson({ lanes: lanes({ review: 1 }), posts: [post({ image: null })] }) })
    const w = await signedIn()
    expect(t(w, 'approve').attributes('disabled')).toBeDefined()
    observers.at(-1).see()
    await flushPromises()
    expect(t(w, 'approve').attributes('disabled')).toBeUndefined()
  })

  it('a decision can be undone for 10 seconds and is sent once after that', async () => {
    stubApi({ 'POST /admin/posts/post00000001/decision': () => okJson({ status: 'published' }) })
    const w = await signedIn()
    await unlock(w)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'approve').trigger('click')
    await t(w, 'approve').trigger('click')
    await vi.advanceTimersByTimeAsync(9000)
    expect(sent('/admin/posts/post00000001/decision')).toHaveLength(0)
    await vi.advanceTimersByTimeAsync(1000)
    expect(sent('/admin/posts/post00000001/decision').map((c) => c.body)).toEqual([{ action: 'approve', scope: 'showcase', content_hash: HASH }])
    await vi.advanceTimersByTimeAsync(20000)
    expect(sent('/admin/posts/post00000001/decision')).toHaveLength(1)
  })

  it('Undo within 10 seconds sends nothing', async () => {
    const w = await signedIn()
    await unlock(w)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'approve').trigger('click')
    await vi.advanceTimersByTimeAsync(5000)
    await t(w, 'undo').trigger('click')
    await vi.advanceTimersByTimeAsync(30000)
    expect(sent('/admin/posts/post00000001/decision')).toHaveLength(0)
    expect(t(w, 'pending').exists()).toBe(false)
  })

  it('reject needs a reason, "other" needs the facts', async () => {
    const w = await signedIn()
    await unlock(w)
    await t(w, 'reject').trigger('click')
    expect(t(w, 'send').attributes('disabled')).toBeDefined()
    await t(w, 'reason').setValue('not_food')
    expect(t(w, 'send').attributes('disabled')).toBeUndefined()
    await t(w, 'reason').setValue('other')
    expect(t(w, 'send').attributes('disabled')).toBeDefined()
    await t(w, 'facts').setValue('  looks like an ad  ')
    expect(t(w, 'send').attributes('disabled')).toBeUndefined()
    await t(w, 'scope-everywhere').setValue(true)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'send').trigger('submit')
    await vi.advanceTimersByTimeAsync(10000)
    expect(sent('/admin/posts/post00000001/decision')[0].body).toEqual({
      action: 'reject', scope: 'everywhere', reason_code: 'other', facts: 'looks like an ad', content_hash: HASH,
    })
  })

  it('a held post with possible_injection prefills "other" with a note and never sends the category as a reason', async () => {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes({ held: 1 }), posts: [post({ scan: 'held', scan_categories: ['possible_injection'] })] }),
      'POST /admin/posts/post00000001/decision': () => okJson({ status: 'rejected' }),
    })
    const w = await signedIn()
    await unlock(w)
    await t(w, 'reject').trigger('click')
    expect(t(w, 'reason').element.value).toBe('other')
    expect(t(w, 'facts').element.value).toBe('possible injection')
    expect([...t(w, 'reason').findAll('option')].map((o) => o.element.value)).not.toContain('possible_injection')
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'send').trigger('submit')
    await vi.advanceTimersByTimeAsync(10000)
    expect(sent('/admin/posts/post00000001/decision')[0].body.reason_code).toBe('other')
  })

  it('a held post with a reason-code category prefills that reason', async () => {
    stubApi({ 'GET /admin/queue?lane=review': () => okJson({ lanes: lanes(), posts: [post({ scan: 'held', scan_categories: ['not_food'] })] }) })
    const w = await signedIn()
    await unlock(w)
    await t(w, 'reject').trigger('click')
    expect(t(w, 'reason').element.value).toBe('not_food')
  })

  it.each([
    ['platepal_stale_content', 'stale'],
    ['platepal_already_decided', 'decided'],
  ])('a 409 %s shows its message and reloads the lane', async (code, key) => {
    stubApi({ 'POST /admin/posts/post00000001/decision': () => failJson(409, code) })
    const w = await signedIn()
    await unlock(w)
    const loads = () => calls.filter((c) => c.path === '/admin/queue?lane=review').length
    expect(loads()).toBe(1)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'approve').trigger('click')
    await vi.advanceTimersByTimeAsync(10000)
    expect(t(w, 'decision-error').text()).toBe(en.showcase.admin.errors[key])
    expect(loads()).toBe(2)
  })

  it('the pre-screen note and user text are rendered as text', async () => {
    stubApi({ 'GET /admin/queue?lane=review': () => okJson({ lanes: lanes(), posts: [post({ scan_note: '<b>x</b>', payload: { ...post().payload, title: '<img src=x onerror=alert(1)>', caption: '<i>c</i>' } })] }) })
    const w = await signedIn()
    expect(t(w, 'scan-note').text()).toBe('<b>x</b>')
    expect(t(w, 'scan-note').find('b').exists()).toBe(false)
    expect(t(w, 'title').text()).toBe('<img src=x onerror=alert(1)>')
    expect(t(w, 'title').find('img').exists()).toBe(false)
    expect(t(w, 'caption').text()).toBe('<i>c</i>')
  })

  it('shows the energy check and the author counts', async () => {
    const w = await signedIn()
    expect(t(w, 'energy').text()).toContain('565')
    expect(t(w, 'energy').text()).toContain('560')
    expect(t(w, 'author').text()).toContain('3 approved, 0 rejected')
  })

  it('published posts have Remove, which needs a reason', async () => {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes({ published: 1 }), posts: [] }),
      'GET /admin/queue?lane=published': () => okJson({ lanes: lanes({ published: 1 }), posts: [post({ status: 'published' })] }),
      'POST /admin/posts/post00000001/decision': () => okJson({ status: 'removed' }),
    })
    const w = await signedIn()
    await t(w, 'tab-published').trigger('click')
    await flushPromises()
    expect(t(w, 'approve').exists()).toBe(false)
    await t(w, 'remove').trigger('click')
    expect(t(w, 'send').attributes('disabled')).toBeDefined()
    await t(w, 'reason').setValue('spam_or_ads')
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'send').trigger('submit')
    await vi.advanceTimersByTimeAsync(10000)
    expect(sent('/admin/posts/post00000001/decision')[0].body).toEqual({
      action: 'remove', scope: 'showcase', reason_code: 'spam_or_ads', content_hash: HASH,
    })
  })
})

describe('log and restore', () => {
  const event = { id: 7, post_id: 'post00000001', actor: 'admin', action: 'rejected', reason_code: 'not_food', created_at: '2026-12-22T09:00:00Z' }

  it('a rejected post opened from the log can be restored once seen', async () => {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes(), posts: [] }),
      'GET /admin/log': () => okJson({ events: [event], next_cursor: null }),
      'GET /admin/posts/post00000001': () => okJson({ ...post({ status: 'rejected' }), history: [{ id: 7, actor: 'admin', action: 'rejected', reason_code: 'not_food', created_at: 'x' }] }),
      'POST /admin/posts/post00000001/decision': () => okJson({ status: 'published' }),
    })
    const w = await signedIn()
    await t(w, 'tab-log').trigger('click')
    await flushPromises()
    expect(t(w, 'event').text()).toContain('rejected')
    await t(w, 'open').trigger('click')
    await flushPromises()
    expect(t(w, 'restore').attributes('disabled')).toBeDefined()
    expect(t(w, 'history').text()).toContain('not_food')
    await t(w, 'photo').trigger('load')
    observers.at(-1).see()
    await flushPromises()
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
    await t(w, 'restore').trigger('click')
    await vi.advanceTimersByTimeAsync(10000)
    expect(sent('/admin/posts/post00000001/decision')[0].body).toEqual({ action: 'restore', scope: 'showcase', content_hash: HASH })
  })
})

describe('notices', () => {
  const notice = {
    id: 5, target_type: 'post', target_id: 'post00000001', category: 'not_food', explanation: '<b>bad</b>', legal_reason: null,
    csam: false, status: 'open', created_at: '2026-12-22T08:00:00Z',
    snapshot: { type: 'post', title: 'Linsen-Dal', caption: 'c', ingredients: [{ name: 'Linsen', amount: 1, unit: 'g' }], author: { public_id: 'mara', name: 'Mara' } },
    reporter: { name: 'Rita', email: 'rita@example.test' },
  }

  async function openNotices(extra = {}) {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes(), posts: [] }),
      'GET /admin/notices': () => okJson({ notices: [notice] }),
      'POST /admin/notices/5/decision': () => okJson({ status: 'dismissed' }),
      ...extra,
    })
    const w = await signedIn()
    await t(w, 'tab-notices').trigger('click')
    await flushPromises()
    return w
  }

  it('lists the snapshot as text and dismisses', async () => {
    const w = await openNotices()
    expect(t(w, 'snapshot-title').text()).toBe('Linsen-Dal')
    expect(t(w, 'explanation').text()).toBe('<b>bad</b>')
    expect(t(w, 'explanation').find('b').exists()).toBe(false)
    await t(w, 'dismiss').trigger('click')
    await flushPromises()
    expect(sent('/admin/notices/5/decision')[0].body).toEqual({ outcome: 'dismissed' })
  })

  it('actioned sends the reason, scope and facts', async () => {
    const w = await openNotices({ 'POST /admin/notices/5/decision': () => okJson({ status: 'actioned' }) })
    await t(w, 'action').trigger('click')
    expect(t(w, 'notice-reason').element.value).toBe('not_food')
    await t(w, 'notice-facts').setValue('checked')
    await t(w, 'notice-form').trigger('submit')
    await flushPromises()
    expect(sent('/admin/notices/5/decision')[0].body).toEqual({ outcome: 'actioned', scope: 'showcase', reason_code: 'not_food', facts: 'checked' })
  })

  it('a profile notice can only be dismissed', async () => {
    stubApi({
      'GET /admin/queue?lane=review': () => okJson({ lanes: lanes(), posts: [] }),
      'GET /admin/notices': () => okJson({ notices: [{ ...notice, target_type: 'profile', target_id: 'mara', snapshot: { type: 'profile', name: 'Mara' } }] }),
    })
    const w = await signedIn()
    await t(w, 'tab-notices').trigger('click')
    await flushPromises()
    expect(t(w, 'action').exists()).toBe(false)
    expect(t(w, 'dismiss').exists()).toBe(true)
  })
})
