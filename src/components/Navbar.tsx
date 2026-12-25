import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { CV_URL, NAV_LINKS } from '@/utils/data';
import { cn } from '@/utils';
import SeasonalSwitcher from '@/seasonal/SeasonalSwitcher';
import { useSeasonalTheme } from '@/seasonal/useSeasonalTheme';
import { SeasonalEmblemIcon, SeasonalNavbarAccent } from '@/seasonal/motifs';
import LanguageSwitcher from './LanguageSwitcher';

const SECTION_IDS = NAV_LINKS.map((link) => link.target);

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();
  const { activeEvent } = useSeasonalTheme();
  const activeSection = useScrollSpy(SECTION_IDS, 96);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center sm:px-4 sm:pt-4">
      <nav
        aria-label="Main Navigation"
        className={cn(
          'pointer-events-auto surface-glass relative w-full max-w-6xl transition-all duration-200',
          'rounded-none border-x-0 border-t-0 px-4 py-2 sm:rounded-full sm:border sm:px-4 sm:py-2',
          isScrolled
            ? 'shadow-[0_10px_30px_-14px_rgba(20,20,22,0.14)] dark:shadow-[0_16px_36px_-16px_rgba(0,0,0,0.65)]'
            : 'shadow-[0_2px_12px_-6px_rgba(20,20,22,0.06)] dark:shadow-none',
        )}
      >
        {/* Festive hairline garland & subtle seasonal wash inside frosted Navbar */}
        {activeEvent && <SeasonalNavbarAccent eventId={activeEvent.id} />}

        <div className="relative z-10 flex items-center justify-between gap-2">
          {/* Brand Monogram + Wordmark */}
          <a
            href="#home"
            className="flex min-h-[44px] items-center gap-2.5 rounded-full pr-1 transition-transform active:scale-95 sm:min-h-0"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ink-primary)] text-[11px] font-mono-tech font-bold tracking-tight text-[var(--bg-canvas)]">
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
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <a
                  key={link.target}
                  href={`#${link.target}`}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                    isActive
                      ? 'text-[var(--ink-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  {t(`nav.${link.target}`)}
                </a>
              );
            })}
          </div>

          {/* Desktop Utility Controls */}
          <div className="hidden items-center gap-2 lg:flex">
            <SeasonalSwitcher />
            <LanguageSwitcher size="compact" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t('nav.toggleTheme')}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 text-xs font-semibold text-[var(--bg-canvas)] transition hover:opacity-90 active:scale-[0.97]"
            >
              <span>{t('nav.downloadCv')}</span>
            </a>
          </div>

          {/* Mobile & Tablet Compact Top Bar (strictly Brand + 44px Seasonal + 44px Menu for 320px safety) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <SeasonalSwitcher compact />

            <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] active:scale-95"
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[120] bg-black/35 backdrop-blur-[2px]" />
                <Dialog.Content
                  className="fixed inset-x-0 bottom-0 z-[130] flex max-h-[86dvh] flex-col overflow-hidden rounded-t-[24px] border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl focus:outline-none"
                  style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
                >
                  {/* Grab handle */}
                  <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
                    <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
                  </div>

                  {/* Sheet Header */}
                  <div
                    className="relative flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5"
                    style={activeEvent ? { background: 'var(--season-banner-bg)' } : undefined}
                  >
                    <div className="flex items-center gap-2">
                      <Dialog.Title className="text-sm font-bold tracking-tight text-[var(--ink-primary)]">
                        Duong<span className="text-[var(--accent)]">.dev</span>
                      </Dialog.Title>
                      {activeEvent && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--season-banner-border)] bg-[var(--bg-surface)]/80 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent)]">
                          <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3 w-3" />
                          <span>{t(`seasonal.events.${activeEvent.id}.shortLabel`)}</span>
                        </span>
                      )}
                    </div>
                    <Dialog.Description className="sr-only">
                      Main navigation, language, and appearance controls
                    </Dialog.Description>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label={t('nav.closeMenu')}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)] active:scale-95"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <div className="overflow-y-auto px-5 py-4 space-y-5">
                    {/* Appearance & Language 44px Controls */}
                    <div className="space-y-2.5">
                      <LanguageSwitcher size="full" />

                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="flex h-11 w-full items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 text-xs font-semibold text-[var(--ink-primary)] transition active:scale-[0.99]"
                      >
                        <span>{t('nav.toggleTheme')}</span>
                        <span className="flex items-center gap-1.5 text-[var(--accent)]">
                          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                          <span>{isDark ? 'Dark' : 'Light'}</span>
                        </span>
                      </button>
                    </div>

                    {/* Nav Links (>= 44px touch targets) */}
                    <div className="space-y-1">
                      {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.target;
                        return (
                          <a
                            key={link.target}
                            href={`#${link.target}`}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-semibold transition active:scale-[0.99]',
                              isActive
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]',
                            )}
                          >
                            <span>{t(`nav.${link.target}`)}</span>
                            {isActive && (
                              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                            )}
                          </a>
                        );
                      })}
                    </div>

                    {/* Full-width Primary Download CV Action */}
                    <a
                      href={CV_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t('nav.downloadCv')}</span>
                    </a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </nav>
    </header>
  );
}
