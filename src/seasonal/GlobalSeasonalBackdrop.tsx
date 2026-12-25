import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalPagePattern } from './motifs';
import SeasonalParticles from './SeasonalParticles';

/**
 * Whole-site Vietnamese seasonal backdrop & refined ambient particle layer.
 * - Background layer (z-0): soft dual-corner ambient washes + subtle repeating cultural pattern.
 * - Particle layer (z-30): delegated to SeasonalParticles (GPU-composited, responsive density,
 *   auto-paused on hidden tabs and under reduced-motion).
 */
export default function GlobalSeasonalBackdrop() {
  const { activeEvent, motionPaused } = useSeasonalTheme();

  if (!activeEvent) return null;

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

      {/* Fixed Ultra-Subtle Ambient Particle Veil */}
      <SeasonalParticles eventId={activeEvent.id} motionPaused={motionPaused} />
    </>
  );
}
