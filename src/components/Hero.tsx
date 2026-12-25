import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Github, Linkedin } from './icons/CustomSocials';
import avatar from '@/assets/avt.jpg';
import { CV_URL, EMAIL } from '@/utils/data';
import SeasonalBanner from '@/seasonal/SeasonalBanner';
import SeasonalDecorLayer from '@/seasonal/SeasonalDecorLayer';
import SeasonalProfileCardBackdrop from '@/seasonal/SeasonalProfileCardBackdrop';
import { useSeasonalTheme } from '@/seasonal/useSeasonalTheme';
import { SeasonalEmblemIcon } from '@/seasonal/motifs';

const SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/DuongGB', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/d%C6%B0%C6%A1ng-nguy%E1%BB%85n-7528a736a/',
    label: 'LinkedIn',
  },
  { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
];

export default function Hero() {
  const { t } = useTranslation();
  const { activeEvent } = useSeasonalTheme();
  const prefersReducedMotion = useReducedMotion();

  const enterProps = prefersReducedMotion
    ? {}
    : {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.34, ease: [0.23, 1, 0.32, 1] as const },
    };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-transparent pt-24 pb-20 sm:pt-28 sm:pb-24 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:pt-28 lg:pb-20"
    >
      {/* Hero-scoped bespoke cultural SVG corner artwork */}
      <SeasonalDecorLayer />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* In-flow frosted seasonal greeting ribbon (renders only during active holiday) */}
        <SeasonalBanner />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left Column: Editorial Narrative */}
          <motion.div {...enterProps} className="flex flex-col items-start text-left">
            {/* Calm Availability Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-[0_1px_2px_rgba(20,20,22,0.03)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{t('hero.status')}</span>
            </div>

            {/* Name & Role */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              Duong Nguyen
            </h1>

            <p className="mt-3 text-[15px] font-medium text-[var(--ink-secondary)] sm:text-[15.5px]">
              {t('hero.roleFullstack')}
              <span className="mx-2 text-[var(--border-strong)]">·</span>
              <span className="font-semibold text-[var(--accent)]">{t('hero.roleSpringBoot')}</span>
              <span className="mx-2 text-[var(--border-strong)]">·</span>
              {t('hero.roleAI')}
            </p>

            {/* Value Proposition */}
            <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-[var(--ink-secondary)] sm:text-[17px]">
              {t('hero.subtitle')}
            </p>

            {/* Action Cluster */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.97]"
              >
                <span>{t('hero.cta')}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97]"
              >
                <Download className="h-4 w-4" />
                <span>{t('hero.download')}</span>
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition hover:text-[var(--accent)] active:scale-[0.97]"
              >
                <span>{t('hero.email')}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Social Links (44px tap targets) */}
            <div className="mt-8 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clean Minimalist Avatar & Basic Profile Card */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.36, delay: 0.06, ease: [0.23, 1, 0.32, 1] as const },
              })}
            className="mx-auto w-full max-w-[460px] lg:max-w-none"
          >
            <div className="surface-card relative overflow-hidden p-6 sm:p-8">
              {/* Minimalist Corner-Framed Seasonal Artwork (center kept 100% clear for text) */}
              {activeEvent && <SeasonalProfileCardBackdrop eventId={activeEvent.id} />}

              {/* Subtle seasonal top hairline accent when a holiday is active */}
              {activeEvent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-85"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 5%, var(--accent) 35%, var(--season-secondary) 65%, transparent 95%)',
                  }}
                />
              )}

              {/* Avatar + Basic Personal Information */}
              <div className="relative z-10 flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
                <div className="relative shrink-0">
                  <div className="h-28 w-28 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] shadow-sm sm:h-32 sm:w-32">
                    <img
                      src={avatar}
                      alt="Duong Nguyen"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on)] shadow-md ring-[3px] ring-[var(--bg-surface)]"
                  >
                    {activeEvent ? (
                      <SeasonalEmblemIcon
                        eventId={activeEvent.id}
                        className="h-4 w-4"
                        monochrome
                      />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="min-w-0 space-y-2">
                  <p className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--accent)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{t('hero.console.location')}</span>
                  </p>

                  <h2 className="text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[1.625rem]">
                    Duong Nguyen
                  </h2>

                  <p className="font-mono-tech text-xs text-[var(--ink-secondary)] sm:text-[13px]">
                    {t('hero.console.education')}
                  </p>

                  <p className="inline-flex items-center gap-1.5 pt-0.5 text-xs font-semibold text-[var(--accent)] sm:text-[13px]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{t('hero.console.mindset')}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
