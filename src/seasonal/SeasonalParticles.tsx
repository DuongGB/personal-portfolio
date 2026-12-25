import React, { useSyncExternalStore } from 'react';
import type { SeasonalEventId } from './types';

type ParticleShape = 'petal' | 'snowflake' | 'lantern' | 'confetti' | 'star' | 'spark';
type ParticleMotion = 'fall' | 'rise' | 'twinkle';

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
  shape: ParticleShape;
  motion: ParticleMotion;
  /** Responsive visibility: keep mobile clean & performant */
  tier: 'all' | 'sm' | 'lg';
}

function getParticlesForEvent(eventId: SeasonalEventId): ParticleSpec[] {
  switch (eventId) {
    case 'tet-nguyen-dan':
      return [
        { id: 1, left: '6%', size: 11, duration: '16s', delay: '0s', drift: '28px', opacity: 0.55, color: '#F59E0B', shape: 'petal', motion: 'fall', tier: 'all' },
        { id: 2, left: '17%', size: 9, duration: '20s', delay: '-5s', drift: '-24px', opacity: 0.45, color: '#FB7185', shape: 'petal', motion: 'fall', tier: 'sm' },
        { id: 3, left: '30%', size: 10, duration: '18s', delay: '-11s', drift: '20px', opacity: 0.42, color: '#FBBF24', shape: 'petal', motion: 'fall', tier: 'lg' },
        { id: 4, left: '46%', size: 8, duration: '22s', delay: '-3s', drift: '-18px', opacity: 0.36, color: '#F43F5E', shape: 'petal', motion: 'fall', tier: 'lg' },
        { id: 5, left: '62%', size: 10, duration: '17s', delay: '-8s', drift: '26px', opacity: 0.44, color: '#F59E0B', shape: 'petal', motion: 'fall', tier: 'sm' },
        { id: 6, left: '76%', size: 9, duration: '19s', delay: '-14s', drift: '-22px', opacity: 0.46, color: '#FB7185', shape: 'petal', motion: 'fall', tier: 'all' },
        { id: 7, left: '87%', size: 11, duration: '16.5s', delay: '-2s', drift: '20px', opacity: 0.52, color: '#FBBF24', shape: 'petal', motion: 'fall', tier: 'all' },
        { id: 8, left: '94%', size: 9, duration: '21s', delay: '-10s', drift: '-18px', opacity: 0.44, color: '#F43F5E', shape: 'petal', motion: 'fall', tier: 'sm' },
      ];

    case 'giang-sinh':
      return [
        { id: 1, left: '6%', size: 12, duration: '15s', delay: '-1s', drift: '22px', opacity: 0.52, color: '#94A3B8', shape: 'snowflake', motion: 'fall', tier: 'all' },
        { id: 2, left: '15%', size: 8, duration: '18s', delay: '-6s', drift: '-18px', opacity: 0.38, color: '#CBD5E1', shape: 'spark', motion: 'fall', tier: 'sm' },
        { id: 3, left: '26%', size: 11, duration: '16.5s', delay: '-10s', drift: '24px', opacity: 0.46, color: '#94A3B8', shape: 'snowflake', motion: 'fall', tier: 'lg' },
        { id: 4, left: '38%', size: 7, duration: '21s', delay: '-3s', drift: '-20px', opacity: 0.34, color: '#CBD5E1', shape: 'spark', motion: 'fall', tier: 'lg' },
        { id: 5, left: '52%', size: 10, duration: '17s', delay: '-8s', drift: '18px', opacity: 0.42, color: '#94A3B8', shape: 'snowflake', motion: 'fall', tier: 'sm' },
        { id: 6, left: '65%', size: 8, duration: '19.5s', delay: '-13s', drift: '-22px', opacity: 0.36, color: '#CBD5E1', shape: 'spark', motion: 'fall', tier: 'lg' },
        { id: 7, left: '77%', size: 12, duration: '15.5s', delay: '-4s', drift: '20px', opacity: 0.5, color: '#94A3B8', shape: 'snowflake', motion: 'fall', tier: 'all' },
        { id: 8, left: '88%', size: 9, duration: '18.5s', delay: '-11s', drift: '-16px', opacity: 0.44, color: '#CBD5E1', shape: 'snowflake', motion: 'fall', tier: 'all' },
        { id: 9, left: '95%', size: 7, duration: '20s', delay: '-2s', drift: '14px', opacity: 0.36, color: '#CBD5E1', shape: 'spark', motion: 'fall', tier: 'sm' },
      ];

    case 'trung-thu':
      return [
        { id: 1, left: '8%', size: 13, duration: '19s', delay: '-2s', drift: '-16px', opacity: 0.45, color: '#F59E0B', shape: 'lantern', motion: 'rise', tier: 'all' },
        { id: 2, left: '24%', size: 10, duration: '22s', delay: '-10s', drift: '14px', opacity: 0.34, color: '#FBBF24', shape: 'lantern', motion: 'rise', tier: 'sm' },
        { id: 3, left: '52%', size: 10, duration: '24s', delay: '-6s', drift: '-12px', opacity: 0.3, color: '#F59E0B', shape: 'lantern', motion: 'rise', tier: 'lg' },
        { id: 4, left: '76%', size: 13, duration: '18s', delay: '-13s', drift: '18px', opacity: 0.44, color: '#D97706', shape: 'lantern', motion: 'rise', tier: 'all' },
        { id: 5, left: '90%', size: 11, duration: '20s', delay: '-4s', drift: '-14px', opacity: 0.46, color: '#FBBF24', shape: 'lantern', motion: 'rise', tier: 'all' },
        { id: 6, left: '16%', top: '24%', size: 10, duration: '5.5s', delay: '-1.2s', drift: '0px', opacity: 0.4, color: '#FDE68A', shape: 'star', motion: 'twinkle', tier: 'sm' },
        { id: 7, left: '82%', top: '34%', size: 11, duration: '6.2s', delay: '-2.8s', drift: '0px', opacity: 0.42, color: '#FBBF24', shape: 'star', motion: 'twinkle', tier: 'all' },
      ];

    case 'tet-duong-lich':
      return [
        { id: 1, left: '8%', size: 10, duration: '16s', delay: '-1s', drift: '26px', opacity: 0.5, color: '#F5C451', shape: 'confetti', motion: 'fall', tier: 'all' },
        { id: 2, left: '22%', size: 8, duration: '19s', delay: '-7s', drift: '-20px', opacity: 0.4, color: '#CBD5E1', shape: 'confetti', motion: 'fall', tier: 'sm' },
        { id: 3, left: '42%', size: 9, duration: '18s', delay: '-12s', drift: '18px', opacity: 0.36, color: '#FDE68A', shape: 'confetti', motion: 'fall', tier: 'lg' },
        { id: 4, left: '72%', size: 10, duration: '17s', delay: '-4s', drift: '-22px', opacity: 0.48, color: '#F5C451', shape: 'confetti', motion: 'fall', tier: 'all' },
        { id: 5, left: '89%', size: 9, duration: '20s', delay: '-9s', drift: '16px', opacity: 0.44, color: '#CBD5E1', shape: 'confetti', motion: 'fall', tier: 'all' },
        { id: 6, left: '14%', top: '20%', size: 12, duration: '4.8s', delay: '0s', drift: '0px', opacity: 0.48, color: '#F5C451', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 7, left: '84%', top: '26%', size: 13, duration: '5.4s', delay: '-2.2s', drift: '0px', opacity: 0.52, color: '#FDE68A', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 8, left: '92%', top: '62%', size: 10, duration: '6.0s', delay: '-1.1s', drift: '0px', opacity: 0.42, color: '#F5C451', shape: 'star', motion: 'twinkle', tier: 'sm' },
      ];

    case 'quoc-khanh':
      return [
        { id: 1, left: '8%', top: '18%', size: 11, duration: '5.2s', delay: '0s', drift: '0px', opacity: 0.46, color: '#FACC15', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 2, left: '22%', top: '66%', size: 9, duration: '6.0s', delay: '-2s', drift: '0px', opacity: 0.34, color: '#DA251D', shape: 'spark', motion: 'twinkle', tier: 'sm' },
        { id: 3, left: '48%', top: '14%', size: 10, duration: '5.0s', delay: '-1.3s', drift: '0px', opacity: 0.36, color: '#FACC15', shape: 'star', motion: 'twinkle', tier: 'lg' },
        { id: 4, left: '80%', top: '24%', size: 12, duration: '5.6s', delay: '-3.1s', drift: '0px', opacity: 0.5, color: '#FACC15', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 5, left: '91%', top: '54%', size: 10, duration: '6.2s', delay: '-0.8s', drift: '0px', opacity: 0.42, color: '#FDE047', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 6, left: '85%', top: '82%', size: 8, duration: '5.4s', delay: '-2.7s', drift: '0px', opacity: 0.36, color: '#FACC15', shape: 'spark', motion: 'twinkle', tier: 'sm' },
      ];

    case 'giai-phong-mien-nam':
      return [
        { id: 1, left: '9%', size: 9, duration: '17s', delay: '-2s', drift: '24px', opacity: 0.44, color: '#FACC15', shape: 'confetti', motion: 'fall', tier: 'all' },
        { id: 2, left: '28%', size: 8, duration: '20s', delay: '-8s', drift: '-20px', opacity: 0.36, color: '#FB7185', shape: 'confetti', motion: 'fall', tier: 'lg' },
        { id: 3, left: '74%', size: 9, duration: '18s', delay: '-5s', drift: '20px', opacity: 0.44, color: '#FACC15', shape: 'confetti', motion: 'fall', tier: 'all' },
        { id: 4, left: '90%', size: 8, duration: '19s', delay: '-12s', drift: '-18px', opacity: 0.4, color: '#DC2626', shape: 'confetti', motion: 'fall', tier: 'sm' },
        { id: 5, left: '16%', top: '22%', size: 10, duration: '5.5s', delay: '-1s', drift: '0px', opacity: 0.42, color: '#FACC15', shape: 'star', motion: 'twinkle', tier: 'all' },
        { id: 6, left: '86%', top: '30%', size: 11, duration: '6.0s', delay: '-3s', drift: '0px', opacity: 0.44, color: '#FACC15', shape: 'star', motion: 'twinkle', tier: 'all' },
      ];

    case 'gio-to-hung-vuong':
      return [
        { id: 1, left: '7%', top: '18%', size: 7, duration: '5.8s', delay: '0s', drift: '0px', opacity: 0.4, color: '#D97706', shape: 'spark', motion: 'twinkle', tier: 'all' },
        { id: 2, left: '22%', top: '68%', size: 6, duration: '6.4s', delay: '-2s', drift: '0px', opacity: 0.32, color: '#9A3412', shape: 'spark', motion: 'twinkle', tier: 'sm' },
        { id: 3, left: '46%', top: '16%', size: 8, duration: '5.4s', delay: '-1.3s', drift: '0px', opacity: 0.34, color: '#FBBF24', shape: 'spark', motion: 'twinkle', tier: 'lg' },
        { id: 4, left: '78%', top: '24%', size: 8, duration: '6.0s', delay: '-3.1s', drift: '0px', opacity: 0.42, color: '#D97706', shape: 'spark', motion: 'twinkle', tier: 'all' },
        { id: 5, left: '91%', top: '54%', size: 7, duration: '6.6s', delay: '-0.8s', drift: '0px', opacity: 0.38, color: '#FBBF24', shape: 'spark', motion: 'twinkle', tier: 'all' },
        { id: 6, left: '84%', top: '84%', size: 6, duration: '5.8s', delay: '-2.7s', drift: '0px', opacity: 0.32, color: '#D97706', shape: 'spark', motion: 'twinkle', tier: 'sm' },
      ];
  }
}

