import { useState } from 'react';
import { Atom, Boxes, Brain, Cpu, Database, Sparkles, TrendingUp, Workflow, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SectionHeader from './SectionHeader';
import { SKILLS } from '@/utils/data';

const ICONS: Record<string, React.ReactNode> = {
  Atom: <Atom className="h-4.5 w-4.5" />,
  Cpu: <Cpu className="h-4.5 w-4.5" />,
  Workflow: <Workflow className="h-4.5 w-4.5" />,
  Boxes: <Boxes className="h-4.5 w-4.5" />,
  Database: <Database className="h-4.5 w-4.5" />,
  Zap: <Zap className="h-4.5 w-4.5" />,
  TrendingUp: <TrendingUp className="h-4.5 w-4.5" />,
  Brain: <Brain className="h-4.5 w-4.5" />,
  Sparkles: <Sparkles className="h-4.5 w-4.5" />,
};

export default function Skills() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const rawCategories = ['All', ...SKILLS.map((c) => c.category)];

  const displayedSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((c) => c.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            badge={t('skills.badge')}
            title={t('skills.title')}
            titleAccent={t('skills.titleAccent')}
            description={t('skills.description')}
          />

          {/* Horizontally Scrollable Category Filter Pills */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 md:max-w-md md:flex-wrap md:justify-end md:pb-0">
            {rawCategories.map((cat) => {
              const label =
                cat === 'All' ? t('skills.all') : t(`skills.categories.${cat}`) || cat;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] sm:min-h-[34px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-[0.97] ${
                    isActive
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Skills Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayedSkills.map((category) => (
            <div
              key={category.category}
              className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  {ICONS[category.icon] ?? <Cpu className="h-4.5 w-4.5" />}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                    {t(`skills.categories.${category.category}`) || category.category}
                  </h3>
                  <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {category.skills.length} {t('skills.technologies')}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
