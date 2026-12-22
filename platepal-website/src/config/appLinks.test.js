import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { appLinks, installUrl, isTesting, testerPageUrl, testerSteps } from './appLinks.js'
import { grepSources, withConfig } from '../../test/helpers.js'

describe('appLinks', () => {
  it('every link is https on play.google.com, groups.google.com or a plate-pal.de host, without credentials', () => {
    const urls = [appLinks.testerGroupUrl, appLinks.tracker.optInUrl, appLinks.tracker.storeUrl,
      appLinks.platepal.optInUrl, appLinks.platepal.storeUrl, appLinks.platepal.webUrl].filter(Boolean)
    for (const url of urls) {
      const u = new URL(url)
      expect(u.protocol).toBe('https:')
      expect(u.username).toBe('')
      expect(['play.google.com', 'groups.google.com', 'plate-pal.de'].includes(u.hostname) || u.hostname.endsWith('.plate-pal.de')).toBe(true)
    }
  })

  it('holds the real links', () => {
    expect(appLinks.testerGroupUrl).toBe('https://groups.google.com/g/platepal-app-testers')
    expect(appLinks.tracker.optInUrl).toBe('https://play.google.com/apps/testing/com.platepal.platepaltracker')
    expect(appLinks.tracker.storeUrl).toBe('https://play.google.com/store/apps/details?id=com.platepal.platepaltracker')
    expect(appLinks.platepal.optInUrl).toBe('https://play.google.com/apps/testing/com.lappalis.plate_pal')
    expect(appLinks.platepal.storeUrl).toBe('https://play.google.com/store/apps/details?id=com.lappalis.plate_pal')
    expect(appLinks.platepal.webUrl).toBe('https://use.plate-pal.de')
  })

  it('the steps are opt-in then install, with the group first only when it is set', () => {
    withConfig({ testerGroupUrl: null }, () => {
      expect(testerSteps('tracker').map((s) => s.id)).toEqual(['optIn', 'install'])
      expect(testerSteps('tracker')[0].url).toBe('https://play.google.com/apps/testing/com.platepal.platepaltracker')
    })
    withConfig({ testerGroupUrl: 'https://groups.google.com/g/platepal-testers' }, () =>
      expect(testerSteps('platepal').map((s) => s.id)).toEqual(['group', 'optIn', 'install']))
    expect(testerSteps('platepal')[0]).toEqual({ id: 'group', url: 'https://groups.google.com/g/platepal-app-testers' })
    withConfig({ tracker: { testing: false } }, () => expect(testerSteps('tracker')).toEqual([]))
  })

  it('installUrl is the steps page while testing and the store page afterwards', () => {
    expect(isTesting('tracker')).toBe(true)
    expect(testerPageUrl('tracker')).toBe('https://plate-pal.de/go/test/tracker')
    expect(installUrl('platepal')).toBe('https://plate-pal.de/go/test/platepal')
    withConfig({ tracker: { testing: false } }, () => {
      expect(isTesting('tracker')).toBe(false)
      expect(installUrl('tracker')).toBe(appLinks.tracker.storeUrl)
    })
    expect(appLinks.tracker.testing).toBe(true)
  })

  it('the home page writes no Play or web-app URL itself, and the old internal-test link is gone', () => {
    expect(readFileSync('src/components/HomePage.vue', 'utf8')).not.toMatch(/play\.google\.com|use\.plate-pal\.de/)
    expect(grepSources(/internaltest/)).toEqual([])
  })
})
