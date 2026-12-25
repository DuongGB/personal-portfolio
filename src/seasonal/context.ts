import { createContext } from 'react';
import type {
  ActiveSeasonKey,
  PersistedSeasonalMode,
  SeasonalEventConfig,
  SeasonalEventId,
} from './types';

export interface SeasonalContextValue {
  activeSeason: ActiveSeasonKey;
  activeEvent: SeasonalEventConfig | null;
  detectedEvent: SeasonalEventConfig | null;
  persistedMode: PersistedSeasonalMode;
  source: 'url' | 'preview' | 'auto' | 'off';
  isPreview: boolean;
  motionPaused: boolean;
  osReducedMotion: boolean;
  bannerDismissed: boolean;
  setMode: (mode: PersistedSeasonalMode) => void;
  previewEvent: (id: SeasonalEventId) => void;
  resetToAuto: () => void;
  toggleMotion: () => void;
  dismissBanner: () => void;
}

export const SeasonalContext = createContext<SeasonalContextValue | null>(null);
