import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Calendar, Check, Pause, Play, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEASONAL_EVENTS } from './events';
import { useSeasonalTheme } from './useSeasonalTheme';
import { SeasonalEmblemIcon } from './motifs';

interface SeasonalSwitcherProps {
  compact?: boolean;
}

/**
 * Option B compact seasonal control:
 * - Trigger: >= 44px mobile icon button / sleek pill on desktop
 * - Panel: Radix Dialog rendering as Cupertino top-right popover on desktop and iOS bottom sheet on mobile
 */
export default function SeasonalSwitcher({ compact = false }: SeasonalSwitcherProps) {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const {
    activeEvent,
    detectedEvent,
    source,
    motionPaused,
    osReducedMotion,
    setMode,
    previewEvent,
    toggleMotion,
  } = useSeasonalTheme();

  const isAutoSelected = source === 'auto';
  const isOffSelected = source === 'off' || (source === 'url' && !activeEvent);

  const triggerLabel = activeEvent
    ? t(`seasonal.events.${activeEvent.id}.shortLabel`)
    : isOffSelected
      ? t('seasonal.buttonOff')
      : t('seasonal.buttonAuto');

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t('seasonal.sheetTitle')}
          title={t('seasonal.sheetTitle')}
          style={
            activeEvent
              ? {
                  background: 'var(--season-banner-bg)',
                  borderColor: 'var(--season-banner-border)',
                  color: 'var(--season-banner-text)',
                }
              : undefined
          }
          className={
            compact
              ? 'relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] active:scale-95'
              : 'inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] active:scale-95'
          }
        >
          <span className="flex h-4 w-4 items-center justify-center text-[var(--accent)]">
            {activeEvent ? (
              <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
          </span>
          {!compact && <span className="max-w-[76px] truncate">{triggerLabel}</span>}
          {activeEvent && compact && (
            <span
              className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full ring-2 ring-[var(--bg-surface)]"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          )}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[140] bg-black/35 backdrop-blur-[2px] sm:bg-black/20" />
        <Dialog.Content
          className="fixed inset-x-0 bottom-0 z-[150] flex max-h-[85dvh] flex-col overflow-hidden rounded-t-[24px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl focus:outline-none sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-20 sm:w-[360px] sm:rounded-[20px]"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          {/* Mobile grab handle */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
          </div>

          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
            <div>
              <Dialog.Title className="text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                {t('seasonal.sheetTitle')}
              </Dialog.Title>
              <Dialog.Description className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {t('seasonal.sheetSubtitle')}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t('nav.closeMenu')}
                className="flex h-11 w-11 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* Body */}
          <div className="overflow-y-auto px-4 py-3.5 space-y-4">
            {/* Primary Modes: Auto vs Off */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMode('auto');
                  setOpen(false);
                }}
                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                  isAutoSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--accent)] border border-[var(--border-hairline)]">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--ink-primary)]">
                      {t('seasonal.modeAuto')}
                    </p>
                    <p className="truncate text-[11px] text-[var(--ink-secondary)]">
                      {detectedEvent
                        ? t('seasonal.modeAutoToday', {
                            event: t(`seasonal.events.${detectedEvent.id}.name`),
                          })
                        : t('seasonal.modeAutoNormalDay')}
                    </p>
                  </div>
                </div>
                {isAutoSelected && (
                  <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('off');
                  setOpen(false);
                }}
                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                  isOffSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--ink-primary)]">
                    {t('seasonal.modeOff')}
                  </p>
                  <p className="text-[11px] text-[var(--ink-secondary)]">
                    {t('seasonal.modeOffDesc')}
                  </p>
                </div>
                {isOffSelected && (
                  <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                )}
              </button>
            </div>

            {/* 7-Holiday Preview List */}
            <div>
              <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                {t('seasonal.previewHeading')}
              </p>
              <div className="space-y-1.5">
                {SEASONAL_EVENTS.map((event) => {
                  const isSelected = activeEvent?.id === event.id;
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => {
                        previewEvent(event.id);
                        setOpen(false);
                      }}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition active:scale-[0.99] ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-transparent hover:border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                          style={{ backgroundColor: event.swatchLight }}
                        >
                          <SeasonalEmblemIcon eventId={event.id} className="h-3.5 w-3.5" monochrome />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                            {t(`seasonal.events.${event.id}.name`)}
                          </p>
                          <p className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                            {t(`seasonal.events.${event.id}.dateLabel`)}
                          </p>
                        </div>
                      </div>
                      {isSelected && <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ambient Motion Toggle */}
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                role="switch"
                aria-checked={!motionPaused}
                disabled={osReducedMotion}
                onClick={toggleMotion}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-left transition hover:bg-[var(--bg-subtle)] disabled:opacity-55"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                    {motionPaused ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {t('seasonal.motionLabel')}
                    </p>
                    <p className="text-[11px] text-[var(--ink-secondary)]">
                      {t('seasonal.motionDesc')}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors ${
                    !motionPaused ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      !motionPaused ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
