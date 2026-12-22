// vue-i18n picks the plural form with one rule per locale. Every rule is called for every
// message that contains a pipe, so each one acts only on the message shape it was written
// for and hands everything else to vue-i18n's default (`orgRule`). en and de use the default.
// Czech: 1 / 2-4 / 5+ (0 takes the last form), only for three-form messages.
// Japanese: one form, only for one-form messages.
export const pluralRules = {
  cs: (choice, choicesLength, orgRule) =>
    choicesLength === 3 ? (choice === 1 ? 0 : choice >= 2 && choice <= 4 ? 1 : 2) : orgRule(choice, choicesLength),
  jp: (choice, choicesLength, orgRule) => (choicesLength === 1 ? 0 : orgRule(choice, choicesLength)),
}
