import {
  Brain,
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
 * Clean, honest architectural topology visual strip derived from each project's real stack.
 */
export default function ProjectTopologyPreview({ projectId }: { projectId: string }) {
  const spec = PROJECT_TOPOLOGIES[projectId] ?? FALLBACK_TOPOLOGY;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-28 shrink-0 flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 px-4 py-3"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          {spec.layerTag}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-75" />
      </div>

      {/* 3-Node Pipeline Schematic */}
      <div className="relative flex items-center justify-between gap-1.5">
        {/* Hairline connector line behind nodes */}
        <div className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 border-t border-dashed border-[var(--border-strong)]" />

        {spec.nodes.map((node, index) => (
          <div
            key={node.label}
            className={`relative z-10 flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border px-2 py-1.5 ${
              index === 1
                ? 'border-[var(--accent)]/35 bg-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/95'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                index === 1
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
              }`}
            >
              <node.icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-semibold leading-tight text-[var(--ink-primary)]">
                {node.label}
              </p>
              <p className="truncate font-mono-tech text-[9px] leading-tight text-[var(--ink-muted)]">
                {node.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
