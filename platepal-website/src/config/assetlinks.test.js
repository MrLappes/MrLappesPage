import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { appLinks } from './appLinks.js'

const file = JSON.parse(readFileSync('public/.well-known/assetlinks.json', 'utf8'))

const TRACKER_APP_SIGNING = 'CE:B2:47:A6:E7:F0:98:88:C3:5A:21:FF:D1:E9:8D:22:5D:4E:97:C1:40:37:57:02:6B:0A:33:8B:5B:5A:75:C5'
const UPLOAD = 'FE:C9:EF:C8:EA:00:A5:60:5F:39:36:F5:3B:F8:F7:35:6B:26:D7:3D:53:E3:F6:85:20:E0:87:4A:07:02:7D:9E'
const PLATEPAL = '4C:A1:F1:65:DF:FB:AA:36:2E:2C:36:59:6E:32:46:E3:49:6F:FA:7F:36:6F:CA:9C:20:1C:21:10:D4:5E:E6:F8'

describe('assetlinks.json', () => {
  it('lists the Tracker and PlatePal with their literal fingerprints', () => {
    const prints = Object.fromEntries(file.map((e) => [e.target.package_name, e.target.sha256_cert_fingerprints]))
    expect(prints).toEqual({
      'com.platepal.platepaltracker': [TRACKER_APP_SIGNING, UPLOAD],
      'com.lappalis.plate_pal': [PLATEPAL, UPLOAD],
    })
  })

  it('every entry delegates handle_all_urls to an android_app with well-formed fingerprints', () => {
    for (const e of file) {
      expect(e.relation).toEqual(['delegate_permission/common.handle_all_urls'])
      expect(e.target.namespace).toBe('android_app')
      for (const p of e.target.sha256_cert_fingerprints) expect(p).toMatch(/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/)
    }
  })

  it('the package ids match the app links config', () => {
    expect(file.map((e) => e.target.package_name).sort()).toEqual(
      [appLinks.platepal.packageId, appLinks.tracker.packageId].sort(),
    )
  })
})
