import { describe, it, expect } from 'vitest'
import router from './index.js'
import en from '../locales/en.js'
import de from '../locales/de.js'
import cs from '../locales/cs.js'
import jp from '../locales/jp.js'
import { grepSources } from '../../test/helpers.js'

const locales = { en, de, cs, jp }

describe('old wiki URLs', () => {
  it.each(['/wiki', '/wiki/recipes', '/wiki/recipes/dal', '/wiki/ingredients', '/wiki/ingredients/salt'])(
    '%s redirects to /recipes',
    async (path) => {
      await router.push(path)
      expect(router.currentRoute.value.path).toBe('/recipes')
    },
  )

  // T26 moves the admin pages; update the target here when it does.
  it.each(['/wiki/admin', '/wiki/admin/login', '/wiki/admin/recipes/new'])(
    '%s redirects to /recipes/admin',
    async (path) => {
      await router.push(path)
      expect(router.currentRoute.value.path).toBe('/recipes/admin')
    },
  )
})

describe('recipes shell', () => {
  it('has a Recipes route at /recipes', () => {
    expect(router.resolve('/recipes').name).toBe('Recipes')
  })
})

describe('wiki removal', () => {
  it('no source file mentions the wiki API or Tiptap', () => {
    expect(grepSources(/wiki-api|@tiptap|wiki\/auth/)).toEqual([])
  })

  it.each(['en', 'de', 'cs', 'jp'])('%s has showcase.nav and no wiki key', (code) => {
    expect(locales[code].wiki).toBeUndefined()
    expect(locales[code].showcase.nav).toBeTruthy()
    expect(locales[code].showcase.comingSoon.title).toBeTruthy()
    expect(locales[code].showcase.comingSoon.text).toBeTruthy()
  })

  it.each(['en', 'de', 'cs', 'jp'])('%s privacy text does not mention an admin cookie', (code) => {
    expect(JSON.stringify(locales[code].privacy)).not.toMatch(/wiki|admin.login|administrátora|管理者ログイン/i)
  })
})
