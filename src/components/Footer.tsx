import { ArrowUp, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EMAIL, NAV_LINKS } from '@/utils/data';
import { Github as CustomGithub, Linkedin as CustomLinkedin } from './icons/CustomSocials';
import { useSeasonalTheme } from '@/seasonal/useSeasonalTheme';
import { SeasonalEmblemIcon } from '@/seasonal/motifs';
import { SEASONAL_THEME_ASSETS } from '@/seasonal/themeAssets';

const SOCIALS = [
  { icon: CustomGithub, href: 'https://github.com/DuongGB', label: 'GitHub' },
  {
    icon: CustomLinkedin,
    href: 'https://www.linkedin.com/in/d%C6%B0%C6%A1ng-nguy%E1%BB%85n-7528a736a/',
    label: 'LinkedIn',
  },
  { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
];

export default function Footer() {
  const { t } = useTranslation();
  const { activeEvent } = useSeasonalTheme();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 py-14 text-[var(--ink-primary)] backdrop-blur-sm">
      {activeEvent && (
        <>
          {/* Matching top festive hairline thread */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
            style={{
              background:
                'linear-gradient(90deg, transparent 5%, var(--accent) 30%, var(--season-secondary) 50%, var(--accent) 70%, transparent 95%)',
            }}
          />
          {/* Subtle lazy-loaded cultural corner illustration in Footer */}
          <img
            src={SEASONAL_THEME_ASSETS[activeEvent.id].footerAccent.src}
            alt=""
            width={SEASONAL_THEME_ASSETS[activeEvent.id].footerAccent.width}
            height={SEASONAL_THEME_ASSETS[activeEvent.id].footerAccent.height}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className={`pointer-events-none absolute h-auto object-contain select-none ${SEASONAL_THEME_ASSETS[activeEvent.id].footerAccent.className}`}
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center justify-between gap-8 border-b border-[var(--border-hairline)] pb-10 md:grid-cols-12">
          {/* Brand Info */}
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ink-primary)] font-mono-tech text-[11px] font-bold text-[var(--bg-canvas)]">
                DN
                {activeEvent && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-white ring-2 ring-[var(--bg-surface)]"
                  >
                    <SeasonalEmblemIcon eventId={activeEvent.id} className="h-2.5 w-2.5" monochrome />
                  </span>
                )}
              </span>
              <span className="text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                Duong<span className="text-[var(--accent)]">.dev</span>
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--ink-secondary)]">
              {t('footer.roleDesc')}
            </p>
            {activeEvent && (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                <span className="text-[var(--accent)]">
                  <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3.5 w-3.5" />
                </span>
                <span>
                  {t('seasonal.activeFooterNote', {
                    event: t(`seasonal.events.${activeEvent.id}.name`),
                  })}
                </span>
              </div>
            )}
          </div>

          {/* Quick Nav Links (semantic anchor links for full keyboard & screen-reader access) */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className="inline-flex min-h-[44px] sm:min-h-0 items-center py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {t(`nav.${link.target}`)}
              </a>
            ))}
          </nav>

          {/* Socials (44px touch targets) */}
          <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-8 flex flex-col gap-4 font-mono-tech text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>{t('footer.copyright', { year: currentYear })}</div>

          <a
            href="#home"
            aria-label={t('footer.backToTop')}
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
