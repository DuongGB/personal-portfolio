import { useSeasonalTheme } from './useSeasonalTheme';
import { SEASONAL_THEME_ASSETS } from './themeAssets';

/**
 * Hero-scoped layered seasonal illustrations:
 * - Upper-right primary cultural artwork (lazy-loaded transparent SVG)
 * - Lower-left balancing corner accent on desktop
 * Positioned strictly along outer margins with pointer-events-none and explicit
 * dimensions so text, CTAs, and layout stability (CLS) are never affected.
 */
export default function SeasonalDecorLayer() {
  const { activeEvent, motionPaused } = useSeasonalTheme();

  if (!activeEvent) return null;

  const { heroCorner, heroSecondaryCorner } = SEASONAL_THEME_ASSETS[activeEvent.id];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={heroCorner.src}
        alt=""
        width={heroCorner.width}
        height={heroCorner.height}
        loading="lazy"
        decoding="async"
        className={`absolute h-auto object-contain ${heroCorner.className} ${
          motionPaused ? '' : heroCorner.floatClass
        }`}
      />

      <img
        src={heroSecondaryCorner.src}
        alt=""
        width={heroSecondaryCorner.width}
        height={heroSecondaryCorner.height}
        loading="lazy"
        decoding="async"
        className={`absolute h-auto object-contain ${heroSecondaryCorner.className}`}
      />
    </div>
  );
}
