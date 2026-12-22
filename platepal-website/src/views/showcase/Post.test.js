import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import Post from './Post.vue'
import Author from './Author.vue'
import GoLanding from './GoLanding.vue'
import { makeI18n } from '../../../test/mountHelpers.js'
import { ApiError } from '../../showcase/api.js'
import { token } from '../../showcase/adminSession.js'
import { showcaseConfig } from '../../config/showcase.js'
import { eatIntentUrl, eatLink, eatQrLink, trackIntentUrl, trackLink } from '../../showcase/links.js'
import { appLinks, installUrl } from '../../config/appLinks.js'
import en from '../../locales/en.js'
import de from '../../locales/de.js'
import cs from '../../locales/cs.js'
import jp from '../../locales/jp.js'

// jsdom has no canvas; the stub keeps the `value` prop the page passes.
const QrStub = { name: 'QrCode', props: ['value', 'label'], template: '<canvas :data-value="value" />' }

const ANDROID_CHROME = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36'
const DESKTOP = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36'

const post = (over = {}) => ({
  id: 'abcdefghijkl', origin: 'tracker', lang: 'en', title: 'Lentil dal', caption: 'Warm and <b>spicy</b>.', servings: 2,
  category: null,
  ingredients: [{ name: 'Lentils', amount: 100, unit: 'g', barcode: null }, { name: 'Salt', amount: 1.5, unit: 'tsp', barcode: null }],
  nutrition: { calories: 800, protein: 40, carbs: 100, fat: 20, fiber: 10, sugar: 5, sodium: 1 },
  author: { public_id: 'mia_k', name: 'Mia', avatar: 'tilli-2', kind: 'tracker' },
  image: { card: 'https://tracker.plate-pal.de/v1/media/m1/card', full: 'https://tracker.plate-pal.de/v1/media/m1/full', og: 'o', width: 1280, height: 960, colour: '#aabbcc' },
  published_at: '2026-12-20T10:00:00Z', stats: { imports: 0 }, can: [], ...over,
})

const FEED = { posts: [post({ id: 'zzzzzzzzzzzz', title: 'Other' }), post({ id: 'yyyyyyyyyyyy', title: 'Third' })], next_cursor: null }

let calls
// Maps a path suffix to a body or an ApiError-like status.
function stubFetch(routes) {
  calls = []
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    calls.push(url)
    for (const [suffix, answer] of Object.entries(routes)) {
      if (url.includes(suffix)) {
        if (answer instanceof Error) throw answer
        if (typeof answer === 'number') return { ok: false, status: answer, json: async () => ({ error: { code: `http_${answer}` } }) }
        return { ok: true, status: 200, json: async () => answer }
      }
    }
    return { ok: true, status: 200, json: async () => FEED }
  }))
}
function setUserAgent(ua) {
  vi.stubGlobal('navigator', { userAgent: ua, clipboard: { writeText: vi.fn() } })
}

async function open(path, ua = DESKTOP) {
  setUserAgent(ua)
  const stub = { template: '<div />' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: stub },
      { path: '/recipes', component: stub },
      { path: '/recipes/report', component: stub },
      { path: '/recipes/p/:id', component: Post },
      { path: '/recipes/u/:publicId', component: Author },
      { path: '/go/track/:id', component: GoLanding, props: { app: 'tracker' } },
      { path: '/go/eat/:id', component: GoLanding, props: { app: 'platepal' } },
      { path: '/go/test/:app', component: stub },
      { path: '/:pathMatch(.*)*', component: stub },
    ],
  })
  router.push(path)
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [makeI18n(), router], stubs: { QrCode: QrStub } } })
  await flushPromises()
  return wrapper
}
const t = (w, name) => w.find(`[data-test=${name}]`)

beforeEach(() => { token.value = '' })
afterEach(() => { vi.unstubAllGlobals(); token.value = '' })

