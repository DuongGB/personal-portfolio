import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import viTranslations from './locales/vi.json';

const resources = {
  en: { translation: enTranslations },
  vi: { translation: viTranslations },
};

function readStoredLanguage(): string {
  if (typeof window === 'undefined') return 'en';
  try {
    return window.localStorage.getItem('language') || 'en';
  } catch {
    return 'en';
  }
}

function writeStoredLanguage(lang: 'en' | 'vi'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('language', lang);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const initialLng = readStoredLanguage().startsWith('vi') ? 'vi' : 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language || initialLng;
  i18n.on('languageChanged', (lng) => {
    const normalized: 'en' | 'vi' = lng.startsWith('vi') ? 'vi' : 'en';
    document.documentElement.lang = normalized;
    writeStoredLanguage(normalized);
  });
}

export default i18n;
