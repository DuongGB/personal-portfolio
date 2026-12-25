import { useMemo } from 'react';
import { Brain, Check, Code2, Globe, Server, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SectionHeader from './SectionHeader';
import { getServices } from '@/utils/data';
import type { Service } from '@/types';

const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe className="h-4.5 w-4.5" />,
  Code2: <Code2 className="h-4.5 w-4.5" />,
  Server: <Server className="h-4.5 w-4.5" />,
  Smartphone: <Smartphone className="h-4.5 w-4.5" />,
  Brain: <Brain className="h-4.5 w-4.5" />,
};

export default function ServicesSection() {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('vi')
    ? 'vi'
    : 'en';
  const services = useMemo(() => getServices(currentLang), [currentLang]);

  return (
    <section
      id="services"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('services.badge')}
          title={t('services.title')}
          titleAccent={t('services.titleAccent')}
          description={t('services.description')}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="surface-card flex h-full flex-col justify-between space-y-5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
      <div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          {ICON_MAP[service.icon] ?? <Code2 className="h-4.5 w-4.5" />}
        </div>

        <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          {service.title}
        </h3>

        <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
          {service.description}
        </p>
      </div>

      <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
        {service.features.map((feature) => (
          <div
            key={feature}
            className="flex items-start gap-2 text-xs font-medium text-[var(--ink-primary)]"
          >
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
