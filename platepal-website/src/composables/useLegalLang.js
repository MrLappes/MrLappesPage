import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

// Language for the PlatePal Tracker legal texts. Only German and English
// exist; the German text is the legally authoritative one. The initial value
// follows the site language (other site languages fall back to English) and
// changes to the site language are mirrored, while the toggle on the legal
// pages can override it.
const legalLang = ref(null);

export function useLegalLang() {
  const { locale } = useI18n();
  const fromSite = (code) => (code === 'de' ? 'de' : 'en');
  if (legalLang.value === null) {
    legalLang.value = fromSite(locale.value);
  }
  watch(locale, (code) => {
    legalLang.value = fromSite(code);
  });
  const setLegalLang = (code) => {
    legalLang.value = code === 'de' ? 'de' : 'en';
  };
  return { legalLang, setLegalLang };
}

export const legalStrings = {
  de: {
    toggleLabel: 'Sprache der Rechtstexte',
    toc: 'Inhaltsverzeichnis',
    docs: 'Rechtstexte',
    table: 'Tabelle, horizontal scrollbar',
    tracker: 'PlatePal Tracker',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    ai: 'KI-Hinweis',
    deleteAccount: 'Konto löschen',
    impressum: 'Impressum',
    translationNote: 'Maßgeblich ist die deutsche Fassung.',
    form: {
      title: 'Konto per Webformular löschen',
      intro:
        'Geben Sie die E-Mail-Adresse Ihres PlatePal-Kontos ein. Wenn ein Konto existiert, senden wir einen Bestätigungslink, der 24 Stunden gültig ist.',
      email: 'E-Mail-Adresse',
      submit: 'Bestätigungslink anfordern',
      sending: 'Wird gesendet …',
      invalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      success:
        'Falls ein Konto zu dieser Adresse existiert, haben wir einen Bestätigungslink gesendet. Er ist 24 Stunden gültig und kann einmal verwendet werden.',
      error:
        'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie an mike.busam@plate-pal.de.'
    }
  },
  en: {
    toggleLabel: 'Language of the legal texts',
    toc: 'Table of contents',
    docs: 'Legal documents',
    table: 'Table, scrolls horizontally',
    tracker: 'PlatePal Tracker',
    privacy: 'Privacy',
    terms: 'Terms of use',
    ai: 'AI notice',
    deleteAccount: 'Delete account',
    impressum: 'Legal notice',
    translationNote: 'The German version is legally authoritative.',
    form: {
      title: 'Delete your account with the web form',
      intro:
        'Enter the e-mail address of your PlatePal account. If an account exists, we will send a confirmation link that is valid for 24 hours.',
      email: 'E-mail address',
      submit: 'Request confirmation link',
      sending: 'Sending …',
      invalid: 'Please enter a valid e-mail address.',
      success:
        "If an account exists for this address, we've sent a confirmation link. It is valid for 24 hours and can be used once.",
      error:
        'The request could not be sent. Please try again later or write to mike.busam@plate-pal.de.'
    }
  }
};
