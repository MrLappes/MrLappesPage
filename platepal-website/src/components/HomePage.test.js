import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HomePage from './HomePage.vue'
import { appLinks, installUrl } from '../config/appLinks.js'
import { makeI18n, makeRouter } from '../../test/mountHelpers.js'

const QrStub = { name: 'QrCode', props: ['value', 'label'], template: '<canvas :data-value="value" />' }

describe('HomePage Tracker card', () => {
  it('"Join beta" and its QR code lead to the steps page, not the bare opt-in link', () => {
    const w = mount(HomePage, {
      props: { darkMode: false },
      global: { plugins: [makeI18n(), makeRouter()], stubs: { QrCode: QrStub, AnimatedBackground: true } },
    })
    const hrefs = w.findAll('a').map((a) => a.attributes('href'))
    expect(installUrl('tracker')).toBe('https://plate-pal.de/go/test/tracker')
    expect(hrefs.filter((h) => h === installUrl('tracker'))).toHaveLength(2)
    expect(hrefs).not.toContain(appLinks.tracker.optInUrl)
    const qr = w.findAllComponents({ name: 'QrCode' }).find((c) => c.props('label') === w.vm.$t('home.trackerProject.qrLabel'))
    expect(qr.props('value')).toBe(installUrl('tracker'))
  })
})
