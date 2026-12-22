import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import Report from './Report.vue'
import Transparency from './Transparency.vue'
import PrivacyPolicy from '../PrivacyPolicy.vue'
import TrackerLegal from '../TrackerLegal.vue'
import { makeI18n } from '../../../test/mountHelpers.js'
import router from '../../router/index.js'
import en from '../../locales/en.js'
import de from '../../locales/de.js'
import cs from '../../locales/cs.js'
import jp from '../../locales/jp.js'

const ID = 'abcdefghijkl'
let sent
let answer

// Every call to the API goes through the stubbed global fetch; nothing reaches the network.
function stubFetch(responder) {
  sent = []
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    sent.push({ url, init, body: init?.body ? JSON.parse(init.body) : undefined })
    return responder(url, init)
  }))
}
const okJson = (data, status = 200) => ({ ok: status < 400, status, json: async () => data })
const failJson = (status, code) => ({ ok: false, status, json: async () => ({ error: { code } }) })

async function open(path, locale = 'en', component = Report) {
  const stub = { template: '<div />' }
  const r = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: stub },
      { path: '/recipes', component: stub },
      { path: '/recipes/report', component: Report },
      { path: '/recipes/rules', component: stub },
      { path: '/recipes/transparency', component: Transparency },
      { path: '/recipes/rules-doc', component: TrackerLegal, props: { doc: 'community-rules' } },
      { path: '/tracker/:p', component: stub },
    ],
  })
  r.push(path)
  await r.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [makeI18n(locale), r] } })
  await flushPromises()
  return wrapper
}
const t = (w, name) => w.find(`[data-test=${name}]`)

async function fill(w, over = {}) {
  const v = { post: ID, category: 'spam_or_ads', explanation: 'Ad for a shop.', name: 'Ada', email: 'ada@example.org', good: true, ...over }
  if (v.post !== null) await t(w, 'post').setValue(v.post)
  if (v.category !== null) await t(w, 'category').setValue(v.category)
  if (v.explanation !== null) await t(w, 'explanation').setValue(v.explanation)
  if (v.name !== null) await t(w, 'name').setValue(v.name)
  if (v.email !== null) await t(w, 'email').setValue(v.email)
  if (v.legal) await t(w, 'legal').setValue(v.legal)
  if (v.good !== null) await t(w, 'good-faith').setValue(v.good)
}
async function send(w) {
  await t(w, 'form').trigger('submit')
  await flushPromises()
}

afterEach(() => vi.unstubAllGlobals())

