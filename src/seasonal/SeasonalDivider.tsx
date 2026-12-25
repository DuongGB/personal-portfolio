import { useSeasonalTheme } from './useSeasonalTheme';
import { SEASONAL_THEME_ASSETS } from './themeAssets';

/**
 * Lightweight, lazy-loaded ornamental section divider rendered between major sections
 * only when a Vietnamese seasonal holiday is active.
 * Renders null outside holiday windows so original layout remains untouched.
 */
export default function SeasonalDivider() {
  const { activeEvent } = useSeasonalTheme();

  if (!activeEvent) return null;

  const { divider } = SEASONAL_THEME_ASSETS[activeEvent.id];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto flex max-w-6xl items-center justify-center px-4 py-1 select-none sm:px-6 lg:px-8"
    >
      <img
        src={divider.src}
        alt=""
        width={divider.width}
        height={divider.height}
        loading="lazy"
        decoding="async"
        className="h-7 w-full max-w-[460px] object-contain opacity-75 dark:opacity-70 sm:h-8 sm:max-w-[540px]"
      />
    </div>
  );
}
