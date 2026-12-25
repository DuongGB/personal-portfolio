import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalEmblemIcon } from './motifs';

/**
 * In-flow frosted holiday greeting ribbon rendered at the top of Hero.
 * Scrolls away naturally so downstream recruiter sections retain full viewport height.
 */
export default function SeasonalBanner() {
  const { t } = useTranslation();
  const { activeEvent, isPreview, bannerDismissed, dismissBanner, resetToAuto } =
    useSeasonalTheme();

  if (!activeEvent || bannerDismissed) return null;

  return (
    <div className="mb-8 flex justify-start">
      <div
        role="status"
        aria-live="polite"
        className="relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-2xl border bg-[var(--bg-surface)]/92 pl-3.5 pr-1.5 py-1.5 text-xs sm:rounded-full sm:py-1 sm:text-[13px] font-medium shadow-xs backdrop-blur-md transition-colors"
        style={{
          borderColor: 'var(--season-banner-border)',
          color: 'var(--season-banner-text)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: 'var(--season-banner-bg)' }}
        />
        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--accent)]">
          <SeasonalEmblemIcon eventId={activeEvent.id} className="h-4 w-4" />
        </span>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="line-clamp-2 sm:truncate font-semibold leading-snug">
            {t(`seasonal.events.${activeEvent.id}.greeting`)}
          </span>

          {isPreview && (
            <button
              type="button"
              onClick={resetToAuto}
              className="inline-flex min-h-[28px] shrink-0 items-center rounded-full border border-current/25 px-2.5 py-0.5 text-[11px] font-semibold opacity-90 transition hover:opacity-100 active:scale-95"
            >
              {t('seasonal.previewTag')} · {t('seasonal.resetAuto')}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={dismissBanner}
          aria-label={t('seasonal.dismissBanner')}
          className="flex h-11 w-11 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full opacity-75 transition hover:bg-black/5 hover:opacity-100 active:scale-95 dark:hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
