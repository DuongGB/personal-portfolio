import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { resolveSeasonalState } from './events';
import { SeasonalContext, type SeasonalContextValue } from './context';
import type {
  PersistedSeasonalMode,
  SeasonalEventId,
  SeasonalMotionPreference,
} from './types';

const LS_MODE_KEY = 'seasonal-mode';
const LS_MOTION_KEY = 'seasonal-motion';
const SS_PREVIEW_KEY = 'seasonal-session-preview';
const SS_DISMISSED_KEY = 'seasonal-dismissed-events';

function safeStorageGet(storage: 'local' | 'session', key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    return store.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(storage: 'local' | 'session', key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    store.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode security errors
  }
}

function safeStorageRemove(storage: 'local' | 'session', key: string): void {
  if (typeof window === 'undefined') return;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    store.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

function readInitialDismissed(): string[] {
  const raw = safeStorageGet('session', SS_DISMISSED_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function clearSeasonParamFromUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const url = new URL(window.location.href);
    let mutated = false;
    if (url.searchParams.has('season')) {
      url.searchParams.delete('season');
      mutated = true;
    }
    if (url.searchParams.has('date')) {
      url.searchParams.delete('date');
      mutated = true;
    }
    if (mutated) {
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    return url.search;
  } catch {
    return window.location.search;
  }
}

export function SeasonalProvider({ children }: { children: React.ReactNode }) {
  const [persistedMode, setPersistedMode] = useState<PersistedSeasonalMode>(() => {
    const stored = safeStorageGet('local', LS_MODE_KEY);
    return stored === 'off' ? 'off' : 'auto';
  });

  const [sessionPreviewId, setSessionPreviewId] = useState<SeasonalEventId | null>(() => {
    const stored = safeStorageGet('session', SS_PREVIEW_KEY);
    return (stored as SeasonalEventId | null) || null;
  });

  const [urlSearch, setUrlSearch] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search : '',
  );

  const [motionPreference, setMotionPreference] = useState<SeasonalMotionPreference>(() => {
    const stored = safeStorageGet('local', LS_MOTION_KEY);
    return stored === 'paused' ? 'paused' : 'auto';
  });

  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [dismissedEvents, setDismissedEvents] = useState<string[]>(readInitialDismissed);

  // Sync OS prefers-reduced-motion live
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setOsReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync browser back/forward URL parameter changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => setUrlSearch(window.location.search);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const resolved = useMemo(
    () =>
      resolveSeasonalState({
        persistedMode,
        sessionPreviewId,
        urlSearch,
      }),
    [persistedMode, sessionPreviewId, urlSearch],
  );

  const motionPaused = osReducedMotion || motionPreference === 'paused';

  // Apply data-season & data-seasonal-motion onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.season = resolved.activeSeason;
    root.dataset.seasonalMotion = motionPaused ? 'paused' : 'active';
  }, [resolved.activeSeason, motionPaused]);

  const setMode = useCallback((mode: PersistedSeasonalMode) => {
    const nextSearch = clearSeasonParamFromUrl();
    setUrlSearch(nextSearch);
    setSessionPreviewId(null);
    safeStorageRemove('session', SS_PREVIEW_KEY);
    setPersistedMode(mode);
    safeStorageSet('local', LS_MODE_KEY, mode);
  }, []);

  const previewEvent = useCallback((id: SeasonalEventId) => {
    const nextSearch = clearSeasonParamFromUrl();
    setUrlSearch(nextSearch);
    setSessionPreviewId(id);
    safeStorageSet('session', SS_PREVIEW_KEY, id);
    // Re-open banner when explicitly previewing an event so the user sees the full theme
    setDismissedEvents((prev) => {
      const next = prev.filter((item) => item !== id);
      safeStorageSet('session', SS_DISMISSED_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const resetToAuto = useCallback(() => {
    setMode('auto');
  }, [setMode]);

  const toggleMotion = useCallback(() => {
    setMotionPreference((prev) => {
      const next: SeasonalMotionPreference = prev === 'paused' ? 'auto' : 'paused';
      safeStorageSet('local', LS_MOTION_KEY, next);
      return next;
    });
  }, []);

  const dismissBanner = useCallback(() => {
    if (!resolved.activeEvent) return;
    const eventId = resolved.activeEvent.id;
    setDismissedEvents((prev) => {
      if (prev.includes(eventId)) return prev;
      const next = [...prev, eventId];
      safeStorageSet('session', SS_DISMISSED_KEY, JSON.stringify(next));
      return next;
    });
  }, [resolved.activeEvent]);

  const bannerDismissed = resolved.activeEvent
    ? dismissedEvents.includes(resolved.activeEvent.id)
    : false;

  const value = useMemo<SeasonalContextValue>(
    () => ({
      activeSeason: resolved.activeSeason,
      activeEvent: resolved.activeEvent,
      detectedEvent: resolved.detectedEvent,
      persistedMode,
      source: resolved.source,
      isPreview: resolved.isPreview,
      motionPaused,
      osReducedMotion,
      bannerDismissed,
      setMode,
      previewEvent,
      resetToAuto,
      toggleMotion,
      dismissBanner,
    }),
    [
      resolved,
      persistedMode,
      motionPaused,
      osReducedMotion,
      bannerDismissed,
      setMode,
      previewEvent,
      resetToAuto,
      toggleMotion,
      dismissBanner,
    ],
  );

  return <SeasonalContext.Provider value={value}>{children}</SeasonalContext.Provider>;
}
