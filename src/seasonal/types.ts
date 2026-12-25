import type { MonthDay, SolarDateParts } from '../utils/lunarCalendar.ts';

export type SeasonalEventId =
  | 'tet-nguyen-dan'
  | 'quoc-khanh'
  | 'trung-thu'
  | 'giai-phong-mien-nam'
  | 'gio-to-hung-vuong'
  | 'giang-sinh'
  | 'tet-duong-lich';

export type ActiveSeasonKey = 'default' | SeasonalEventId;
export type PersistedSeasonalMode = 'auto' | 'off';
export type SeasonalMotionPreference = 'auto' | 'paused';

export interface SeasonalEventConfig {
  id: SeasonalEventId;
  priority: number;
  calendar: 'solar' | 'lunar';
  start: MonthDay;
  end: MonthDay;
  aliases: readonly string[];
  swatchLight: string;
  swatchDark: string;
  secondaryLight: string;
  secondaryDark: string;
  themeColorLight: string;
  themeColorDark: string;
}

export interface SeasonalUrlOverride {
  mode?: 'auto' | 'off';
  eventId?: SeasonalEventId;
  simulatedDate?: SolarDateParts;
}

export interface ResolvedSeasonalState {
  activeSeason: ActiveSeasonKey;
  activeEvent: SeasonalEventConfig | null;
  detectedEvent: SeasonalEventConfig | null;
  source: 'url' | 'preview' | 'auto' | 'off';
  isPreview: boolean;
  effectiveDate: SolarDateParts;
}
