import { useTranslation } from 'react-i18next';

interface LanguageSwitcherProps {
  size?: 'compact' | 'full';
}

export default function LanguageSwitcher({ size = 'compact' }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('vi')
    ? 'vi'
    : 'en';

  const setLanguage = (lang: 'en' | 'vi') => {
    if (currentLang !== lang) {
      void i18n.changeLanguage(lang);
      localStorage.setItem('language', lang);
    }
  };

  if (size === 'full') {
    return (
      <div
        role="group"
        aria-label="Language selection"
        className="grid h-11 w-full grid-cols-2 items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 text-xs font-semibold"
      >
        <button
          type="button"
          onClick={() => setLanguage('en')}
          aria-pressed={currentLang === 'en'}
          className={`flex h-9 items-center justify-center rounded-lg transition-all ${
            currentLang === 'en'
              ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs ring-1 ring-[var(--border-hairline)]'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          }`}
        >
          English (EN)
        </button>
        <button
          type="button"
          onClick={() => setLanguage('vi')}
          aria-pressed={currentLang === 'vi'}
          className={`flex h-9 items-center justify-center rounded-lg transition-all ${
            currentLang === 'vi'
              ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs ring-1 ring-[var(--border-hairline)]'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          }`}
        >
          Tiếng Việt (VI)
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex h-9 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5 text-xs font-semibold"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={currentLang === 'en'}
        className={`flex h-8 items-center justify-center rounded-full px-2.5 transition-all ${
          currentLang === 'en'
            ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('vi')}
        aria-pressed={currentLang === 'vi'}
        className={`flex h-8 items-center justify-center rounded-full px-2.5 transition-all ${
          currentLang === 'vi'
            ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
        }`}
      >
        VI
      </button>
    </div>
  );
}