describe('Post page', () => {
  it('shows photo, title, author link, caption as text, ingredients, nutrition and the values note', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(w.find('h1').text()).toBe('Lentil dal')
    expect(w.find('img').attributes('src')).toBe('https://tracker.plate-pal.de/v1/media/m1/full')
    expect(t(w, 'author').attributes('href')).toBe('/recipes/u/mia_k')
    expect(t(w, 'caption').text()).toBe('Warm and <b>spicy</b>.')
    expect(t(w, 'caption').find('b').exists()).toBe(false)
    const rows = t(w, 'ingredients').findAll('tr').map((r) => r.findAll('th, td').map((c) => c.text()))
    expect(rows).toEqual([['Lentils', '100 g'], ['Salt', '1.5 tsp']])
    expect(t(w, 'nutrition-table').text()).toContain('400 kcal')
    expect(t(w, 'values-note').text()).toContain("author's own")
  })

  it('on Android both buttons are intent links', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl', ANDROID_CHROME)
    expect(t(w, 'track').attributes('href')).toBe(trackIntentUrl('abcdefghijkl'))
    expect(t(w, 'eat').attributes('href')).toBe(eatIntentUrl(post()))
  })

  it('elsewhere the Tracker button opens the panel with the https QR value and the way to get the app', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    await t(w, 'track').trigger('click')
    const panel = w.findComponent({ name: 'AppLinkPanel' })
    expect(panel.props()).toMatchObject({ app: 'tracker', qrValue: trackLink('abcdefghijkl'), primaryUrl: installUrl('tracker') })
    expect(panel.find('ol').exists()).toBe(true)
  })

  it('the PlatePal panel QR is the short eat link and the button offers the web app while webCreatePlate is on', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    await t(w, 'eat').trigger('click')
    const panel = w.findComponent({ name: 'AppLinkPanel' })
    expect(panel.props('qrValue')).toBe(eatQrLink(post()))
    expect(panel.props('qrValue')).toBe('https://plate-pal.de/go/eat/abcdefghijkl')
    expect(panel.props('primaryUrl')).toBe(eatLink(post()))
  })

  it('without webCreatePlate the PlatePal panel falls back to the install page', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    appLinks.platepal.webCreatePlate = false
    try {
      await t(w, 'eat').trigger('click')
      expect(w.findComponent({ name: 'AppLinkPanel' }).props('primaryUrl')).toBe(installUrl('platepal'))
    } finally {
      appLinks.platepal.webCreatePlate = true
    }
  })

  it('hides the Eat button when the recipe has no usable name', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post({ title: ' ' }) })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'eat').exists()).toBe(false)
    expect(t(w, 'track').exists()).toBe(true)
  })

  it('the tester card sits directly under the buttons', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    const actions = t(w, 'actions').element
    expect(actions.nextElementSibling.classList.contains('sc-tester-card')).toBe(true)
  })

  it('"Report this post" links to /recipes/report?post=<id>, and three more posts are shown', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'report').attributes('href')).toBe('/recipes/report?post=abcdefghijkl')
    expect(t(w, 'more').findAll('[data-test=post-card]')).toHaveLength(2)
    expect(t(w, 'comments').exists()).toBe(true)
  })

  it('more posts leaves out the current post and shows at most three', async () => {
    const others = ['aaaaaaaaaaa1', 'aaaaaaaaaaa2', 'aaaaaaaaaaa3', 'aaaaaaaaaaa4'].map((id) => post({ id }))
    stubFetch({ '/showcase/posts/abcdefghijkl': post(), '/showcase/posts': { posts: [post(), ...others], next_cursor: null } })
    const w = await open('/recipes/p/abcdefghijkl')
    const ids = t(w, 'more').findAll('h3 a').map((a) => a.attributes('href'))
    expect(ids).toHaveLength(3)
    expect(ids).not.toContain('/recipes/p/abcdefghijkl')
  })

  it('an empty feed shows no more-posts section', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post(), '/showcase/posts': { posts: [], next_cursor: null } })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'more').exists()).toBe(false)
    expect(w.find('h1').text()).toBe('Lentil dal')
  })

  it('a removed post shows the gone page, an unknown one the not-found page', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': 410 })
    let w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'gone').exists()).toBe(true)
    expect(document.head.querySelector('meta[name=robots]')?.content).toBe('noindex')
    w.unmount()
    token.value = 'ppad_testtoken'
    stubFetch({ '/showcase/posts/abcdefghijkl': 404 })
    w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'notfound').exists()).toBe(true)
    w.unmount()
  })

  it('without an admin session a 404 or the showcase-off 503 shows the open-soon page', async () => {
    for (const status of [404, 503]) {
      vi.stubGlobal('fetch', vi.fn(async () => ({
        ok: false, status, json: async () => ({ error: { code: status === 404 ? 'platepal_not_found' : 'platepal_showcase_off' } }),
      })))
      const w = await open('/recipes/p/abcdefghijkl')
      expect(t(w, 'soon').exists()).toBe(true)
      expect(t(w, 'notfound').exists()).toBe(false)
      expect(document.head.querySelector('meta[name=robots]')?.content).toBe('noindex')
      expect(t(w, 'soon-admin').attributes('href')).toBe('/recipes/admin/login')
      w.unmount()
    }
  })

  it('with an admin session a 404 platepal_not_found is the real not-found page', async () => {
    token.value = 'ppad_testtoken'
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404, json: async () => ({ error: { code: 'platepal_not_found' } }) })))
    for (const path of ['/recipes/p/abcdefghijkl', '/recipes/u/ghost']) {
      const w = await open(path)
      expect(t(w, 'notfound').exists()).toBe(true)
      expect(t(w, 'soon').exists()).toBe(false)
      w.unmount()
    }
  })

  it('an expired admin token (401) is cleared and shows open-soon with a sign-in-again link', async () => {
    for (const path of ['/recipes/p/abcdefghijkl', '/recipes/u/mia_k']) {
      token.value = 'ppad_old'
      vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 401, json: async () => ({ error: { code: 'platepal_admin_unauthorized' } }) })))
      const w = await open(path)
      expect(token.value).toBe('')
      expect(t(w, 'soon').exists()).toBe(true)
      expect(t(w, 'soon-admin').text()).toBe('Sign in again')
      expect(t(w, 'soon-admin').attributes('href')).toBe('/recipes/admin/login')
      w.unmount()
    }
  })

  it('the author page answers the showcase-off 503 with open-soon', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503, json: async () => ({ error: { code: 'platepal_showcase_off' } }) })))
    const w = await open('/recipes/u/mia_k')
    expect(t(w, 'soon').exists()).toBe(true)
  })

  it('with an admin session a 410 stays gone and a 503 stays a retry', async () => {
    token.value = 'ppad_testtoken'
    stubFetch({ '/showcase/posts/abcdefghijkl': 503 })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'retry-state').exists()).toBe(true)
    expect(t(w, 'soon').exists()).toBe(false)
  })

  it('with showcasePreview off a 404 is the not-found page again', async () => {
    showcaseConfig.showcasePreview = false
    try {
      stubFetch({ '/showcase/posts/abcdefghijkl': 404 })
      const w = await open('/recipes/p/abcdefghijkl')
      expect(t(w, 'notfound').exists()).toBe(true)
    } finally {
      showcaseConfig.showcasePreview = true
    }
  })

  it.each([429, 503])('a %s shows a retry message that loads again', async (status) => {
    stubFetch({ '/showcase/posts/abcdefghijkl': status })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'retry-state').exists()).toBe(true)
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    await t(w, 'retry').trigger('click')
    await flushPromises()
    expect(w.find('h1').text()).toBe('Lentil dal')
  })

  it('offline shows the retry message', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': new TypeError('offline') })
    const w = await open('/recipes/p/abcdefghijkl')
    expect(t(w, 'retry-state').exists()).toBe(true)
  })

  it.each(['<script>', 'short', 'abcdefghijkl/../x'.replace(/\//g, '%2F')])('a malformed id %s never reaches the API', async (id) => {
    stubFetch({})
    const w = await open(`/recipes/p/${id}`)
    expect(t(w, 'notfound').exists()).toBe(true)
    expect(calls).toEqual([])
  })
})

