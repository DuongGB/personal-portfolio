import { ArrowUp, Mail } from 'lucide-react';
import { Link } from 'react-scroll';
import { useTranslation } from 'react-i18next';
import { EMAIL, NAV_LINKS } from '@/utils/data';
import { Github as CustomGithub, Linkedin as CustomLinkedin } from './icons/CustomSocials';
import { useSeasonalTheme } from '@/seasonal/useSeasonalTheme';
import { SeasonalEmblemIcon } from '@/seasonal/motifs';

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
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-14 text-[var(--ink-primary)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center justify-between gap-8 border-b border-[var(--border-hairline)] pb-10 md:grid-cols-12">
          {/* Brand Info */}
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ink-primary)] font-mono-tech text-[11px] font-bold text-[var(--bg-canvas)]">
                DN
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

          {/* Quick Nav Links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.target}
                to={link.target}
                smooth
                duration={450}
                className="cursor-pointer py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {t(`nav.${link.target}`)}
              </Link>
            ))}
          </div>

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

          <Link to="home" smooth duration={500}>
            <button
              type="button"
              aria-label={t('footer.backToTop')}
              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
            >
              <span>{t('footer.backToTop')}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
}
