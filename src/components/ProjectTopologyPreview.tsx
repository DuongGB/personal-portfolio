import {
  Brain,
  ChevronRight,
  Cloud,
  Database,
  Monitor,
  QrCode,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { ComponentType } from 'react';

interface TopologyNode {
  label: string;
  sub: string;
  icon: ComponentType<{ className?: string }>;
}

interface TopologySpec {
  layerTag: string;
  nodes: [TopologyNode, TopologyNode, TopologyNode];
}

const PROJECT_TOPOLOGIES: Record<string, TopologySpec> = {
  '6': {
    layerTag: 'HR · AI WORKFLOW',
    nodes: [
      { label: 'React UI', sub: 'RBAC', icon: Monitor },
      { label: 'Spring Boot', sub: 'REST · Cron', icon: Server },
      { label: 'Gemini AI', sub: 'MySQL · MinIO', icon: Brain },
    ],
  },
  '5': {
    layerTag: 'BOOKING · REALTIME',
    nodes: [
      { label: 'Web / QR', sub: 'Check-in', icon: QrCode },
      { label: 'STOMP · PayPal', sub: 'Spring 4', icon: Radio },
      { label: 'PostgreSQL', sub: 'Gemini AI', icon: Database },
    ],
  },
  '3': {
    layerTag: 'COMMERCE · ML',
    nodes: [
      { label: 'React + i18n', sub: 'WebSocket', icon: Monitor },
      { label: 'Spring Boot 3', sub: 'PayPal · GHN', icon: Server },
      { label: 'FastAPI AI', sub: 'Prophet · Neon', icon: Brain },
    ],
  },
  '2': {
    layerTag: 'CROSS-PLATFORM',
    nodes: [
      { label: 'Web + Mobile', sub: 'React Native', icon: Smartphone },
      { label: 'Socket.IO', sub: 'STOMP · RBAC', icon: Radio },
      { label: 'MongoDB', sub: 'Cloudinary', icon: Database },
    ],
  },
  '1': {
    layerTag: 'MODULAR MONOLITH',
    nodes: [
      { label: 'React Client', sub: 'QR Banking', icon: Monitor },
      { label: 'Spring Service', sub: 'JWT · RBAC', icon: ShieldCheck },
      { label: 'MariaDB', sub: 'Gemini · Docker', icon: Database },
    ],
  },
  '4': {
    layerTag: 'MICROSERVICES',
    nodes: [
      { label: 'Next.js UI', sub: 'OAuth2', icon: Monitor },
      { label: '5 Services', sub: 'Kafka · Redis', icon: Server },
      { label: 'AWS Cloud', sub: 'Bedrock · Prom', icon: Cloud },
    ],
  },
};

const FALLBACK_TOPOLOGY: TopologySpec = {
  layerTag: 'FULLSTACK SYSTEM',
  nodes: [
    { label: 'Client', sub: 'React', icon: Monitor },
    { label: 'API Core', sub: 'Spring Boot', icon: Server },
    { label: 'Data Layer', sub: 'SQL / AI', icon: Database },
  ],
};

/**
 * High-legibility 3-tier architecture pipeline header for each project card & detail sheet.
 */
export default function ProjectTopologyPreview({ projectId }: { projectId: string }) {
  const spec = PROJECT_TOPOLOGIES[projectId] ?? FALLBACK_TOPOLOGY;

  return (
    <div
      aria-hidden="true"
      className="relative flex shrink-0 flex-col gap-3 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 px-5 py-4"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[var(--ink-secondary)]">
          {spec.layerTag}
        </span>
        <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
      </div>

      {/* 3-Node Architecture Pipeline with clear directional connectors */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-1.5">
        {spec.nodes.map((node, index) => (
          <div key={node.label} className="contents">
            <div
              className={`relative z-10 flex min-w-0 items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
                index === 1
                  ? 'led-outline border-[var(--accent)]/45 bg-[var(--bg-surface)] shadow-xs'
                  : 'led-outline-soft border-[var(--border-hairline)] bg-[var(--bg-surface)]/95'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  index === 1
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                <node.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                  {node.label}
                </p>
                <p className="truncate font-mono-tech text-[10px] leading-snug text-[var(--ink-muted)]">
                  {node.sub}
                </p>
              </div>
            </div>

            {index < spec.nodes.length - 1 && (
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[var(--accent)] opacity-75 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