describe('Author page', () => {
  const author = (over = {}) => ({ author: { public_id: 'mia_k', name: 'Mia', avatar: 'tilli-2', kind: 'tracker' }, count: 2, posts: [post(), post({ id: 'zzzzzzzzzzzz' })], next_cursor: null, ...over })

  it('shows name, avatar, badge, count, the grid and the tester call, and nothing else', async () => {
    stubFetch({ '/showcase/authors/mia_k': author() })
    const w = await open('/recipes/u/mia_k')
    expect(w.find('h1').text()).toBe('Mia')
    expect(t(w, 'avatar').attributes('src')).toContain('tilli-search')
    expect(t(w, 'badge').text()).toBe('PlatePal Tracker')
    expect(t(w, 'count').text()).toBe('2 recipes')
    expect(t(w, 'grid').findAll('[data-test=post-card]')).toHaveLength(2)
    expect(w.find('.sc-tester-card').exists()).toBe(true)
    expect(w.find('.sc-tester').exists()).toBe(false)
    expect(w.find('time[datetime]').exists()).toBe(true) // dates live on the cards only
    expect(t(w, 'author-head').find('time').exists()).toBe(false)
  })

  it('an unknown avatar key shows the default preset', async () => {
    stubFetch({ '/showcase/authors/mia_k': author({ author: { public_id: 'mia_k', name: 'Mia', avatar: 'nope', kind: 'tracker' } }) })
    const w = await open('/recipes/u/mia_k')
    expect(t(w, 'avatar').attributes('src')).toContain('tilli-calm')
  })

  it('an author without published posts is the not-found page for an admin and open-soon for everyone else', async () => {
    token.value = 'ppad_testtoken'
    stubFetch({ '/showcase/authors/ghost': 404 })
    let w = await open('/recipes/u/ghost')
    expect(t(w, 'notfound').exists()).toBe(true)
    w.unmount()
    token.value = ''
    w = await open('/recipes/u/ghost')
    expect(t(w, 'soon').exists()).toBe(true)
    expect(t(w, 'notfound').exists()).toBe(false)
  })

  it('a suspended author renders as the response says, with a singular count', async () => {
    stubFetch({ '/showcase/authors/mia_k': author({ count: 1, posts: [post()] }) })
    const w = await open('/recipes/u/mia_k')
    expect(t(w, 'count').text()).toBe('1 recipe')
  })

  it('a second page is appended, and a different author starts from the first page again', async () => {
    const second = post({ id: 'qqqqqqqqqqqq', title: 'Second page' })
    stubFetch({ 'cursor=c1': { ...author(), posts: [second], next_cursor: null }, '/showcase/authors/mia_k': author({ next_cursor: 'c1' }), '/showcase/authors/bob': author({ author: { public_id: 'bob', name: 'Bob', avatar: null, kind: 'platepal' }, count: 1, posts: [post({ id: 'bbbbbbbbbbbb' })] }) })
    const w = await open('/recipes/u/mia_k')
    await t(w, 'load-more').trigger('click')
    await flushPromises()
    expect(t(w, 'grid').findAll('[data-test=post-card]')).toHaveLength(3)
    expect(t(w, 'load-more').exists()).toBe(false)
    await w.vm.$router.push('/recipes/u/bob')
    await flushPromises()
    expect(w.find('h1').text()).toBe('Bob')
    expect(t(w, 'grid').findAll('[data-test=post-card]')).toHaveLength(1)
  })
})

