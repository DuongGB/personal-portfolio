import React, { useEffect, useState } from 'react';
import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalHeroArtwork } from './motifs';
import type { SeasonalEventId } from './types';

interface ParticleSpec {
  id: number;
  left: string;
  top?: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  color: string;
  shape: 'petal' | 'snow' | 'lantern' | 'spark';
  motion: 'fall' | 'rise' | 'twinkle';
}

function getParticlesForEvent(eventId: SeasonalEventId): ParticleSpec[] {
  switch (eventId) {
    case 'tet-nguyen-dan':
      return [
        { id: 1, left: '8%', size: 8, duration: '15s', delay: '0s', drift: '26px', opacity: 0.52, color: '#F59E0B', shape: 'petal', motion: 'fall' },
        { id: 2, left: '19%', size: 7, duration: '18s', delay: '-4s', drift: '-22px', opacity: 0.45, color: '#FB7185', shape: 'petal', motion: 'fall' },
        { id: 3, left: '34%', size: 6, duration: '16s', delay: '-9s', drift: '20px', opacity: 0.40, color: '#FBBF24', shape: 'petal', motion: 'fall' },
        { id: 4, left: '52%', size: 7, duration: '19s', delay: '-2s', drift: '-18px', opacity: 0.36, color: '#F43F5E', shape: 'petal', motion: 'fall' },
        { id: 5, left: '68%', size: 8, duration: '14s', delay: '-7s', drift: '24px', opacity: 0.50, color: '#F59E0B', shape: 'petal', motion: 'fall' },
        { id: 6, left: '79%', size: 7, duration: '17s', delay: '-11s', drift: '-26px', opacity: 0.48, color: '#FB7185', shape: 'petal', motion: 'fall' },
        { id: 7, left: '88%', size: 9, duration: '15.5s', delay: '-3s', drift: '18px', opacity: 0.55, color: '#FBBF24', shape: 'petal', motion: 'fall' },
        { id: 8, left: '94%', size: 6, duration: '20s', delay: '-13s', drift: '-16px', opacity: 0.42, color: '#F43F5E', shape: 'petal', motion: 'fall' },
      ];

    case 'giang-sinh':
      return Array.from({ length: 12 }, (_, idx) => ({
        id: idx + 1,
        left: `${6 + idx * 8}%`,
        size: idx % 3 === 0 ? 6 : 4,
        duration: `${13 + (idx % 5) * 2.2}s`,
        delay: `-${(idx * 1.9).toFixed(1)}s`,
        drift: `${idx % 2 === 0 ? 18 : -18}px`,
        opacity: idx % 2 === 0 ? 0.55 : 0.38,
        color: '#94A3B8',
        shape: 'snow',
        motion: 'fall',
      }));

    case 'trung-thu':
      return [
        { id: 1, left: '12%', size: 10, duration: '18s', delay: '-2s', drift: '-16px', opacity: 0.38, color: '#F59E0B', shape: 'lantern', motion: 'rise' },
        { id: 2, left: '30%', size: 8, duration: '21s', delay: '-9s', drift: '14px', opacity: 0.30, color: '#FBBF24', shape: 'lantern', motion: 'rise' },
        { id: 3, left: '64%', size: 9, duration: '19s', delay: '-5s', drift: '-14px', opacity: 0.34, color: '#F59E0B', shape: 'lantern', motion: 'rise' },
        { id: 4, left: '78%', size: 11, duration: '17s', delay: '-12s', drift: '18px', opacity: 0.42, color: '#D97706', shape: 'lantern', motion: 'rise' },
        { id: 5, left: '89%', size: 8, duration: '20s', delay: '-1s', drift: '-12px', opacity: 0.36, color: '#FBBF24', shape: 'lantern', motion: 'rise' },
      ];

    case 'quoc-khanh':
    case 'giai-phong-mien-nam':
    case 'gio-to-hung-vuong':
    case 'tet-duong-lich':
      return [
        { id: 1, left: '14%', top: '22%', size: 5, duration: '5.2s', delay: '0s', drift: '0px', opacity: 0.42, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 2, left: '38%', top: '16%', size: 4, duration: '6.4s', delay: '-2s', drift: '0px', opacity: 0.34, color: 'var(--accent)', shape: 'spark', motion: 'twinkle' },
        { id: 3, left: '62%', top: '28%', size: 5, duration: '4.8s', delay: '-1.2s', drift: '0px', opacity: 0.40, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 4, left: '76%', top: '18%', size: 6, duration: '5.8s', delay: '-3.1s', drift: '0px', opacity: 0.46, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 5, left: '87%', top: '44%', size: 5, duration: '6.0s', delay: '-0.8s', drift: '0px', opacity: 0.38, color: 'var(--accent)', shape: 'spark', motion: 'twinkle' },
        { id: 6, left: '24%', top: '76%', size: 4, duration: '5.4s', delay: '-2.6s', drift: '0px', opacity: 0.30, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
      ];
  }
}

/**
 * Hero-scoped ambient cultural layer.
 * Auto-pauses GPU animations when scrolled past Hero, tab is backgrounded, or reduced motion is active.
 */
export default function SeasonalDecorLayer({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const { activeEvent, motionPaused } = useSeasonalTheme();
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { threshold: 0.04 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  if (!activeEvent) return null;

  const isPaused = motionPaused || !inViewport || !tabVisible;
  const particles = getParticlesForEvent(activeEvent.id);

  return (
    <div
      aria-hidden="true"
      data-paused={isPaused ? 'true' : 'false'}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle top-right ambient seasonal glow */}
      <div
        className="absolute -top-28 right-[-8%] h-80 w-80 sm:h-[26rem] sm:w-[26rem] rounded-full blur-[110px]"
        style={{ background: 'var(--season-glow)' }}
      />

      {/* Fine-line cultural SVG corner artwork */}
      <SeasonalHeroArtwork eventId={activeEvent.id} />

      {/* Lightweight GPU-composited particles (<= 12 elements, transform + opacity only) */}
      {!motionPaused &&
        particles.map((p) => {
          const motionClass =
            p.motion === 'fall'
              ? 'seasonal-particle-fall'
              : p.motion === 'rise'
                ? 'seasonal-particle-rise'
                : 'seasonal-particle-twinkle';

          const radius =
            p.shape === 'petal'
              ? '70% 30% 65% 35%'
              : p.shape === 'lantern'
                ? '40% 40% 48% 48%'
                : '9999px';

          return (
            <span
              key={p.id}
              className={`seasonal-particle absolute block ${motionClass}`}
              style={
                {
                  left: p.left,
                  top: p.top ?? (p.motion === 'rise' ? '0%' : '-2%'),
                  width: `${p.size}px`,
                  height: p.shape === 'petal' ? `${Math.round(p.size * 0.72)}px` : `${p.size}px`,
                  borderRadius: radius,
                  backgroundColor: p.color,
                  boxShadow:
                    p.shape === 'lantern'
                      ? `0 0 10px ${p.color}`
                      : undefined,
                  '--p-duration': p.duration,
                  '--p-delay': p.delay,
                  '--p-drift': p.drift,
                  '--p-opacity': p.opacity,
                } as React.CSSProperties
              }
            />
          );
        })}
    </div>
  );
}
