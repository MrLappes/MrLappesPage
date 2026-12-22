import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import { pluralRules } from '../src/locales/pluralRules.js'
import en from '../src/locales/en.js'
import de from '../src/locales/de.js'
import cs from '../src/locales/cs.js'
import jp from '../src/locales/jp.js'

export function makeI18n(locale = 'en') {
  return createI18n({ legacy: false, locale, fallbackLocale: 'en', pluralRules, messages: { en, de, cs, jp } })
}

// A router with stub pages, for components that read the route or link to it.
export function makeRouter(extra = []) {
  const stub = { template: '<div />' }
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/recipes', component: stub },
      { path: '/go/test/:app', component: stub },
      ...extra,
    ],
  })
}
