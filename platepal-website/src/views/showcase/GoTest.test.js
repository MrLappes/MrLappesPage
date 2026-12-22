import { describe, expect, it } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import GoTest from './GoTest.vue'
import { makeI18n } from '../../../test/mountHelpers.js'
import { appLinks } from '../../config/appLinks.js'

const NotFound = { template: '<p data-test="notfound">nf</p>' }

async function open(path) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/recipes', component: { template: '<p data-test="feed" />' } },
      { path: '/go/test/:app(tracker|platepal)', component: GoTest },
      { path: '/:pathMatch(.*)*', component: NotFound },
    ],
  })
  router.push(path)
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [makeI18n(), router] } })
  await flushPromises()
  return { router, wrapper }
}

describe('GoTest', () => {
  it.each(['tracker', 'platepal'])('/go/test/%s shows that app\'s steps', async (app) => {
    const { wrapper } = await open(`/go/test/${app}`)
    const hrefs = wrapper.findAll('ol > li a').map((a) => a.attributes('href'))
    expect(hrefs).toContain(appLinks[app].optInUrl)
    expect(hrefs).toContain(appLinks[app].storeUrl)
    expect(hrefs).not.toContain(appLinks[app === 'tracker' ? 'platepal' : 'tracker'].optInUrl)
    expect(wrapper.find("h2").text()).toBe(app === "tracker" ? "PlatePal Tracker" : "PlatePal")
    expect(wrapper.text()).toContain('Android only.')
  })

  it.each(['tracker', 'platepal'])('goes to /recipes when %s is out of testing', async (app) => {
    // withConfig restores synchronously, so the override is set by hand around the awaits.
    appLinks[app].testing = false
    try {
      const { router, wrapper } = await open(`/go/test/${app}`)
      expect(router.currentRoute.value.path).toBe('/recipes')
      expect(wrapper.find('[data-test=feed]').exists()).toBe(true)
    } finally {
      appLinks[app].testing = true
    }
  })

  it('an unknown app shows the not-found page', async () => {
    const { wrapper } = await open('/go/test/other')
    expect(wrapper.find('[data-test=notfound]').exists()).toBe(true)
  })
})
