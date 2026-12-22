// vue-i18n picks the plural form with one rule per locale. en and de use the default
// (0 | 1 | other). Czech has 1 / 2-4 / 5+ (and 0 takes the last form); Japanese has one form.
export const pluralRules = {
  cs: (choice) => (choice === 1 ? 0 : choice >= 2 && choice <= 4 ? 1 : 2),
  jp: () => 0,
}
