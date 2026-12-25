import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SEASONAL_EVENTS,
  getSeasonalEventById,
  resolveEventForSolarDate,
  parseSeasonUrlOverrides,
  resolveSeasonalState,
} from '../src/seasonal/events.ts';

describe('7 Vietnamese holiday windows & boundaries', () => {
  it('registers exactly 7 curated holidays in priority order', () => {
    assert.equal(SEASONAL_EVENTS.length, 7);
    assert.deepEqual(
      SEASONAL_EVENTS.map((e) => e.id),
      [
        'tet-nguyen-dan',
        'quoc-khanh',
        'trung-thu',
        'giai-phong-mien-nam',
        'gio-to-hung-vuong',
        'giang-sinh',
        'tet-duong-lich',
      ],
    );
    assert.equal(getSeasonalEventById('tet-nguyen-dan')?.id, 'tet-nguyen-dan');
    assert.equal(getSeasonalEventById('unknown'), null);
  });

  it('activates and deactivates every holiday accurately at boundaries in 2026', () => {
    // Tết Dương lịch: Dec 30 – Jan 2
    assert.equal(resolveEventForSolarDate({ year: 2025, month: 12, day: 29 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2025, month: 12, day: 30 })?.id, 'tet-duong-lich');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 1, day: 2 })?.id, 'tet-duong-lich');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 1, day: 3 }), null);

    // Tết Nguyên Đán 2026: Lunar 23/12/2025 (2026-02-10) – Lunar 10/01/2026 (2026-02-26)
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 2, day: 9 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 2, day: 10 })?.id, 'tet-nguyen-dan');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 2, day: 17 })?.id, 'tet-nguyen-dan');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 2, day: 26 })?.id, 'tet-nguyen-dan');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 2, day: 27 }), null);

    // Giỗ Tổ Hùng Vương 2026: Lunar 08–10/03 (2026-04-24 – 2026-04-26)
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 4, day: 23 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 4, day: 24 })?.id, 'gio-to-hung-vuong');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 4, day: 26 })?.id, 'gio-to-hung-vuong');

    // 30/4 – 1/5: Apr 27 – May 2
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 4, day: 27 })?.id, 'giai-phong-mien-nam');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 5, day: 2 })?.id, 'giai-phong-mien-nam');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 5, day: 3 }), null);

    // Quốc Khánh 2/9: Aug 29 – Sep 4
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 8, day: 28 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 8, day: 29 })?.id, 'quoc-khanh');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 4 })?.id, 'quoc-khanh');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 5 }), null);

    // Trung Thu 2026: Lunar 10–16/08 (2026-09-20 – 2026-09-26)
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 19 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 20 })?.id, 'trung-thu');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 25 })?.id, 'trung-thu');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 26 })?.id, 'trung-thu');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 9, day: 27 }), null);

    // Giáng Sinh: Dec 18 – Dec 26
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 12, day: 17 }), null);
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 12, day: 18 })?.id, 'giang-sinh');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 12, day: 25 })?.id, 'giang-sinh');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 12, day: 26 })?.id, 'giang-sinh');
    assert.equal(resolveEventForSolarDate({ year: 2026, month: 12, day: 27 }), null);
  });

  it('resolves priority cleanly when two holidays overlap (2023 Giỗ Tổ 29/4 overlaps 30/4 window)', () => {
    // 2023-04-29 is 10/3 Lunar (Giỗ Tổ) AND inside Apr 27 – May 2 (30/4 - 1/5).
    // Priority: giai-phong-mien-nam (4) > gio-to-hung-vuong (5)
    assert.equal(resolveEventForSolarDate({ year: 2023, month: 4, day: 29 })?.id, 'giai-phong-mien-nam');
  });
});

describe('URL overrides & 3-layer state precedence', () => {
  it('parses short aliases and ignores malformed query strings safely', () => {
    assert.equal(parseSeasonUrlOverrides('?season=tet').eventId, 'tet-nguyen-dan');
    assert.equal(parseSeasonUrlOverrides('?season=2-9').eventId, 'quoc-khanh');
    assert.equal(parseSeasonUrlOverrides('?season=trung-thu').eventId, 'trung-thu');
    assert.equal(parseSeasonUrlOverrides('?season=30-4').eventId, 'giai-phong-mien-nam');
    assert.equal(parseSeasonUrlOverrides('?season=gio-to').eventId, 'gio-to-hung-vuong');
    assert.equal(parseSeasonUrlOverrides('?season=noel').eventId, 'giang-sinh');
    assert.equal(parseSeasonUrlOverrides('?season=new-year').eventId, 'tet-duong-lich');
    assert.equal(parseSeasonUrlOverrides('?season=off').mode, 'off');
    assert.equal(parseSeasonUrlOverrides('?season=default').mode, 'off');
    assert.equal(parseSeasonUrlOverrides('?season=auto').mode, 'auto');
    assert.deepEqual(parseSeasonUrlOverrides('?season=unknown&date=bad-date'), {});
  });

  it('enforces urlOverride > sessionPreview > persistedPreference', () => {
    const christmasDate = new Date('2026-12-25T04:00:00Z'); // Dec 25 VN

    const autoState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'auto',
      sessionPreviewId: null,
    });
    assert.equal(autoState.activeSeason, 'giang-sinh');
    assert.equal(autoState.source, 'auto');
    assert.equal(autoState.isPreview, false);

    const offState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'off',
      sessionPreviewId: null,
    });
    assert.equal(offState.activeSeason, 'default');
    assert.equal(offState.detectedEvent?.id, 'giang-sinh');
    assert.equal(offState.source, 'off');

    const previewState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'off',
      sessionPreviewId: 'tet-nguyen-dan',
    });
    assert.equal(previewState.activeSeason, 'tet-nguyen-dan');
    assert.equal(previewState.source, 'preview');
    assert.equal(previewState.isPreview, true);

    const urlState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'auto',
      sessionPreviewId: 'tet-nguyen-dan',
      urlSearch: '?season=2-9',
    });
    assert.equal(urlState.activeSeason, 'quoc-khanh');
    assert.equal(urlState.source, 'url');
    assert.equal(urlState.isPreview, true);

    const dateSimState = resolveSeasonalState({
      now: new Date('2026-07-10T04:00:00Z'),
      persistedMode: 'auto',
      sessionPreviewId: null,
      urlSearch: '?date=2026-02-17',
    });
    assert.equal(dateSimState.activeSeason, 'tet-nguyen-dan');
    assert.equal(dateSimState.source, 'url');
    assert.equal(dateSimState.isPreview, true);

    // URL ?date takes precedence even when persistedMode is 'off' or a sessionPreview is active
    const dateOverridesOffAndPreview = resolveSeasonalState({
      now: new Date('2026-07-10T04:00:00Z'),
      persistedMode: 'off',
      sessionPreviewId: 'giang-sinh',
      urlSearch: '?date=2026-02-17',
    });
    assert.equal(dateOverridesOffAndPreview.activeSeason, 'tet-nguyen-dan');
    assert.equal(dateOverridesOffAndPreview.source, 'url');
    assert.equal(dateOverridesOffAndPreview.isPreview, true);
  });
});
