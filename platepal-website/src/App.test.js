import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from './App.vue'
import { makeI18n } from '../test/mountHelpers.js'
import { token } from './showcase/adminSession.js'
import { showcaseConfig } from './config/showcase.js'

let wrapper
async function open() {
  const stub = { template: '<div />' }
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: stub }] })
  router.push('/')
  await router.isReady()
  wrapper = mount(App, { global: { plugins: [makeI18n(), router], stubs: { AnimatedBackground: true } } })
  await flushPromises()
  return wrapper
}
const navLinks = () => wrapper.findAll('a[href="/recipes"]')

beforeEach(() => {
  token.value = ''
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(() => {
  wrapper?.unmount()
  token.value = ''
  showcaseConfig.showcasePreview = true
})

describe('Recipes navigation', () => {
  it('is hidden while the preview is on and no admin session is active', async () => {
    await open()
    expect(navLinks()).toHaveLength(0)
  })

  it('shows in the navigation with an admin session', async () => {
    token.value = 'ppad_testtoken'
    await open()
    expect(navLinks()).toHaveLength(1)
  })

  it('is shown to everyone once the preview is off', async () => {
    showcaseConfig.showcasePreview = false
    await open()
    expect(navLinks()).toHaveLength(1)
  })
})