describe('report form', () => {
  it('prefills the post id from ?post=', async () => {
    stubFetch(() => okJson({}))
    const w = await open(`/recipes/report?post=${ID}`)
    expect(t(w, 'post').element.value).toBe(ID)
  })

  it('ignores a ?post= value that is not a post id', async () => {
    stubFetch(() => okJson({}))
    const w = await open('/recipes/report?post=../../etc')
    expect(t(w, 'post').element.value).toBe('')
  })

  it('takes the id out of a pasted post link', async () => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open('/recipes/report')
    await fill(w, { post: `https://plate-pal.de/recipes/p/${ID}` })
    await send(w)
    expect(sent[0].body.target_id).toBe(ID)
  })

  it('needs category, explanation, name, e-mail and the good-faith box before it can be sent', async () => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open(`/recipes/report?post=${ID}`)
    await send(w)
    expect(sent).toEqual([])
    for (const field of ['category', 'explanation', 'name', 'email', 'good-faith']) {
      expect(t(w, `error-${field}`).exists(), field).toBe(true)
    }
    await fill(w, { email: 'not-an-email' })
    await send(w)
    expect(sent).toEqual([])
    expect(t(w, 'error-email').exists()).toBe(true)
    await fill(w, { post: 'short' })
    await send(w)
    expect(t(w, 'error-post').exists()).toBe(true)
    expect(sent).toEqual([])
  })

  it.each([
    [`https://plate-pal.de/go/track/${ID}`, ID], [`https://www.plate-pal.de/recipes/p/${ID}/`, ID],
    [`http://plate-pal.de/recipes/p/${ID}?x=1#y`, ID],
    [`https://evil.example/recipes/p/${ID}`, ''], [`https://plate-pal.de.evil.example/go/track/${ID}`, ''],
    [`https://evil.example/?u=https://plate-pal.de/recipes/p/${ID}`, ''], [`https://plate-pal.de/go/eat/${ID}`, ''],
    [`https://plate-pal.de/recipes/p/${ID}/x`, ''], [`https://u:p@plate-pal.de/recipes/p/${ID}`, ''],
  ])('link %s gives id %s', async (link, id) => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open('/recipes/report')
    await fill(w, { post: link })
    await send(w)
    if (id) expect(sent[0].body.target_id).toBe(id)
    else { expect(sent).toEqual([]); expect(t(w, 'error-post').exists()).toBe(true) }
  })

  it('uses the backend e-mail pattern', async () => {
    stubFetch(() => okJson({}))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w, { email: 'a@-b.de' })
    await send(w)
    expect(t(w, 'error-email').exists()).toBe(true)
    expect(sent).toEqual([])
  })

  it('tells the user to check the input on a server 400', async () => {
    stubFetch(() => failJson(400, 'platepal_bad_report'))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(t(w, 'bad-input').exists()).toBe(true)
    expect(t(w, 'send-error').exists()).toBe(false)
  })

  it('refuses text over the backend limits', async () => {
    stubFetch(() => okJson({}))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w, { explanation: 'x'.repeat(2001) })
    await send(w)
    expect(t(w, 'error-explanation').exists()).toBe(true)
    expect(sent).toEqual([])
  })

  it('"illegal content" shows the legal-reason field and requires it', async () => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open(`/recipes/report?post=${ID}`)
    expect(t(w, 'legal').exists()).toBe(false)
    await fill(w, { category: 'illegal_content' })
    expect(t(w, 'legal').exists()).toBe(true)
    await send(w)
    expect(sent).toEqual([])
    expect(t(w, 'error-legal').exists()).toBe(true)
    await t(w, 'legal').setValue('Section 130 StGB')
    await send(w)
    expect(sent[0].body).toMatchObject({ category: 'illegal_content', legal_reason: 'Section 130 StGB' })
  })

  it('the child-abuse checkbox makes name and e-mail optional and sends csam: true', async () => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open(`/recipes/report?post=${ID}`)
    await t(w, 'csam').setValue(true)
    await t(w, 'explanation').setValue('Photo shows abuse.')
    await t(w, 'good-faith').setValue(true)
    await send(w)
    expect(sent).toHaveLength(1)
    expect(sent[0].body).toEqual({
      target_type: 'post', target_id: ID, category: 'illegal_content', explanation: 'Photo shows abuse.',
      good_faith: true, lang: 'en', csam: true,
    })
  })

  it('sends the documented body with the site language', async () => {
    stubFetch(() => okJson({ id: 7, received_at: '2026-12-22T10:00:00Z' }))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(sent).toHaveLength(1)
    expect(sent[0].url).toBe('https://tracker.plate-pal.de/v1/reports')
    expect(sent[0].init.method).toBe('POST')
    expect(sent[0].init.credentials).toBe('omit')
    expect(sent[0].body).toEqual({
      target_type: 'post', target_id: ID, category: 'spam_or_ads', explanation: 'Ad for a shop.',
      name: 'Ada', email: 'ada@example.org', good_faith: true, lang: 'en',
    })
  })

  it.each([['de', 'de'], ['cs', 'en'], ['jp', 'en']])('%s site sends lang %s', async (site, lang) => {
    stubFetch(() => okJson({ id: 1, received_at: 'x' }))
    const w = await open(`/recipes/report?post=${ID}`, site)
    await fill(w)
    await send(w)
    expect(sent[0].body.lang).toBe(lang)
  })

  it('shows the confirmation of receipt and clears the form', async () => {
    stubFetch(() => okJson({ id: 7, received_at: 'x' }))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(t(w, 'received').exists()).toBe(true)
    expect(t(w, 'received').text()).toContain('#7')
    expect(t(w, 'received').text()).toMatch(/e-mail/i)
    expect(t(w, 'form').exists()).toBe(false)
  })

  it('shows the rate-limit message on 429 and keeps the form', async () => {
    stubFetch(() => failJson(429, 'platepal_report_rate_limit'))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(t(w, 'rate-limit').exists()).toBe(true)
    expect(t(w, 'form').exists()).toBe(true)
    expect(t(w, 'category').element.value).toBe('spam_or_ads')
  })

  it('names a post that is not public (404) and a general failure', async () => {
    stubFetch(() => failJson(404, 'platepal_target_not_found'))
    let w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(t(w, 'not-found').exists()).toBe(true)
    stubFetch(() => { throw new TypeError('offline') })
    w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await send(w)
    expect(t(w, 'send-error').exists()).toBe(true)
    expect(t(w, 'send-error').text()).toContain('info@plate-pal.de')
  })

  it('does not send twice while a request is running', async () => {
    let release
    stubFetch(() => new Promise((resolve) => { release = () => resolve(okJson({ id: 1, received_at: 'x' })) }))
    const w = await open(`/recipes/report?post=${ID}`)
    await fill(w)
    await t(w, 'form').trigger('submit')
    await t(w, 'form').trigger('submit')
    expect(sent).toHaveLength(1)
    release()
    await flushPromises()
  })

  it('renders user text as text, never as markup', async () => {
    stubFetch(() => okJson({}))
    const w = await open(`/recipes/report?post=${ID}`)
    await t(w, 'explanation').setValue('<img src=x onerror=alert(1)>')
    expect(w.find('img[src=x]').exists()).toBe(false)
  })
})