function renderParticleShape(p: ParticleSpec) {
  switch (p.shape) {
    case 'snowflake':
      return (
        <svg viewBox="0 0 16 16" width={p.size} height={p.size} fill="none" aria-hidden="true">
          <path
            d="M8 1V15M1.9 4.5L14.1 11.5M14.1 4.5L1.9 11.5"
            stroke={p.color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="8" cy="8" r="1.8" fill={p.color} />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 16 16" width={p.size} height={p.size} fill="none" aria-hidden="true">
          <path
            d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z"
            fill={p.color}
          />
        </svg>
      );

    case 'petal':
      return (
        <svg viewBox="0 0 14 12" width={p.size} height={Math.round(p.size * 0.85)} fill="none" aria-hidden="true">
          <path
            d="M1 7C2 2.5 6.5 0.5 12.5 2C11 7.5 7 11 2 10.5C1.2 10.4 0.8 8.8 1 7Z"
            fill={p.color}
          />
        </svg>
      );

    case 'lantern':
      return (
        <span
          className="block rounded-[40%_40%_48%_48%]"
          style={{
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.15)}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}`,
          }}
        />
      );

    case 'confetti':
      return (
        <span
          className="block rounded-[2px]"
          style={{
            width: `${p.size}px`,
            height: `${Math.max(3, Math.round(p.size * 0.42))}px`,
            backgroundColor: p.color,
          }}
        />
      );

    case 'spark':
      return (
        <span
          className="block rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
          }}
        />
      );
  }
}

function subscribeVisibility(callback: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function getVisibilitySnapshot(): boolean {
  return typeof document === 'undefined' ? true : !document.hidden;
}

export default function SeasonalParticles({
  eventId,
  motionPaused,
}: {
  eventId: SeasonalEventId;
  motionPaused: boolean;
}) {
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true,
  );

  if (motionPaused) return null;

  const isPaused = !tabVisible;
  const particles = getParticlesForEvent(eventId);

  return (
    <div
      aria-hidden="true"
      data-paused={isPaused ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none opacity-80"
    >
      {particles.map((p) => {
        const motionClass =
          p.motion === 'fall'
            ? 'seasonal-particle-fall'
            : p.motion === 'rise'
              ? 'seasonal-particle-rise'
              : 'seasonal-particle-twinkle';

        const tierClass =
          p.tier === 'lg'
            ? 'hidden lg:block'
            : p.tier === 'sm'
              ? 'hidden sm:block'
              : 'block';

        return (
          <span
            key={p.id}
            className={`seasonal-particle absolute ${tierClass} ${motionClass}`}
            style={
              {
                left: p.left,
                top: p.top ?? (p.motion === 'rise' ? '0%' : '-2%'),
                '--p-duration': p.duration,
                '--p-delay': p.delay,
                '--p-drift': p.drift,
                '--p-opacity': p.opacity,
              } as React.CSSProperties
            }
          >
            {renderParticleShape(p)}
          </span>
        );
      })}
    </div>
  );
}
