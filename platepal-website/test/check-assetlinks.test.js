import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { checkLive } from '../scripts/check-assetlinks.mjs'

const text = readFileSync('public/.well-known/assetlinks.json', 'utf8')
const reply = (body, status = 200, type = 'application/json') => ({
  status,
  headers: { get: () => type },
  text: async () => body,
})
const site = (opts = {}) => async (url) =>
  url.endsWith('assetlinks.json') ? reply(text, opts.status, opts.type) : reply('<!doctype html>', 200, 'text/html')

describe('check-assetlinks --live', () => {
  it('passes on identical JSON and gives every request a timeout signal', async () => {
    const calls = []
    const f = async (url, init) => (calls.push(init), site()(url))
    await expect(checkLive(f, () => {})).resolves.toMatch(/^200 application\/json, identical/)
    expect(calls).toHaveLength(2)
    for (const c of calls) {
      expect(c.redirect).toBe('manual')
      expect(c.signal).toBeInstanceOf(AbortSignal)
    }
  })

  it('reports a timeout instead of throwing a raw error', async () => {
    const f = async () => { throw Object.assign(new Error('timed out'), { name: 'TimeoutError' }) }
    await expect(checkLive(f, () => {})).rejects.toThrow(/no answer from .* within 10 s/)
  })

  it('reports a network error with its reason', async () => {
    const f = async () => { throw Object.assign(new TypeError('fetch failed'), { cause: { code: 'ENOTFOUND' } }) }
    await expect(checkLive(f, () => {})).rejects.toThrow(/could not fetch .*ENOTFOUND/)
  })

  it('fails on a redirect', async () => {
    await expect(checkLive(site({ status: 301 }), () => {})).rejects.toThrow(/301/)
  })

  it('warns, without failing, when the content-type is not JSON', async () => {
    const warn = vi.fn()
    await expect(checkLive(site({ type: 'text/plain' }), warn)).resolves.toMatch(/identical/)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('text/plain'))
  })

  it('fails when the live body differs', async () => {
    const f = async () => reply('[]')
    await expect(checkLive(f, () => {})).rejects.toThrow(/differs/)
  })
})
