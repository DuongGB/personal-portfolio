import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  Play,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Github } from './icons/CustomSocials';
import SectionHeader from './SectionHeader';
import ProjectTopologyPreview from './ProjectTopologyPreview';
import { CV_URL, getProjects } from '@/utils/data';
import type { Project } from '@/types';

function hasAIIntegration(project: Project) {
  return project.techStack.some((tech) => /openai|\bai\b|gemini|prophet|bedrock/i.test(tech));
}

export default function Projects() {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('vi')
    ? 'vi'
    : 'en';

  const projectsList = useMemo(() => getProjects(currentLang), [currentLang]);
  const [selection, setSelection] = useState<{ id: string; playDemo: boolean } | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const selectedProject = projectsList.find((p) => p.id === selection?.id) ?? null;

  const filterTabs = [
    { label: t('projects.all'), key: 'All' },
    { label: t('projects.filterBackend'), key: 'Backend' },
    { label: t('projects.filterAI'), key: 'AI' },
    { label: t('projects.filterRealtime'), key: 'Realtime' },
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsList;
    if (activeFilter === 'Backend') {
      return projectsList.filter((p) =>
        p.techStack.some(
          (tech) =>
            /spring|java|postgresql/i.test(tech),
        ),
      );
    }
    if (activeFilter === 'AI') {
      return projectsList.filter(hasAIIntegration);
    }
    if (activeFilter === 'Realtime') {
      return projectsList.filter((p) =>
        p.techStack.some(
          (tech) =>
            tech.toLowerCase().includes('websocket') ||
            tech.toLowerCase().includes('stomp') ||
            tech.toLowerCase().includes('kafka') ||
            tech.toLowerCase().includes('socket.io'),
        ),
      );
    }
    return projectsList;
  }, [activeFilter, projectsList]);

  return (
    <section
      id="projects"
      className="relative border-b border-[var(--border-hairline)] bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filters */}
        <SectionHeader
          badge={t('projects.badge')}
          title={t('projects.title')}
          titleAccent={t('projects.titleAccent')}
          description={t('projects.description')}
        />

        <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                aria-pressed={isActive}
                className={`min-h-[44px] sm:min-h-[34px] shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition active:scale-[0.97] ${
                  isActive
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Spacious 2-Column Projects Grid for Clear Topology & Key Features */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={() => setSelection({ id: project.id, playDemo: false })}
              onPlay={() => setSelection({ id: project.id, playDemo: true })}
            />
          ))}
        </div>

        {/* Clean Recruiter Action Strip */}
        <div className="surface-card mt-14 flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              {t('projects.ctaBadge')}
            </p>
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-2xl">
              {t('projects.ctaTitle')}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t('projects.ctaDescription')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.97]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t('projects.ctaCv')}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{t('projects.ctaEmail')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Radix Accessible Dialog (Desktop Centered Modal / Mobile iOS Bottom Sheet) */}
      <ProjectDetailSheet
        project={selectedProject}
        playDemo={selection?.playDemo ?? false}
        onClose={() => setSelection(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
  onPlay,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
  onPlay: () => void;
}) {
  const { t } = useTranslation();
  const hasAI = hasAIIntegration(project);

  const visibleFeatures = project.features.slice(0, 3);
  const remainingFeatures = Math.max(0, project.features.length - visibleFeatures.length);

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
      {project.demo ? (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`${t('projects.watchDemo')} — ${project.title}`}
          className="relative aspect-video w-full overflow-hidden bg-black focus-visible:outline-offset-[-4px]"
        >
          <img src={project.demo.poster} loading="lazy" alt="" className="size-full object-cover" />
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/90 to-transparent px-5 pt-12 pb-4 text-sm font-semibold text-white">
            <Play className="size-4 fill-current" />
            {t('projects.watchDemo')}
            <span className="ml-auto font-mono-tech text-xs">{project.demo.duration}</span>
          </span>
        </button>
      ) : (
        <ProjectTopologyPreview projectId={project.id} />
      )}

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        {/* Title & Concise Overview */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[var(--ink-secondary)]">
              {String(index + 1).padStart(2, '0')}
            </span>

            {hasAI && (
              <span className="led-outline-soft inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold text-[var(--accent)]">
                <Sparkles className="h-3 w-3" />
                {t('projects.aiAssisted')}
              </span>
            )}
          </div>

          <h3 className="mt-3">
            <button
              type="button"
              onClick={onSelect}
              className="text-left text-xl font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
            {project.description}
          </p>
        </div>

        {/* High-Visibility Key Features Panel */}
        <div className="led-outline-soft rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.11em] text-[var(--accent)]">
              <Workflow className="h-3.5 w-3.5" />
              <span>{t('projects.archHighlights')}</span>
            </div>
            {remainingFeatures > 0 && (
              <button
                type="button"
                onClick={onSelect}
                className="font-mono-tech text-[10.5px] font-semibold text-[var(--ink-muted)] transition hover:text-[var(--accent)]"
              >
                {t('projects.moreFeatures', { count: remainingFeatures })}
              </button>
            )}
          </div>

          <ul className="space-y-2.5">
            {visibleFeatures.map((feat, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-[13px] font-medium leading-relaxed text-[var(--ink-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Stack & Actions */}
        <div className="space-y-4 pt-1">
          {/* Stack Chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="led-outline-soft rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <button
                type="button"
                onClick={onSelect}
                className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--accent)] transition hover:opacity-85"
              >
                +{project.techStack.length - 5}
              </button>
            )}
          </div>

          {/* Card Footer */}
          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={onSelect}
              className="led-outline-soft inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-on)] active:scale-[0.97]"
            >
              <span>{t('projects.deepDive')}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('projects.sourceCode')}
                  className="led-outline-soft flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('projects.liveDemo')}
                  className="led-outline-soft flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectDetailSheet({
  project,
  playDemo,
  onClose,
}: {
  project: Project | null;
  playDemo: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();

  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[140] bg-black/45 backdrop-blur-[3px]" />
        {project && (
          <Dialog.Content
            className="led-outline fixed inset-x-0 bottom-0 z-[150] flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[24px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl focus:outline-none sm:inset-auto sm:left-1/2 sm:top-1/2 sm:max-h-[86vh] sm:max-w-3xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[20px]"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Mobile drag bar */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
              <div>
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {t('projects.briefBadge')}
                </p>
                <Dialog.Title className="mt-1 text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-2xl">
                  {project.title}
                </Dialog.Title>
                <Dialog.Description className="sr-only">
                  {project.description}
                </Dialog.Description>
              </div>

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label={t('projects.closeDialog')}
                  className="flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)] active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>

            {!project.demo && <ProjectTopologyPreview projectId={project.id} />}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {project.demo && (
                <video
                  className="aspect-video w-full rounded-xl bg-black"
                  aria-label={`${t('projects.watchDemo')} — ${project.title}`}
                  src={project.demo.src}
                  poster={project.demo.poster}
                  controls
                  playsInline
                  autoPlay={playDemo}
                  preload="none"
                />
              )}
              <div>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  {t('projects.overviewHeading')}
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  {t('projects.capabilitiesHeading')}
                </h4>
                <div className="mt-3 space-y-2">
                  {project.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-3.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13.5px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] font-mono-tech text-[10px] font-bold text-[var(--accent)]">
                        {i + 1}
                      </span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  {t('projects.techDeployedHeading')}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs font-medium text-[var(--ink-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.97]"
                  >
                    <Github className="h-4 w-4" />
                    <span>{t('projects.sourceCode')}</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] active:scale-[0.97]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{t('projects.liveInstance')}</span>
                  </a>
                )}
              </div>

              <Dialog.Close asChild>
                <button
                  type="button"
                  className="min-h-[44px] px-3 font-mono-tech text-xs font-semibold text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                >
                  {t('projects.closeDialog')}
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
