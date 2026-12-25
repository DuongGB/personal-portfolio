import { useMemo } from 'react';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SectionHeader from './SectionHeader';
import { getExperiences } from '@/utils/data';

export default function Experience() {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('vi')
    ? 'vi'
    : 'en';
  const experiences = useMemo(() => getExperiences(currentLang), [currentLang]);

  return (
    <section
      id="experience"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Header (4 cols) */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeader
              badge={t('experience.badge')}
              title={t('experience.title')}
              titleAccent={t('experience.titleAccent')}
              description={t('experience.description')}
            />

            <div className="mt-8 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('experience.impactBadge')}</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {t('experience.impactDesc')}
              </p>
            </div>
          </div>

          {/* Hairline Vertical Timeline (8 cols) */}
          <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-[var(--border-strong)] lg:col-span-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="group relative flex items-start gap-5 sm:gap-6">
                {/* Timeline Marker */}
                <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] ring-4 ring-[var(--bg-surface)]">
                  <Briefcase className="h-4 w-4" />
                </div>

                {/* Hairline Card */}
                <article className="flex-1 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">
                        {exp.company}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--ink-secondary)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                      <span>{exp.duration}</span>
                    </span>
                  </div>

                  {/* Contributions */}
                  <div className="mt-4 space-y-2.5">
                    <p className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {t('experience.keyContributions')}
                    </p>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