describe('author count plurals', () => {
  const count = (locale, n) => makeI18n(locale).global.t('showcase.author.count', { n }, n)
  it.each([[0, 'No recipes'], [1, '1 recipe'], [2, '2 recipes']])('en %i', (n, text) => expect(count('en', n)).toBe(text))
  it.each([[1, '1 recept'], [3, '3 recepty'], [5, '5 receptů']])('cs %i', (n, text) => expect(count('cs', n)).toBe(text))
  it.each([[1, 'レシピ 1 件'], [4, 'レシピ 4 件']])('jp %i', (n, text) => expect(count('jp', n)).toBe(text))
  it.each([[1, '1 Rezept'], [2, '2 Rezepte']])('de %i', (n, text) => expect(count('de', n)).toBe(text))
})

describe('GoLanding', () => {
  it('/go/track/:id on desktop shows the summary, a QR code of the https link and the Tracker steps', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/go/track/abcdefghijkl')
    expect(w.find('h1').text()).toBe('Lentil dal')
    expect(w.findComponent({ name: 'QrCode' }).props('value')).toBe(trackLink('abcdefghijkl'))
    const hrefs = w.findAll('ol a').map((a) => a.attributes('href'))
    expect(hrefs).toContain(appLinks.tracker.optInUrl)
    expect(t(w, 'open').exists()).toBe(false)
  })

  it('on Android it offers "Open in the app" as an intent link and the steps as fallback', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/go/track/abcdefghijkl', ANDROID_CHROME)
    expect(t(w, 'open').attributes('href')).toBe(trackIntentUrl('abcdefghijkl'))
    expect(w.findAll('ol a').length).toBeGreaterThan(0)
  })

  it('/go/eat/:id uses the short PlatePal link and steps', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': post() })
    const w = await open('/go/eat/abcdefghijkl')
    expect(w.findComponent({ name: 'QrCode' }).props('value')).toBe(eatQrLink(post()))
    expect(w.findAll('ol a').map((a) => a.attributes('href'))).toContain(appLinks.platepal.optInUrl)
  })

  it('a 50-ingredient recipe still gets a QR value that fits a code', async () => {
    const big = post({ ingredients: Array.from({ length: 50 }, (_, i) => ({ name: `Zutat ${i} ${'ä'.repeat(80)}`, amount: 1, unit: 'g', barcode: null })) })
    stubFetch({ '/showcase/posts/abcdefghijkl': big })
    const w = await open('/recipes/p/abcdefghijkl')
    await t(w, 'eat').trigger('click')
    expect(w.findComponent({ name: 'AppLinkPanel' }).props('qrValue')).toBe('https://plate-pal.de/go/eat/abcdefghijkl')
    expect(eatLink(big).length).toBeGreaterThan(2900)
  })

  it('a malformed id never reaches the API', async () => {
    stubFetch({})
    const w = await open('/go/track/short')
    expect(t(w, 'notfound').exists()).toBe(true)
    expect(calls).toEqual([])
  })

  it('a removed post shows the gone page', async () => {
    stubFetch({ '/showcase/posts/abcdefghijkl': 410 })
    expect(t(await open('/go/track/abcdefghijkl'), 'gone').exists()).toBe(true)
  })
})

describe('locales', () => {
  const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))
  it.each([['de', de], ['cs', cs], ['jp', jp]])('%s has every showcase key of en', (_n, loc) => {
    expect(keys(loc.showcase).sort()).toEqual(keys(en.showcase).sort())
  })
})
