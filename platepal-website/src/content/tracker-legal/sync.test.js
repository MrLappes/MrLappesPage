import { createHash } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { renderMarkdown } from '../../utils/markdown.js'
import en from '../../locales/en.js'
import de from '../../locales/de.js'
import cs from '../../locales/cs.js'
import jp from '../../locales/jp.js'

const locales = { en, de, cs, jp }

const dir = resolve(process.cwd(), 'src/content/tracker-legal') + '/'
const read = (name) => readFileSync(dir + name, 'utf8')

// SHA-256 of the copies of docs/legal/ in the PlatePal Tracker repository
// (commit 1d5d0fd). The tracker repo is the source of truth and is not
// available in this repo's CI, so the copies are pinned here. When the texts
// change there: copy the files, then update these hashes in the same commit.
const PINNED = {
  'privacy.de.md': 'b8c332010705cf501f559e085e840f6256c4cff089db1a057f7694b8e9d06af0',
  'privacy.en.md': '5395ba03900c0ba3d6b4ed0048746d266a6aed84c4b826e8868df565004c0cd2',
  'terms.de.md': 'b51c148e63467f7d1eec8548c2f115b2024bfe2dbdf9b2d50787abe6d0840f62',
  'terms.en.md': 'bd242e8bc69494da6e18faf6478a6c038736c0c5b66543e18ec01736eab82b01',
  'delete-account.de.md': '591ad77ee7fdf16f4699fafe867c12cdb5431b88dae35eded7eed92c20b527a3',
  'delete-account.en.md': 'b3aa02ddaada527bc8b7a5ed065b45a3c4044b3e6b1a4acb4e48b52c99574062',
  'community-rules.de.md': 'c77851bd007e8e0b05b8252703050b4539513e542f4fd16ba344c1398326836b',
  'community-rules.en.md': 'cade1339f95c8f108576034a09d694ea41bee0330c76288565acbafc7a244b86',
}

const DOCS = ['privacy', 'terms', 'ai-notice', 'delete-account', 'community-rules', 'impressum']

describe('tracker legal texts', () => {
  it('every legal document has a German and an English file', () => {
    for (const doc of DOCS) {
      for (const lang of ['de', 'en']) {
        expect(existsSync(`${dir}${doc}.${lang}.md`), `${doc}.${lang}.md`).toBe(true)
      }
    }
  })

  it('the rules exist in German and English and carry the same version line', () => {
    const version = (text) => /^Version (\d{4}-\d{2}-\d{2})/m.exec(text)?.[1]
    const de = version(read('community-rules.de.md'))
    expect(de).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(version(read('community-rules.en.md'))).toBe(de)
  })

  it('the website copies are identical to the tracker repo texts', () => {
    for (const [name, hash] of Object.entries(PINNED)) {
      expect(createHash('sha256').update(readFileSync(dir + name)).digest('hex'), name).toBe(hash)
    }
  })

  it('keeps the DRAFT markers until the texts are approved', () => {
    for (const name of Object.keys(PINNED)) {
      expect(read(name), name).toContain('<!-- DRAFT')
    }
  })

  it('renders every pinned text without raw markup leaking through', () => {
    for (const name of Object.keys(PINNED)) {
      const { html, title, sections } = renderMarkdown(read(name))
      expect(title, name).not.toBe('')
      expect(sections.length, name).toBeGreaterThan(0)
      expect(html, name).not.toMatch(/<script|<!--|\*\*|^## /m)
    }
  })

  it('the feed no longer shows the coming-soon text', () => {
    for (const code of Object.keys(locales)) {
      expect(locales[code].showcase.comingSoon).toBeUndefined()
    }
  })
})
