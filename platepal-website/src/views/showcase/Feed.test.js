import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import Feed from './Feed.vue'
import { makeI18n, makeRouter } from '../../../test/mountHelpers.js'
import { token } from '../../showcase/adminSession.js'
import { showcaseConfig } from '../../config/showcase.js'

const post = (over = {}) => ({
  id: 'abcdefghijkl', origin: 'tracker', lang: 'en', title: 'Lentil dal', caption: 'Warm.', servings: 2,
  category: null, ingredients: [{ name: 'Lentils', amount: 100, unit: 'g', barcode: null }],
  nutrition: { calories: 800, protein: 40, carbs: 100, fat: 20, fiber: 10, sugar: 5, sodium: 1 },
  author: { public_id: 'au1', name: 'Mia', avatar: null, kind: 'user' },
  image: { card: 'https://tracker.plate-pal.de/v1/media/m1/card', full: 'f', og: 'o', width: 640, height: 480, colour: '#aabbcc' },
  published_at: '2026-12-20T10:00:00Z', stats: { imports: 0 }, can: [], ...over,
})

let fetchedUrls
let pages

function stubFetch(responses) {
  fetchedUrls = []
  pages = [...responses]
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    fetchedUrls.push(url)
    const next = pages.length > 1 ? pages.shift() : pages[0]
    if (next instanceof Error) throw next
    return { ok: true, status: 200, json: async () => next }
  }))
}

let router
let wrapper
async function mountFeed(path = '/recipes', posts = [post()], extra = {}) {
  if (posts) stubFetch([{ posts, next_cursor: null, ...extra }])
  router = makeRouter()
  router.push(path)
  await router.isReady()
  wrapper = mount(Feed, { global: { plugins: [makeI18n(), router] } })
  await flushPromises()
  return wrapper
}
async function clickFilter(value) {
  await wrapper.find(`[data-test=filter-platform] [data-value=${value}]`).trigger('click')
  await flushPromises()
}

beforeEach(() => vi.unstubAllGlobals())
afterEach(() => wrapper?.unmount())

describe('Feed while the preview is on', () => {
  const answer = (status, code) => vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status, json: async () => ({ error: { code } }) })))

  it.each([[404, 'platepal_not_found'], [503, 'platepal_showcase_off']])('a %s %s answer is the calm open-soon page, not an error', async (status, code) => {
    answer(status, code)
    await mountFeed('/recipes', null)
    expect(wrapper.find('[data-test=soon]').text()).toContain('Recipes open soon')
    expect(wrapper.find('[data-test=error]').exists()).toBe(false)
    expect(wrapper.find('[data-test=soon] [role=alert]').exists()).toBe(false)
    expect(wrapper.find('[data-test=soon-admin]').attributes('href')).toBe('/recipes/admin/login')
    expect(document.head.querySelector('meta[name=robots]')?.content).toBe('noindex')
  })

  it('an expired admin token (401) is cleared and shows open-soon with a sign-in-again link', async () => {
    token.value = 'ppad_old'
    answer(401, 'platepal_admin_unauthorized')
    await mountFeed('/recipes', null)
    expect(token.value).toBe('')
    expect(wrapper.find('[data-test=soon-admin]').text()).toBe('Sign in again')
    expect(wrapper.find('[data-test=error]').exists()).toBe(false)
  })

  it('other failures stay an error with retry', async () => {
    answer(500, 'http_500')
    await mountFeed('/recipes', null)
    expect(wrapper.find('[data-test=error]').exists()).toBe(true)
    expect(wrapper.find('[data-test=soon]').exists()).toBe(false)
  })

  it('with the preview switched off a 404 is an ordinary error', async () => {
    showcaseConfig.showcasePreview = false
    try {
      answer(404, 'platepal_not_found')
      await mountFeed('/recipes', null)
      expect(wrapper.find('[data-test=soon]').exists()).toBe(false)
      expect(wrapper.find('[data-test=error]').exists()).toBe(true)
    } finally {
      showcaseConfig.showcasePreview = true
    }
  })
})

