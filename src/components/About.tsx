import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SectionHeader from './SectionHeader';
import { useGithubStats } from '../hooks/useGithubStats';

export default function About() {
  const { t } = useTranslation();
  const { locFormatted, totalRepos } = useGithubStats();

  const stats = [
    {
      icon: Briefcase,
      value: '1+',
      label: t('about.stats.experience'),
      detail: t('about.stats.experienceDetail'),
    },
    {
      icon: Code2,
      value: `${totalRepos || 24}+`,
      label: t('about.stats.projects'),
      detail: t('about.stats.projectsDetail'),
    },
    {
      icon: Award,
      value: '3.22',
      label: t('about.stats.gpa'),
      detail: t('about.stats.gpaDetail'),
    },
    {
      icon: Zap,
      value: locFormatted,
      label: t('about.stats.loc'),
      detail: t('about.stats.locDetail'),
    },
  ];

  const archPillars = [
    {
      title: t('about.pillars.microservicesTitle'),
      icon: Building2,
      desc: t('about.pillars.microservicesDesc'),
      tag: t('about.pillars.microservicesTag'),
    },
    {
      title: t('about.pillars.springTitle'),
      icon: Server,
      desc: t('about.pillars.springDesc'),
      tag: t('about.pillars.springTag'),
    },
    {
      title: t('about.pillars.frontendTitle'),
      icon: Code2,
      desc: t('about.pillars.frontendDesc'),
      tag: t('about.pillars.frontendTag'),
    },
    {
      title: t('about.pillars.aiTitle'),
      icon: Sparkles,
      desc: t('about.pillars.aiDesc'),
      tag: t('about.pillars.aiTag'),
    },
  ];

  return (
    <section
      id="about"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('about.badge')}
          title={t('about.title')}
          titleAccent={t('about.titleAccent')}
          description={t('about.description')}
        />

        {/* Cupertino Hairline Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Narrative & Engineering Philosophy (7 cols) */}
          <div className="surface-card flex flex-col justify-between space-y-6 p-7 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                <ShieldCheck className="h-4 w-4" />
                <span>{t('about.mindsetBadge')}</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[1.75rem] sm:leading-tight">
                {t('about.mindsetTitle')}
              </h3>
            </div>

            <div className="space-y-4 text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <blockquote className="border-l-2 border-[var(--accent)] pl-4 py-1 text-sm font-medium italic leading-relaxed text-[var(--ink-primary)]">
                &ldquo;{t('about.quote')}&rdquo;
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-5">
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                {t('about.expertise')}
              </span>
              {['Spring Boot 3', 'React 19', 'Microservices', 'Kafka', 'Docker', 'Gemini AI'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Impact Metrics (5 cols) */}
          <div className="surface-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                <Layers className="h-4 w-4" />
                <span>{t('about.deliverablesBadge')}</span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                {t('about.deliverablesTitle')}
              </h3>
            </div>

            <div className="my-6 grid grid-cols-2 gap-3.5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-mono-tech text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <CheckCircle2 className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--ink-primary)]">
                  {t('about.onboardingTitle')}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {t('about.onboardingSubtitle')}
                </p>
              </div>
            </div>
          </div>

          {/* Core Architectural Pillars (12 cols) */}
          <div className="surface-card p-7 sm:p-9 lg:col-span-12">
            <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {t('about.pillarsBadge')}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {t('about.pillarsTitle')}
                </h3>
              </div>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                {t('about.pillarsSub')}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {archPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <pillar.icon className="h-4 w-4" />
                      </div>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink-secondary)]">
                        {pillar.tag}
                      </span>
                    </div>
                    <h4 className="mt-4 text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Career Goal (12 cols) */}
          <div className="surface-card p-6 sm:p-8 lg:col-span-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                    {t('about.educationTitle')}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                    {t('about.educationDegree')}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {t('about.educationSchool')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[var(--border-hairline)] pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                    {t('about.careerTitle')}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                    {t('about.careerRole')}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {t('about.careerDesc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
