import { describe, it, expect } from 'vitest'
import router from './index.js'
import en from '../locales/en.js'
import de from '../locales/de.js'
import cs from '../locales/cs.js'
import jp from '../locales/jp.js'
import { grepSources } from '../../test/helpers.js'
import { makeI18n } from '../../test/mountHelpers.js'
import { installDocumentMeta } from './seo.js'
import { nextTick } from 'vue'

const locales = { en, de, cs, jp }

describe('old wiki URLs', () => {
  it.each(['/wiki', '/wiki/recipes', '/wiki/recipes/dal', '/wiki/ingredients', '/wiki/ingredients/salt'])(
    '%s redirects to /recipes',
    async (path) => {
      await router.push(path)
      expect(router.currentRoute.value.path).toBe('/recipes')
    },
  )

  // The admin guard sends a visit without a token to the login.
  it.each(['/wiki/admin', '/wiki/admin/login', '/wiki/admin/recipes/new'])(
    '%s ends on the admin login',
    async (path) => {
      await router.push(path)
      expect(router.currentRoute.value.path).toBe('/recipes/admin/login')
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
    expect(locales[code].showcase.comingSoon).toBeUndefined()
  })

  it.each(['en', 'de', 'cs', 'jp'])('%s privacy text does not mention an admin cookie', (code) => {
    expect(JSON.stringify(locales[code].privacy)).not.toMatch(/wiki|admin.login|administrátora|管理者ログイン/i)
  })
})

describe('go/test and robots hook', () => {
  const robots = () => document.head.querySelector('meta[name="robots"]')

  it.each(['tracker', 'platepal'])('/go/test/%s resolves to GoTest', (app) => {
    expect(router.resolve(`/go/test/${app}`).name).toBe('GoTest')
  })

  it('an unknown /go/test app resolves to NotFound', () => {
    expect(router.resolve('/go/test/other').name).toBe('NotFound')
  })

  it.each(['/go/test/tracker', '/go/test/platepal'])('%s sets noindex', async (path) => {
    await router.push(path)
    expect(robots()?.content).toBe('noindex')
  })

  it.each(['/recipes/admin/queue', '/recipes/report', '/recipes/report/x', '/go/anything'])('%s sets noindex', async (path) => {
    await router.push('/').catch(() => {})
    await router.push(path)
    expect(robots()?.content).toBe('noindex')
  })

  it.each(['/recipes/admin', '/recipes/admin/login'])('%s sets noindex, nofollow', async (path) => {
    await router.push('/').catch(() => {})
    await router.push(path)
    expect(robots()?.content).toBe('noindex, nofollow')
  })

  it('removes noindex on pages that may be indexed', async () => {
    await router.push('/go/test/tracker')
    expect(robots()).not.toBeNull()
    await router.push('/recipes')
    expect(robots()).toBeNull()
    await router.push('/')
    expect(robots()).toBeNull()
  })

  it('sets the title from meta.titleKey on /recipes and restores it elsewhere', async () => {
    const i18n = makeI18n('de')
    document.title = 'Base'
    installDocumentMeta(router, i18n)
    await router.push('/recipes')
    await nextTick()
    expect(document.title).toBe(de.showcase.feed.metaTitle)
    i18n.global.locale.value = 'en'
    await nextTick()
    expect(document.title).toBe(en.showcase.feed.metaTitle)
    await router.push('/')
    await nextTick()
    expect(document.title).toBe('Base')
  })
})

describe('post, author and go routes', () => {
  it.each([
    ['/recipes/p/abcdefghijkl', 'RecipePost'],
    ['/recipes/u/mia_k', 'RecipeAuthor'],
    ['/go/track/abcdefghijkl', 'GoTrack'],
    ['/go/eat/abcdefghijkl', 'GoEat'],
  ])('%s resolves to %s', (path, name) => {
    expect(router.resolve(path).name).toBe(name)
  })

  it('the author page says noindex, follow and the go pages noindex', () => {
    expect(router.resolve('/recipes/u/mia_k').meta.robots).toBe('noindex, follow')
    expect(router.resolve('/go/track/abcdefghijkl').meta.robots).toBe('noindex')
  })
})