describe('Feed', () => {
  it('renders one card per post with title, author, date, per-serving line and origin badge', async () => {
    await mountFeed('/recipes', [post(), post({ id: 'bbbbbbbbbbbb', origin: 'platepal', title: 'Soup' })])
    const cards = wrapper.findAll('[data-test=post-card]')
    expect(cards).toHaveLength(2)
    expect(cards[0].text()).toContain('Lentil dal')
    expect(cards[0].text()).toContain('Mia')
    expect(cards[0].find('time').attributes('datetime')).toBe('2026-12-20T10:00:00Z')
    expect(cards[0].text()).toContain('400 kcal')
    expect(cards[0].find('[data-test=origin]').text()).toBe('PlatePal Tracker')
    expect(cards[1].find('[data-test=origin]').text()).toBe('PlatePal')
    expect(cards[0].find('img').attributes('alt')).toContain('Lentil dal')
    expect(cards[0].find('img').attributes('loading')).toBe('lazy')
  })

  it('"Tracked N times" appears above 4 imports only', async () => {
    await mountFeed('/recipes', [post({ stats: { imports: 4 } })])
    expect(wrapper.find('[data-test=tracked]').exists()).toBe(false)
    wrapper.unmount()
    await mountFeed('/recipes', [post({ stats: { imports: 5 } })])
    expect(wrapper.find('[data-test=tracked]').text()).toBe('Tracked 5 times //')
  })

  it('a post without nutrition shows the no-values line', async () => {
    await mountFeed('/recipes', [post({ nutrition: undefined })])
    expect(wrapper.find('[data-test=nutrition]').text()).toBe('No nutrition values shared')
  })

  it('the filter is kept in the URL and sent to the API', async () => {
    await mountFeed('/recipes?from=platepal')
    expect(fetchedUrls.at(-1)).toContain('origin=platepal')
    await clickFilter('tracker')
    expect(router.currentRoute.value.query.from).toBe('tracker')
    expect(fetchedUrls.at(-1)).toContain('origin=tracker')
    await clickFilter('all')
    expect(router.currentRoute.value.query.from).toBeUndefined()
    expect(fetchedUrls.at(-1)).not.toContain('origin=')
  })

  it('the filter is a button group with aria-pressed', async () => {
    await mountFeed('/recipes?from=tracker')
    const buttons = wrapper.findAll('[data-test=filter-platform] button')
    expect(buttons.map((b) => b.attributes('aria-pressed'))).toEqual(['false', 'true', 'false'])
    expect(wrapper.find('[data-test=filter-platform]').attributes('role')).toBe('group')
  })

  it('an unknown ?from value is treated as all', async () => {
    await mountFeed('/recipes?from=bogus')
    expect(fetchedUrls.at(-1)).not.toContain('origin=')
    expect(wrapper.find('[data-test=filter-platform] [data-value=all]').attributes('aria-pressed')).toBe('true')
  })

  it('the language filter is sent to the API', async () => {
    await mountFeed('/recipes')
    await wrapper.find('[data-test=filter-lang] [data-value=de]').trigger('click')
    await flushPromises()
    expect(fetchedUrls.at(-1)).toContain('lang=de')
    expect(router.currentRoute.value.query.lang).toBe('de')
  })

  it('the PlatePal filter with no posts shows the PlatePal empty state', async () => {
    await mountFeed('/recipes?from=platepal', [])
    expect(wrapper.find('[data-test=empty]').text()).toBe('Coming with the next PlatePal release')
  })

  it('"Load more" asks for next_cursor and disappears at null', async () => {
    stubFetch([
      { posts: [post()], next_cursor: 'CUR1' },
      { posts: [post({ id: 'cccccccccccc', title: 'Second' })], next_cursor: null },
    ])
    await mountFeed('/recipes', null)
    expect(wrapper.findAll('[data-test=post-card]')).toHaveLength(1)
    await wrapper.find('[data-test=load-more]').trigger('click')
    await flushPromises()
    expect(fetchedUrls.at(-1)).toContain('cursor=CUR1')
    expect(wrapper.findAll('[data-test=post-card]')).toHaveLength(2)
    expect(wrapper.find('[data-test=load-more]').exists()).toBe(false)
  })

  it('an API failure shows a retry message and the tester band still renders', async () => {
    stubFetch([new Error('down'), { posts: [post()], next_cursor: null }])
    await mountFeed('/recipes', null)
    expect(wrapper.find('[data-test=error]').exists()).toBe(true)
    expect(wrapper.find('[data-test=tester]').exists()).toBe(true)
    await wrapper.find('[data-test=retry]').trigger('click')
    await flushPromises()
    expect(wrapper.find('[data-test=error]').exists()).toBe(false)
    expect(wrapper.findAll('[data-test=post-card]')).toHaveLength(1)
  })

  it('post text is rendered as text', async () => {
    await mountFeed('/recipes', [post({ title: '<img src=x onerror=alert(1)>', author: { public_id: 'a', name: '<b>x</b>', avatar: null, kind: 'user' } })])
    expect(wrapper.find('img[src="x"]').exists()).toBe(false)
    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.text()).toContain('<img src=x')
    expect(wrapper.text()).toContain('<b>x</b>')
  })

  it('only https image URLs are used', async () => {
    await mountFeed('/recipes', [post({ image: { ...post().image, card: 'javascript:alert(1)' } })])
    expect(wrapper.find('[data-test=post-card] img').exists()).toBe(false)
  })

  it('the tester band sits between the hero and the grid', async () => {
    await mountFeed()
    const order = [...wrapper.element.querySelectorAll('[data-test=hero],[data-test=tester],[data-test=grid]')].map((e) => e.dataset.test)
    expect(order).toEqual(['hero', 'tester', 'grid'])
  })
})
