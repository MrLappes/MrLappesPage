import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import TesterSteps from './TesterSteps.vue'
import TesterCallout from './TesterCallout.vue'
import { appLinks } from '../../config/appLinks.js'
import { withConfig } from '../../../test/helpers.js'
import { makeI18n, makeRouter } from '../../../test/mountHelpers.js'
import en from '../../locales/en.js'
import de from '../../locales/de.js'
import cs from '../../locales/cs.js'
import jp from '../../locales/jp.js'

const mountIt = (component, props) =>
  mount(component, { props, global: { plugins: [makeI18n(), makeRouter()] } })

const noGroup = (fn) => withConfig({ testerGroupUrl: null }, fn)

describe('TesterSteps', () => {
  it('shows opt-in and install as steps 1 and 2 when no group link is set', () => {
    noGroup(() => {
      const items = mountIt(TesterSteps, { app: 'tracker' }).findAll('ol > li')
      expect(items.map((li) => li.find('a').attributes('href'))).toEqual([appLinks.tracker.optInUrl, appLinks.tracker.storeUrl])
      expect(items[0].text()).toContain('Become a tester')
      expect(items[1].text()).toContain('Install from Google Play')
    })
  })

  it('shows the group as step 1 when it is set, and never an empty or "#" link', () => {
    withConfig({ testerGroupUrl: 'https://groups.google.com/g/platepal-testers' }, () => {
      const hrefs = mountIt(TesterSteps, { app: 'platepal' }).findAll('ol > li a').map((a) => a.attributes('href'))
      expect(hrefs).toEqual(['https://groups.google.com/g/platepal-testers', appLinks.platepal.optInUrl, appLinks.platepal.storeUrl])
    })
    noGroup(() => {
      const wrapper = mountIt(TesterSteps, { app: 'platepal' })
      expect(wrapper.text()).not.toContain('Join the tester group')
      for (const a of wrapper.findAll('a')) expect(['', '#', null]).not.toContain(a.attributes('href'))
    })
  })

  it('renders nothing for an app out of testing', () => {
    withConfig({ tracker: { testing: false } }, () => {
      expect(mountIt(TesterSteps, { app: 'tracker' }).find('ol').exists()).toBe(false)
    })
  })

  it('step links open in a new tab with rel="noopener noreferrer"', () => {
    for (const a of mountIt(TesterSteps, { app: 'tracker' }).findAll('a')) {
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toBe('noopener noreferrer')
    }
  })

  it('shows the hint of every step', () => {
    noGroup(() => {
      const text = mountIt(TesterSteps, { app: 'tracker' }).text()
      expect(text).toContain('Open the link with the same Google account and confirm.')
      expect(text).toContain('The store page works once you are a tester.')
    })
  })
})

describe('TesterCallout', () => {
  it('the band has one column per app in testing', () => {
    const wrapper = mountIt(TesterCallout, { variant: 'band' })
    expect(wrapper.find('h2').text()).toContain('Help us launch')
    expect(wrapper.findAll('[data-test=tester-app]').map((c) => c.find('h3').text())).toEqual(['PlatePal Tracker', 'PlatePal'])
    expect(wrapper.findAll('ol')).toHaveLength(2)
    expect(wrapper.text()).toContain('Android only.')
  })

  it('an app out of testing disappears from the band', () => {
    withConfig({ platepal: { testing: false } }, () => {
      const wrapper = mountIt(TesterCallout, { variant: 'band' })
      expect(wrapper.findAll('[data-test=tester-app]')).toHaveLength(1)
      expect(wrapper.text()).not.toContain('Eat together')
    })
  })

  it('renders nothing when neither app is in testing', () => {
    withConfig({ tracker: { testing: false }, platepal: { testing: false } }, () => {
      for (const variant of ['band', 'card']) {
        expect(mountIt(TesterCallout, { variant }).html()).toBe('<!--v-if-->')
      }
    })
  })

  it('the card links to /go/test/tracker and /go/test/platepal', () => {
    const hrefs = mountIt(TesterCallout, { variant: 'card' }).findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(['/go/test/tracker', '/go/test/platepal'])
  })
})

describe('tester strings', () => {
  const locales = { en, de, cs, jp }
  it.each(['en', 'de', 'cs', 'jp'])('%s has every showcase.tester string', (code) => {
    const tester = locales[code].showcase.tester
    for (const key of ['title', 'text', 'note', 'appTracker', 'appPlatePal']) expect(tester[key], key).toBeTruthy()
    for (const id of ['group', 'optIn', 'install']) {
      expect(tester.steps[id].title, id).toBeTruthy()
      expect(tester.steps[id].hint, id).toBeTruthy()
    }
    expect(tester.appTracker).toBe('PlatePal Tracker')
    expect(tester.appPlatePal).toBe('PlatePal')
  })
})
