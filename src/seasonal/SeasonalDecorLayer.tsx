import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalHeroArtwork } from './motifs';

/**
 * Hero-scoped bespoke corner cultural SVG artwork (hoa mai/hoa đào branch, golden star medallion,
 * full moon + star lantern, Đông Sơn drum, pine sprig, etc.).
 * Ambient page pattern & floating particles live in GlobalSeasonalBackdrop for whole-site cohesion.
 */
export default function SeasonalDecorLayer() {
  const { activeEvent } = useSeasonalTheme();

  if (!activeEvent) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <SeasonalHeroArtwork eventId={activeEvent.id} />
    </div>
  );
}