const STATS = {
  period: '2026-12', published: 4, decisions: { not_food: 2, spam_or_ads: 1 }, own_initiative: 1,
  notices: { spam_or_ads: 3, illegal_content: 1 }, median_notice_hours: 6.5,
  complaints: { open: 1, upheld: 2, reversed: 0 },
  automated: { screened: 9, held_then_approved: 1, clear_then_rejected: 0 }, recipients_monthly_avg: 120,
}
const ZERO = {
  period: '2026-12', published: 0, decisions: {}, own_initiative: 0, notices: {}, median_notice_hours: null,
  complaints: { open: 0, upheld: 0, reversed: 0 },
  automated: { screened: 0, held_then_approved: 0, clear_then_rejected: 0 }, recipients_monthly_avg: 0,
}

describe('privacy notice', () => {
  it.each(['en', 'de', 'cs', 'jp'])('the report form tells %s readers where the e-mail goes and links the Tracker privacy policy', async (locale) => {
    stubFetch(() => okJson({}))
    const w = await open('/recipes/report', locale)
    const note = t(w, 'privacy-note')
    expect(note.exists()).toBe(true)
    expect(note.find('a').attributes('href')).toBe('/tracker/privacy')
    expect(note.text().length).toBeGreaterThan(40)
    // right under the e-mail field
    const html = w.html()
    expect(html.indexOf('data-test="privacy-note"')).toBeGreaterThan(html.indexOf('data-test="email"'))
    expect(html.indexOf('data-test="privacy-note"')).toBeLessThan(html.indexOf('data-test="good-faith"'))
  })

  it.each([['en', en], ['de', de], ['cs', cs], ['jp', jp]])('the website privacy text covers the recipes pages and the report form (%s)', async (name, loc) => {
    const section = loc.privacy.website.showcase
    expect(section.title.length).toBeGreaterThan(3)
    expect(section.content).toContain('tracker.plate-pal.de')
    expect(section.content).toContain('/tracker/privacy')
    const w = mount(PrivacyPolicy, { global: { plugins: [makeI18n(name), router] } })
    expect(w.text()).toContain(section.content)
  })
})

