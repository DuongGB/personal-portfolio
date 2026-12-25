import React, { useEffect, useState } from 'react';
import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalPagePattern } from './motifs';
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

function getGlobalParticles(eventId: SeasonalEventId): ParticleSpec[] {
  switch (eventId) {
    case 'tet-nguyen-dan':
      return [
        { id: 1, left: '5%', size: 9, duration: '16s', delay: '0s', drift: '28px', opacity: 0.44, color: '#F59E0B', shape: 'petal', motion: 'fall' },
        { id: 2, left: '15%', size: 7, duration: '20s', delay: '-5s', drift: '-24px', opacity: 0.36, color: '#FB7185', shape: 'petal', motion: 'fall' },
        { id: 3, left: '28%', size: 7, duration: '18s', delay: '-11s', drift: '20px', opacity: 0.32, color: '#FBBF24', shape: 'petal', motion: 'fall' },
        { id: 4, left: '44%', size: 6, duration: '22s', delay: '-3s', drift: '-18px', opacity: 0.28, color: '#F43F5E', shape: 'petal', motion: 'fall' },
        { id: 5, left: '61%', size: 8, duration: '17s', delay: '-8s', drift: '26px', opacity: 0.36, color: '#F59E0B', shape: 'petal', motion: 'fall' },
        { id: 6, left: '75%', size: 7, duration: '19s', delay: '-14s', drift: '-22px', opacity: 0.38, color: '#FB7185', shape: 'petal', motion: 'fall' },
        { id: 7, left: '86%', size: 9, duration: '16.5s', delay: '-2s', drift: '20px', opacity: 0.45, color: '#FBBF24', shape: 'petal', motion: 'fall' },
        { id: 8, left: '94%', size: 7, duration: '21s', delay: '-10s', drift: '-18px', opacity: 0.38, color: '#F43F5E', shape: 'petal', motion: 'fall' },
      ];

    case 'giang-sinh':
      return Array.from({ length: 12 }, (_, idx) => ({
        id: idx + 1,
        left: `${5 + idx * 8.2}%`,
        size: idx % 3 === 0 ? 6 : 4,
        duration: `${14 + (idx % 5) * 2.4}s`,
        delay: `-${(idx * 2.1).toFixed(1)}s`,
        drift: `${idx % 2 === 0 ? 22 : -22}px`,
        opacity: idx % 2 === 0 ? 0.46 : 0.32,
        color: '#94A3B8',
        shape: 'snow',
        motion: 'fall',
      }));

    case 'trung-thu':
      return [
        { id: 1, left: '8%', size: 10, duration: '19s', delay: '-2s', drift: '-16px', opacity: 0.36, color: '#F59E0B', shape: 'lantern', motion: 'rise' },
        { id: 2, left: '24%', size: 8, duration: '22s', delay: '-10s', drift: '14px', opacity: 0.28, color: '#FBBF24', shape: 'lantern', motion: 'rise' },
        { id: 3, left: '52%', size: 8, duration: '24s', delay: '-6s', drift: '-12px', opacity: 0.24, color: '#F59E0B', shape: 'lantern', motion: 'rise' },
        { id: 4, left: '74%', size: 10, duration: '18s', delay: '-13s', drift: '18px', opacity: 0.36, color: '#D97706', shape: 'lantern', motion: 'rise' },
        { id: 5, left: '90%', size: 9, duration: '20s', delay: '-4s', drift: '-14px', opacity: 0.38, color: '#FBBF24', shape: 'lantern', motion: 'rise' },
      ];

    case 'quoc-khanh':
    case 'giai-phong-mien-nam':
    case 'gio-to-hung-vuong':
    case 'tet-duong-lich':
      return [
        { id: 1, left: '7%', top: '18%', size: 5, duration: '5.4s', delay: '0s', drift: '0px', opacity: 0.38, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 2, left: '22%', top: '68%', size: 4, duration: '6.2s', delay: '-2s', drift: '0px', opacity: 0.30, color: 'var(--accent)', shape: 'spark', motion: 'twinkle' },
        { id: 3, left: '46%', top: '14%', size: 5, duration: '5.0s', delay: '-1.3s', drift: '0px', opacity: 0.32, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 4, left: '78%', top: '24%', size: 6, duration: '5.8s', delay: '-3.1s', drift: '0px', opacity: 0.42, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
        { id: 5, left: '91%', top: '54%', size: 5, duration: '6.4s', delay: '-0.8s', drift: '0px', opacity: 0.36, color: 'var(--accent)', shape: 'spark', motion: 'twinkle' },
        { id: 6, left: '84%', top: '84%', size: 4, duration: '5.6s', delay: '-2.7s', drift: '0px', opacity: 0.30, color: 'var(--season-secondary)', shape: 'spark', motion: 'twinkle' },
      ];
  }
}

/**
 * Whole-site Vietnamese seasonal backdrop & refined ambient particle layer.
 * - Background layer (z-0): soft dual-corner ambient washes + subtle repeating cultural pattern.
 * - Particle layer (z-30): <= 12 low-opacity GPU-composited particles floating gently across the viewport
 *   without ever intercepting clicks or obscuring card content.
 */
export default function GlobalSeasonalBackdrop() {
  const { activeEvent, motionPaused } = useSeasonalTheme();
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  if (!activeEvent) return null;

  const isPaused = motionPaused || !tabVisible;
  const particles = getGlobalParticles(activeEvent.id);

  return (
    <>
      {/* Fixed Whole-Page Cultural Backdrop (behind all content & cards) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {/* Top-right warm primary ambient glow */}
        <div
          className="absolute -top-32 right-[-10%] h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem] rounded-full blur-[130px]"
          style={{ background: 'var(--season-glow)' }}
        />

        {/* Bottom-left secondary complementary glow */}
        <div
          className="absolute -bottom-36 left-[-10%] h-[24rem] w-[24rem] sm:h-[32rem] sm:w-[32rem] rounded-full blur-[130px]"
          style={{ background: 'var(--season-glow-secondary, var(--season-glow))' }}
        />

        {/* Subtle repeating Vietnamese cultural geometric watermark */}
        <SeasonalPagePattern eventId={activeEvent.id} />
      </div>

      {/* Fixed Ultra-Subtle Ambient Particle Veil (below Navbar z-50, Chat z-90 & Sheets z-120+) */}
      {!motionPaused && (
        <div
          aria-hidden="true"
          data-paused={isPaused ? 'true' : 'false'}
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
        >
          {particles.map((p) => {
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
                    height:
                      p.shape === 'petal' ? `${Math.round(p.size * 0.72)}px` : `${p.size}px`,
                    borderRadius: radius,
                    backgroundColor: p.color,
                    boxShadow: p.shape === 'lantern' ? `0 0 10px ${p.color}` : undefined,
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
      )}
    </>
  );
}
