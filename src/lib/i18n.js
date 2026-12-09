// i18next setup (fr · en · ar). French is the source language and the fallback, so a key
// that is not yet translated never shows up raw on screen.
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources, namespaces } from '@/locales';

export const LANGS = [
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'AR', dir: 'rtl' },
];
export const STORAGE_KEY = 'stark.lang';
export const dirOf = (lng) => (lng === 'ar' ? 'rtl' : 'ltr');

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    ns: namespaces,
    defaultNS: 'common',
    fallbackNS: 'common',
    lng: 'fr',
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en', 'ar'],
    interpolation: { escapeValue: false },
    returnEmptyString: false,
    react: { useSuspense: false },
  });
}
export default i18n;