describe('transparency page', () => {
  it('renders every count of the API answer', async () => {
    stubFetch(() => okJson(STATS))
    const w = await open('/recipes/transparency')
    expect(sent[0].url).toBe('https://tracker.plate-pal.de/v1/showcase/transparency')
    const text = w.text()
    expect(text).toContain('2026-12')
    expect(t(w, 'published').text()).toContain('4')
    expect(t(w, 'decision-not_food').text()).toContain('2')
    expect(t(w, 'decision-spam_or_ads').text()).toContain('1')
    expect(t(w, 'notice-spam_or_ads').text()).toContain('3')
    expect(t(w, 'notice-illegal_content').text()).toContain('1')
    expect(t(w, 'own-initiative').text()).toContain('1')
    expect(t(w, 'median').text()).toContain('6.5')
    expect(t(w, 'complaint-upheld').text()).toContain('2')
    expect(t(w, 'complaint-open').text()).toContain('1')
    expect(t(w, 'automated-screened').text()).toContain('9')
    expect(t(w, 'automated-held').text()).toContain('1')
    expect(t(w, 'recipients').text()).toContain('120')
    expect(t(w, 'empty').exists()).toBe(false)
  })

  it('has a zero state and no invented median', async () => {
    stubFetch(() => okJson(ZERO))
    const w = await open('/recipes/transparency')
    expect(t(w, 'empty').exists()).toBe(true)
    expect(t(w, 'published').text()).toContain('0')
    expect(t(w, 'median').text()).not.toMatch(/NaN|null/)
  })

  it('shows a retry state when the API fails', async () => {
    stubFetch(() => failJson(500, 'platepal_internal'))
    const w = await open('/recipes/transparency')
    expect(t(w, 'retry-state').exists()).toBe(true)
  })

  it('the showcase-off 503 is the open-soon page while the preview is on', async () => {
    stubFetch(() => failJson(503, 'platepal_showcase_off'))
    const w = await open('/recipes/transparency')
    expect(t(w, 'soon').exists()).toBe(true)
  })
})

describe('rules route', () => {
  it('is wired to TrackerLegal with doc community-rules and not noindex', () => {
    const route = router.resolve('/recipes/rules')
    expect(route.name).toBe('RecipeRules')
    expect(route.matched[0].props.default).toEqual({ doc: 'community-rules' })
    expect(route.meta.robots).toBeUndefined()
    expect(router.resolve('/recipes/report').name).toBe('RecipeReport')
    expect(router.resolve('/recipes/transparency').name).toBe('RecipeTransparency')
  })

  it('renders the community rules document in German and English', async () => {
    const wEn = await open('/recipes/rules-doc', 'en')
    expect(wEn.find('h1').text()).toContain('Community rules')
    expect(wEn.text()).toContain('Version 2026-12-22')
    // The legal language is a shared ref that follows the site language once; the toggle switches it.
    await wEn.find('button[lang=de]').trigger('click')
    expect(wEn.find('h1').text()).toContain('Community-Regeln')
    expect(wEn.text()).toContain('Version 2026-12-22')
    await wEn.find('button[lang=en]').trigger('click')
  })

  it('shows a visible note for cs and jp that the text is English', async () => {
    for (const [code, loc] of [['cs', cs], ['jp', jp]]) {
      const w = await open('/recipes/rules-doc', code)
      expect(t(w, 'rules-fallback').text(), code).toBe(loc.showcase.rules.fallbackNote)
    }
    const en = await open('/recipes/rules-doc', 'en')
    expect(t(en, 'rules-fallback').exists()).toBe(false)
  })

  it('keeps the draft marker and the TODO placeholder, and shows no raw markup', async () => {
    const w = await open('/recipes/rules-doc', 'en')
    expect(w.text()).toContain('[[TODO')
    expect(w.html()).not.toContain('<script')
  })
})

describe('report and transparency strings', () => {
  const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))
  it.each([['de', de], ['cs', cs], ['jp', jp]])('%s has every report, transparency and rules key of en', (_n, loc) => {
    for (const part of ['report', 'transparency', 'rules']) {
      expect(en.showcase[part], part).toBeTruthy()
      expect(keys(loc.showcase[part] || {}).sort(), part).toEqual(keys(en.showcase[part]).sort())
    }
  })
  it('names every reason code the backend accepts', () => {
    const codes = ['prank_or_nonsense', 'not_food', 'spam_or_ads', 'people_in_photo', 'not_own_photo', 'misleading_nutrition',
      'dangerous_advice', 'hate_or_harassment', 'sexual_content', 'illegal_content', 'personal_data', 'duplicate', 'other']
    for (const loc of [en, de, cs, jp]) expect(Object.keys(loc.showcase.report.reasons).sort()).toEqual([...codes].sort())
  })
})
