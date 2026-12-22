import { existsSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { ApiError, adminRequest, getAuthor, getFeed, getPost, getTransparency, sendReport } from './api.js'
import { grepSources } from '../../test/helpers.js'

function reply(status, body) {
  return vi.fn(async () => ({ ok: status >= 200 && status < 300, status, json: async () => body }))
}

describe('showcase api', () => {
  it('getFeed builds the query and returns the page', async () => {
    const fetchImpl = reply(200, { posts: [{ id: 'abcdefghijkl' }], next_cursor: 'c2' })
    const page = await getFeed({ cursor: 'c1', lang: 'de', origin: 'platepal' }, fetchImpl)
    expect(page).toEqual({ posts: [{ id: 'abcdefghijkl' }], next_cursor: 'c2' })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://tracker.plate-pal.de/v1/showcase/posts?origin=platepal&lang=de&cursor=c1')
    expect(init.method).toBe('GET')
    expect(init.credentials).toBe('omit')
  })

  it('getFeed without options sends no query', async () => {
    const fetchImpl = reply(200, { posts: [], next_cursor: null })
    await getFeed({}, fetchImpl)
    expect(fetchImpl.mock.calls[0][0]).toBe('https://tracker.plate-pal.de/v1/showcase/posts')
  })

  it('getPost, getAuthor and getTransparency use the read routes', async () => {
    const fetchImpl = reply(200, {})
    await getPost('abcdefghijkl', fetchImpl)
    await getAuthor('ab/c', 'cur 1', fetchImpl)
    await getTransparency(fetchImpl)
    expect(fetchImpl.mock.calls.map((c) => c[0])).toEqual([
      'https://tracker.plate-pal.de/v1/showcase/posts/abcdefghijkl',
      'https://tracker.plate-pal.de/v1/showcase/authors/ab%2Fc?cursor=cur+1',
      'https://tracker.plate-pal.de/v1/showcase/transparency',
    ])
  })

  it('410 and 404 become ApiError with status and code', async () => {
    const gone = await getPost('abcdefghijkl', reply(410, { error: { code: 'platepal_post_gone' } })).catch((e) => e)
    expect(gone).toBeInstanceOf(ApiError)
    expect([gone.status, gone.code]).toEqual([410, 'platepal_post_gone'])
    const missing = await getPost('abcdefghijkl', reply(404, { error: { code: 'platepal_post_not_found' } })).catch((e) => e)
    expect([missing.status, missing.code]).toEqual([404, 'platepal_post_not_found'])
  })

  it('an error body without a code still gives an ApiError', async () => {
    const fetchImpl = vi.fn(async () => ({ ok: false, status: 429, json: async () => { throw new Error('no json') } }))
    const error = await getFeed({}, fetchImpl).catch((e) => e)
    expect([error.status, error.code]).toEqual([429, 'http_429'])
  })

  it('a network failure becomes ApiError with status 0', async () => {
    const error = await getFeed({}, vi.fn(async () => { throw new TypeError('offline') })).catch((e) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect([error.status, error.code]).toEqual([0, 'network'])
  })

  it('sendReport posts JSON without credentials', async () => {
    const fetchImpl = reply(200, { ok: true })
    await sendReport({ target_type: 'post', target_id: 'abcdefghijkl' }, fetchImpl)
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://tracker.plate-pal.de/v1/reports')
    expect(init.method).toBe('POST')
    expect(init.credentials).toBe('omit')
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' })
    expect(JSON.parse(init.body)).toEqual({ target_type: 'post', target_id: 'abcdefghijkl' })
  })

  it('adminRequest sends the bearer token only when given and 401 is an ApiError', async () => {
    const ok = reply(200, { queue: [] })
    await adminRequest('GET', '/admin/queue', undefined, 'ppad_token', ok)
    expect(ok.mock.calls[0][0]).toBe('https://tracker.plate-pal.de/v1/admin/queue')
    expect(ok.mock.calls[0][1].headers).toEqual({ Authorization: 'Bearer ppad_token' })
    expect(ok.mock.calls[0][1].body).toBeUndefined()
    const login = reply(200, {})
    await adminRequest('POST', '/admin/login', { a: 1 }, null, login)
    expect(login.mock.calls[0][1].headers).toEqual({ 'Content-Type': 'application/json' })
    const denied = await adminRequest('GET', '/admin/queue', undefined, 'x', reply(401, { error: { code: 'platepal_admin_unauthorized' } })).catch((e) => e)
    expect(denied.status).toBe(401)
  })

  it('a path or id cannot leave the API base', async () => {
    const fetchImpl = reply(200, {})
    await expect(adminRequest('GET', 'https://evil.example/x', undefined, 't', fetchImpl)).rejects.toThrow()
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('no showcase source uses v-html', () => {
    const dirs = ['src/views/showcase', 'src/components/showcase', 'src/showcase'].filter(existsSync)
    const hits = dirs.flatMap((dir) => grepSources(/v-html/, dir))
    expect(hits).toEqual([])
  })
})
