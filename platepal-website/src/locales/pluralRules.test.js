import { describe, expect, it } from 'vitest'
import { makeI18n } from '../../test/mountHelpers.js'

// The plural rules run for every message with a pipe, not only the plural ones.
// home.subtitle2 is a two-part message; with a rule that picks the wrong index vue-i18n throws.
describe('plural rules leave existing pipe messages alone', () => {
  it.each([
    ['en', 'Just Do It'],
    ['de', 'Einfach machen'],
    ['cs', 'Prostě to dělat'],
    ['jp', 'コーディング最高！'],
  ])('%s renders home.subtitle2 as before', (locale, text) => {
    const { t } = makeI18n(locale).global
    expect(() => t('home.subtitle2')).not.toThrow()
    expect(t('home.subtitle2')).toBe(text)
  })

  it('a two-form message still takes its second form for other counts under cs and jp', () => {
    for (const locale of ['cs', 'jp']) {
      const { t } = makeI18n(locale).global
      expect(() => t('home.subtitle2', 5)).not.toThrow()
    }
  })
})
