import {
  getVietnamSolarDate,
  isWithinLunarRange,
  isWithinSolarRange,
  parseIsoDateString,
  solarToLunar,
  type SolarDateParts,
} from '../utils/lunarCalendar.ts';
import type {
  PersistedSeasonalMode,
  ResolvedSeasonalState,
  SeasonalEventConfig,
  SeasonalEventId,
  SeasonalUrlOverride,
} from './types.ts';

/**
 * Curated registry of 7 major Vietnamese cultural & national holidays,
 * sorted deterministically by priority (1 = highest).
 */
export const SEASONAL_EVENTS: readonly SeasonalEventConfig[] = [
  {
    id: 'tet-nguyen-dan',
    priority: 1,
    calendar: 'lunar',
    start: { month: 12, day: 23 },
    end: { month: 1, day: 10 },
    aliases: ['tet-nguyen-dan', 'tet', 'lunar-new-year'],
    swatchLight: '#B91C1C',
    swatchDark: '#F87171',
    secondaryLight: '#9A6B12',
    secondaryDark: '#FBBF24',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'quoc-khanh',
    priority: 2,
    calendar: 'solar',
    start: { month: 8, day: 29 },
    end: { month: 9, day: 4 },
    aliases: ['quoc-khanh', '2-9', 'national-day'],
    swatchLight: '#C81E1E',
    swatchDark: '#F87171',
    secondaryLight: '#9A6B06',
    secondaryDark: '#FACC15',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'trung-thu',
    priority: 3,
    calendar: 'lunar',
    start: { month: 8, day: 10 },
    end: { month: 8, day: 16 },
    aliases: ['trung-thu', 'mid-autumn'],
    swatchLight: '#9A4809',
    swatchDark: '#FBBF24',
    secondaryLight: '#1E3A8A',
    secondaryDark: '#93C5FD',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'giai-phong-mien-nam',
    priority: 4,
    calendar: 'solar',
    start: { month: 4, day: 27 },
    end: { month: 5, day: 2 },
    aliases: ['giai-phong-mien-nam', '30-4', 'reunification'],
    swatchLight: '#BE123C',
    swatchDark: '#FB7185',
    secondaryLight: '#9A6B06',
    secondaryDark: '#FACC15',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'gio-to-hung-vuong',
    priority: 5,
    calendar: 'lunar',
    start: { month: 3, day: 8 },
    end: { month: 3, day: 10 },
    aliases: ['gio-to-hung-vuong', 'gio-to', 'hung-kings'],
    swatchLight: '#9A3412',
    swatchDark: '#FB923C',
    secondaryLight: '#854D0E',
    secondaryDark: '#FBBF24',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'giang-sinh',
    priority: 6,
    calendar: 'solar',
    start: { month: 12, day: 18 },
    end: { month: 12, day: 26 },
    aliases: ['giang-sinh', 'noel', 'christmas'],
    swatchLight: '#15803D',
    swatchDark: '#4ADE80',
    secondaryLight: '#B91C1C',
    secondaryDark: '#F87171',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
  {
    id: 'tet-duong-lich',
    priority: 7,
    calendar: 'solar',
    start: { month: 12, day: 30 },
    end: { month: 1, day: 2 },
    aliases: ['tet-duong-lich', 'new-year', 'nyd'],
    swatchLight: '#8F640A',
    swatchDark: '#F5C451',
    secondaryLight: '#334155',
    secondaryDark: '#CBD5E1',
    themeColorLight: '#FAF9F6',
    themeColorDark: '#0A0A0C',
  },
] as const;

const EVENT_BY_ID = new Map<string, SeasonalEventConfig>(
  SEASONAL_EVENTS.map((event) => [event.id, event]),
);

const EVENT_BY_ALIAS = new Map<string, SeasonalEventConfig>();
for (const event of SEASONAL_EVENTS) {
  for (const alias of event.aliases) {
    EVENT_BY_ALIAS.set(alias.toLowerCase(), event);
  }
}

export function getSeasonalEventById(
  id: string | null | undefined,
): SeasonalEventConfig | null {
  if (!id) return null;
  return EVENT_BY_ID.get(id) ?? null;
}

export function resolveEventForSolarDate(
  date: SolarDateParts,
): SeasonalEventConfig | null {
  const lunar = solarToLunar(date.year, date.month, date.day);

  for (const event of SEASONAL_EVENTS) {
    if (event.calendar === 'solar') {
      if (isWithinSolarRange(date, event.start, event.end)) {
        return event;
      }
    } else if (isWithinLunarRange(lunar, event.start, event.end)) {
      return event;
    }
  }

  return null;
}

export function parseSeasonUrlOverrides(search: string): SeasonalUrlOverride {
  const result: SeasonalUrlOverride = {};
  if (!search) return result;

  try {
    const params = new URLSearchParams(search);
    const rawSeason = params.get('season')?.trim().toLowerCase();
    if (rawSeason) {
      if (rawSeason === 'auto') {
        result.mode = 'auto';
      } else if (rawSeason === 'off' || rawSeason === 'default' || rawSeason === 'none') {
        result.mode = 'off';
      } else {
        const matched = EVENT_BY_ALIAS.get(rawSeason);
        if (matched) {
          result.eventId = matched.id;
        }
      }
    }

    const rawDate = params.get('date');
    const parsedDate = parseIsoDateString(rawDate);
    if (parsedDate) {
      result.simulatedDate = parsedDate;
    }
  } catch {
    return {};
  }

  return result;
}

export function resolveSeasonalState(params: {
  now?: Date;
  persistedMode: PersistedSeasonalMode;
  sessionPreviewId: SeasonalEventId | null;
  urlSearch?: string;
}): ResolvedSeasonalState {
  const urlOverride = parseSeasonUrlOverrides(params.urlSearch ?? '');
  const effectiveDate =
    urlOverride.simulatedDate ?? getVietnamSolarDate(params.now ?? new Date());
  const detectedEvent = resolveEventForSolarDate(effectiveDate);

  // Layer 1 (highest precedence): Explicit URL ?season=...
  if (urlOverride.eventId) {
    const event = getSeasonalEventById(urlOverride.eventId);
    if (event) {
      return {
        activeSeason: event.id,
        activeEvent: event,
        detectedEvent,
        source: 'url',
        isPreview: true,
        effectiveDate,
      };
    }
  }

  if (urlOverride.mode === 'off') {
    return {
      activeSeason: 'default',
      activeEvent: null,
      detectedEvent,
      source: 'url',
      isPreview: false,
      effectiveDate,
    };
  }

  if (urlOverride.mode === 'auto') {
    return {
      activeSeason: detectedEvent ? detectedEvent.id : 'default',
      activeEvent: detectedEvent,
      detectedEvent,
      source: 'auto',
      isPreview: false,
      effectiveDate,
    };
  }

  // Layer 2: Ephemeral session preview selected in Switcher UI
  if (params.sessionPreviewId) {
    const previewEvent = getSeasonalEventById(params.sessionPreviewId);
    if (previewEvent) {
      return {
        activeSeason: previewEvent.id,
        activeEvent: previewEvent,
        detectedEvent,
        source: 'preview',
        isPreview: true,
        effectiveDate,
      };
    }
  }

  // Layer 3: Persisted user preference ('auto' | 'off')
  if (params.persistedMode === 'off') {
    return {
      activeSeason: 'default',
      activeEvent: null,
      detectedEvent,
      source: 'off',
      isPreview: false,
      effectiveDate,
    };
  }

  return {
    activeSeason: detectedEvent ? detectedEvent.id : 'default',
    activeEvent: detectedEvent,
    detectedEvent,
    source: 'auto',
    isPreview: false,
    effectiveDate,
  };
}
