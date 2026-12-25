# Portfolio UI/UX Redesign & Vietnamese Seasonal Theme System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Duong Nguyen's personal portfolio into a refined Cupertino Minimalist interface (Light & Dark, EN & VI, desktop/tablet/mobile with iOS-level polish) powered by an automatic Solar + Vietnamese Lunar seasonal theme engine covering 7 major Vietnamese holidays with a visitor preview/toggle control.

**Architecture:** Replace hardcoded Tailwind teal styling and repetitive double-bezel cards with semantic CSS custom properties driven by `.dark` and `data-season="<id|default>"` on `<html>`. A pure, dependency-free TypeScript Vietnamese Lunar Calendar and seasonal resolver (evaluated in `Asia/Ho_Chi_Minh`) feeds a 3-layer `SeasonalContext` (`urlOverride > sessionPreview > persistedPreference`) that renders an in-flow holiday greeting ribbon, Hero-scoped cultural SVG motifs & GPU-composited ambient particles, and a compact navbar switcher popover/bottom sheet.

**Tech Stack:** React 19, TypeScript 6, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-tooltip`), Lucide React, i18next / react-i18next, Node 24 native `node --test` (zero extra runtime dependencies).

**Spec:** `docs/superpowers/specs/2026-12-25-portfolio-redesign-vietnam-seasons-design.md`

---

## Global Constraints

- Stay strictly on existing runtime dependencies (`package.json`); add zero new runtime packages.
- Preserve all existing sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Services`, `Contact`, `Footer`), `AiChat`, `useGithubStats`, `useTheme`, and `EN`/`VI` `i18next` parity.
- Preserve existing client-side contact form behavior, `CV_URL`, `EMAIL`, `geminiService`, and `githubStatsService` without inventing a backend or fabricating project screenshots/claims.
- Enforce Cupertino Minimalist shape lock across the whole UI: `9999px` (pills/nav/filters/buttons), `20px` (top-level cards/modals/sheets/chat), `12px` (inputs/icon tiles/inner nodes; `8px` micro-tags); zero `.bezel-outer`/`.bezel-inner` nesting, zero emoji in UI chrome, zero gradient-clipped section headings, zero violet/indigo accents.
- Meet WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` large text & UI controls) across all 8 themes (`default` + 7 holidays) in both Light and Dark modes.
- Guarantee `>= 44px` interactive touch targets on mobile and zero horizontal overflow down to `320px`.
- Ambient seasonal animations must stay Hero-scoped (`SeasonalDecorLayer` inside `#home`), animate `transform`/`opacity` only, cap at `<= 16` elements, use `pointer-events: none` + `aria-hidden="true"`, and pause automatically via `IntersectionObserver`, `document.hidden`, `prefers-reduced-motion: reduce`, or user pause toggle.
- Fix only verified existing typos: `"AI Ingration"` → `"AI Integration"`, `"AVAILIBLE"` → `"AVAILABLE"`, `"kỸ SƯ PHÂN MỀM"` → `"KỸ SƯ PHẦN MỀM"`, `"tel:+0356309561"` → `"tel:+84356309561"`.
- Node 24 executes `.ts` unit tests directly (`node --test ...`) with `allowImportingTsExtensions: true` and `erasableSyntaxOnly: true`; pure logic modules tested by Node must use explicit relative `.ts` extensions for sibling imports (compatible with both Vite 8 and Node 24).

## Review Focus

1. **Lunar leap months (`tháng nhuận`) falsely triggering holidays twice:** A leap 3rd or 8th lunar month must NOT match Giỗ Tổ (`08–10/03`) or Trung Thu (`10–16/08`). Pinned by unit tests in Task 1 and Task 2.
2. **Visitor timezone vs. Vietnam Standard Time (`Asia/Ho_Chi_Minh`):** Global recruiters in UTC-8/UTC+0 must see Vietnam's actual holiday date, never off-by-one from their browser clock. Pinned by unit tests in Task 1 and Task 2.
3. **Malformed URL query overrides (`?date=invalid`, `?season=garbage`) or blocked `localStorage`/`sessionStorage`:** Must never throw or blank out styling; must degrade gracefully to live `auto` mode. Pinned by unit tests in Task 2 and defensive storage helpers in Task 4.
4. **WCAG AA contrast regressions across 16 theme combinations (8 themes × Light/Dark):** Every accent, accent-on, banner text, and ink token pair must pass mathematical contrast verification. Pinned by `tests/themeContrast.test.ts` in Task 3.
5. **Mobile `320px` horizontal overflow and `< 44px` touch targets:** Navbar, filter pills, bottom sheets, and dismiss controls must never overflow `320px` or shrink below `44px` on mobile. Pinned by live browser verification at `320×568` and `390×844` in Task 8.

---

## File Structure

### New Files
- `src/utils/lunarCalendar.ts` — Pure Vietnamese solar-to-lunar converter (Hồ Ngọc Đức UTC+7 algorithm), Vietnam timezone date extraction, and solar/lunar range helpers.
- `src/seasonal/types.ts` — TypeScript contracts for seasonal events, modes, overrides, and context state.
- `src/seasonal/events.ts` — Curated 7-holiday registry, priority resolver, URL parameter parser, and 3-layer state resolver.
- `src/seasonal/SeasonalContext.tsx` — `SeasonalProvider` and `useSeasonalTheme` hook syncing `document.documentElement` attributes, `theme-color`, `localStorage`/`sessionStorage`, and `prefers-reduced-motion`.
- `src/seasonal/motifs.tsx` — Minimalist fine-line cultural SVG corner illustrations, subtle hero background patterns, and 16px emblem icons for all 7 Vietnamese holidays.
- `src/seasonal/SeasonalBanner.tsx` — In-flow frosted holiday greeting ribbon rendered at the top of Hero with dismiss and preview indicator.
- `src/seasonal/SeasonalDecorLayer.tsx` — Hero-scoped SVG + `<= 16` GPU-animated particle layer with `IntersectionObserver` and `visibilitychange` auto-pause.
- `src/seasonal/SeasonalSwitcher.tsx` — Option B navbar trigger + accessible Radix Dialog/Popover (desktop popover, mobile iOS bottom sheet) for Auto / Off / 7-Holiday Preview / Motion toggle.
- `src/components/ProjectTopologyPreview.tsx` — Honest minimalist architecture flow schematic rendered at the top of each project card.
- `tests/lunarCalendar.test.ts` — Unit tests for Vietnamese lunar conversion, leap months, and Vietnam timezone date extraction.
- `tests/seasonalResolver.test.ts` — Unit tests for all 7 holiday ranges, year boundaries, priority overlap, malformed URL params, and 3-layer state precedence.
- `tests/themeContrast.test.ts` — Unit tests parsing `src/index.css` token blocks to mathematically verify WCAG AA contrast across all 16 Light/Dark seasonal combinations.

### Modified Files
- `.gitignore` — Ignore `.superpowers/`.
- `index.html` — Streamline Google Fonts (`Plus Jakarta Sans` + `JetBrains Mono`), light/dark `theme-color` meta defaults.
- `src/index.css` — Cupertino Minimalist semantic tokens (`default` + 7 `data-season` palettes for Light/Dark), hairline utility helpers, GPU particle animations, `prefers-reduced-motion` rules.
- `src/locales/en.json` & `src/locales/vi.json` — Fix typos; add full bilingual `seasonal.*` strings.
- `src/App.tsx` — Wrap with `SeasonalProvider`; clean semantic canvas & skeleton loader.
- `src/components/Navbar.tsx` & `src/components/LanguageSwitcher.tsx` — Frosted Cupertino header, desktop `layoutId` active indicator, `SeasonalSwitcher` integration, 320px-safe mobile bar + frosted mobile drawer.
- `src/components/SectionHeader.tsx` — Clean editorial typography without radar pulses or gradient-clipped text.
- `src/components/Hero.tsx` — Editorial Cupertino Hero hosting in-flow `SeasonalBanner`, Hero-scoped `SeasonalDecorLayer`, single cohesive load entrance, fixed typo, clean Engineer Snapshot Card.
- `src/components/About.tsx`, `src/components/Skills.tsx`, `src/components/Projects.tsx` — Hairline Bento redesign, emoji removal, `ProjectTopologyPreview`, `@radix-ui/react-dialog` responsive modal/bottom sheet.
- `src/components/Experience.tsx`, `src/components/Services.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`, `src/components/AiChat.tsx` — Cupertino hairline harmonization, `tel:+84356309561` fix, semantic accent inheritance across all seasonal themes.

---

### Task 1: Vietnamese Lunar Calendar Engine & Timezone Utilities

**Files:**
- Modify: `.gitignore`
- Create: `src/utils/lunarCalendar.ts`
- Test: `tests/lunarCalendar.test.ts`

**Interfaces:**
- Consumes: standard ES2023 `Intl.DateTimeFormat` (`Asia/Ho_Chi_Minh`)
- Produces (`src/utils/lunarCalendar.ts`):
  - `export interface SolarDateParts { year: number; month: number; day: number }`
  - `export interface LunarDateParts { lunarYear: number; lunarMonth: number; lunarDay: number; isLeapMonth: boolean }`
  - `export function getVietnamSolarDate(date?: Date): SolarDateParts`
  - `export function parseIsoDateString(value: string | null | undefined): SolarDateParts | null`
  - `export function solarToLunar(year: number, month: number, day: number, timeZoneOffsetHours?: number): LunarDateParts`
  - `export function isWithinSolarRange(date: SolarDateParts, start: { month: number; day: number }, end: { month: number; day: number }): boolean`
  - `export function isWithinLunarRange(lunar: LunarDateParts, start: { month: number; day: number }, end: { month: number; day: number }): boolean`

- [ ] **Step 1: Add `.superpowers/` to `.gitignore`**

Append `.superpowers/` under a comment `# Local brainstorming mockups` in `.gitignore`.

- [ ] **Step 2: Write the failing lunar calendar unit tests in `tests/lunarCalendar.test.ts`**

```ts
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getVietnamSolarDate,
  parseIsoDateString,
  solarToLunar,
  isWithinSolarRange,
  isWithinLunarRange,
} from '../src/utils/lunarCalendar.ts';

describe('Vietnam solar date & ISO parsing', () => {
  it('converts UTC timestamp to Asia/Ho_Chi_Minh date (UTC+7 crossing midnight)', () => {
    // 2026-09-01 18:30 UTC is 2026-09-02 01:30 in Vietnam (National Day)
    const result = getVietnamSolarDate(new Date('2026-09-01T18:30:00Z'));
    assert.deepEqual(result, { year: 2026, month: 9, day: 2 });
  });

  it('validates strict YYYY-MM-DD and rejects invalid calendar dates', () => {
    assert.deepEqual(parseIsoDateString('2026-02-17'), { year: 2026, month: 2, day: 17 });
    assert.equal(parseIsoDateString('2026-02-30'), null);
    assert.equal(parseIsoDateString('not-a-date'), null);
    assert.equal(parseIsoDateString(null), null);
  });
});

describe('Vietnamese Lunar Calendar conversion (UTC+7)', () => {
  it('matches official Tết Nguyên Đán Mùng 1 dates from 2025 to 2030', () => {
    const tetDates: Array<[number, number, number, number]> = [
      [2025, 1, 29, 2025],
      [2026, 2, 17, 2026],
      [2027, 2, 6, 2027],
      [2028, 1, 26, 2028],
      [2029, 2, 13, 2029],
      [2030, 2, 3, 2030],
    ];
    for (const [y, m, d, expectedLunarYear] of tetDates) {
      assert.deepEqual(solarToLunar(y, m, d), {
        lunarYear: expectedLunarYear,
        lunarMonth: 1,
        lunarDay: 1,
        isLeapMonth: false,
      });
    }
  });

  it('matches Giỗ Tổ Hùng Vương (10/3 Lunar) and Trung Thu (15/8 Lunar) in 2026', () => {
    assert.deepEqual(solarToLunar(2026, 4, 26), {
      lunarYear: 2026,
      lunarMonth: 3,
      lunarDay: 10,
      isLeapMonth: false,
    });
    assert.deepEqual(solarToLunar(2026, 9, 25), {
      lunarYear: 2026,
      lunarMonth: 8,
      lunarDay: 15,
      isLeapMonth: false,
    });
  });

  it('detects Vietnamese leap month 6 in 2025 and rejects leap months in lunar holiday range check', () => {
    // 2025-07-25 is 1/6 Nhuận (leap month 6) in Vietnam lunar calendar
    const leap = solarToLunar(2025, 7, 25);
    assert.equal(leap.lunarMonth, 6);
    assert.equal(leap.lunarDay, 1);
    assert.equal(leap.isLeapMonth, true);

    // Leap month must never match regular holiday range (e.g. leap month 8 must not trigger Trung Thu)
    assert.equal(
      isWithinLunarRange(
        { lunarYear: 2052, lunarMonth: 8, lunarDay: 15, isLeapMonth: true },
        { month: 8, day: 10 },
        { month: 8, day: 16 },
      ),
      false,
    );
  });

  it('handles year-crossing solar and lunar ranges accurately', () => {
    assert.equal(isWithinSolarRange({ year: 2026, month: 12, day: 31 }, { month: 12, day: 30 }, { month: 1, day: 2 }), true);
    assert.equal(isWithinSolarRange({ year: 2027, month: 1, day: 2 }, { month: 12, day: 30 }, { month: 1, day: 2 }), true);
    assert.equal(isWithinSolarRange({ year: 2027, month: 1, day: 3 }, { month: 12, day: 30 }, { month: 1, day: 2 }), false);

    assert.equal(
      isWithinLunarRange({ lunarYear: 2025, lunarMonth: 12, lunarDay: 23, isLeapMonth: false }, { month: 12, day: 23 }, { month: 1, day: 10 }),
      true,
    );
    assert.equal(
      isWithinLunarRange({ lunarYear: 2026, lunarMonth: 1, lunarDay: 10, isLeapMonth: false }, { month: 12, day: 23 }, { month: 1, day: 10 }),
      true,
    );
    assert.equal(
      isWithinLunarRange({ lunarYear: 2026, lunarMonth: 1, lunarDay: 11, isLeapMonth: false }, { month: 12, day: 23 }, { month: 1, day: 10 }),
      false,
    );
  });
});
```

- [ ] **Step 3: Run tests to verify failure**

Run: `node --test tests/lunarCalendar.test.ts`
Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `../src/utils/lunarCalendar.ts`).

- [ ] **Step 4: Implement `src/utils/lunarCalendar.ts`**

Implement Hồ Ngọc Đức's standard Vietnamese astronomical calendar conversion (Julian Day Number `jdFromDate`, New Moon `getNewMoonDay`, Sun Longitude `getSunLongitude`, Lunar Month 11 `getLunarMonth11`, Leap Month Offset `getLeapMonthOffset`, and `solarToLunar` defaulting `timeZoneOffsetHours = 7`). Implement `getVietnamSolarDate` using `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' })`, `parseIsoDateString` validating round-trip Gregorian calendar rollover (rejecting `2026-02-30`), and `isWithinSolarRange` / `isWithinLunarRange` (normalizing `(month * 100 + day)` with wrap-around support when `start > end`, and returning `false` when `lunar.isLeapMonth === true`).

- [ ] **Step 5: Run tests and TypeScript check to verify pass**

Run: `node --test tests/lunarCalendar.test.ts; npx tsc --noEmit`
Expected: All tests PASS and `tsc` exits with code 0.

---

### Task 2: 7-Holiday Registry, Event Resolver & 3-Layer State Logic

**Files:**
- Create: `src/seasonal/types.ts`
- Create: `src/seasonal/events.ts`
- Test: `tests/seasonalResolver.test.ts`

**Interfaces:**
- Consumes (`src/utils/lunarCalendar.ts`): `SolarDateParts`, `LunarDateParts`, `getVietnamSolarDate`, `parseIsoDateString`, `solarToLunar`, `isWithinSolarRange`, `isWithinLunarRange`
- Produces (`src/seasonal/types.ts`):
  - `export type SeasonalEventId = 'tet-nguyen-dan' | 'quoc-khanh' | 'trung-thu' | 'giai-phong-mien-nam' | 'gio-to-hung-vuong' | 'giang-sinh' | 'tet-duong-lich'`
  - `export type ActiveSeasonKey = 'default' | SeasonalEventId`
  - `export type PersistedSeasonalMode = 'auto' | 'off'`
  - `export type SeasonalMotionPreference = 'auto' | 'paused'`
  - `export interface SeasonalEventConfig { id: SeasonalEventId; priority: number; calendar: 'solar' | 'lunar'; start: { month: number; day: number }; end: { month: number; day: number }; aliases: readonly string[]; swatchLight: string; swatchDark: string; secondaryLight: string; secondaryDark: string; themeColorLight: string; themeColorDark: string }`
  - `export interface SeasonalUrlOverride { mode?: 'auto' | 'off'; eventId?: SeasonalEventId; simulatedDate?: SolarDateParts }`
  - `export interface ResolvedSeasonalState { activeSeason: ActiveSeasonKey; activeEvent: SeasonalEventConfig | null; detectedEvent: SeasonalEventConfig | null; source: 'url' | 'preview' | 'auto' | 'off'; isPreview: boolean; effectiveDate: SolarDateParts }`
- Produces (`src/seasonal/events.ts`):
  - `export const SEASONAL_EVENTS: readonly SeasonalEventConfig[]` (ordered by priority 1..7 from spec section 5.3)
  - `export function getSeasonalEventById(id: string | null | undefined): SeasonalEventConfig | null`
  - `export function resolveEventForSolarDate(date: SolarDateParts): SeasonalEventConfig | null`
  - `export function parseSeasonUrlOverrides(search: string): SeasonalUrlOverride`
  - `export function resolveSeasonalState(params: { now?: Date; persistedMode: PersistedSeasonalMode; sessionPreviewId: SeasonalEventId | null; urlSearch?: string }): ResolvedSeasonalState`

- [ ] **Step 1: Write failing tests in `tests/seasonalResolver.test.ts`**

```ts
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SEASONAL_EVENTS,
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

  it('resolves priority cleanly when two holidays overlap (e.g. 2023 Giỗ Tổ 29/4 overlaps 30/4 window)', () => {
    // 2023-04-29 is 10/3 Lunar (Giỗ Tổ) AND inside Apr 27 – May 2 (30/4 - 1/5).
    // Priority: giai-phong-mien-nam (4) > gio-to-hung-vuong (5)
    assert.equal(resolveEventForSolarDate({ year: 2023, month: 4, day: 29 })?.id, 'giai-phong-mien-nam');
  });
});

describe('URL overrides & 3-layer state precedence', () => {
  it('parses short aliases and ignores malformed query strings safely', () => {
    assert.equal(parseSeasonUrlOverrides('?season=tet').eventId, 'tet-nguyen-dan');
    assert.equal(parseSeasonUrlOverrides('?season=2-9').eventId, 'quoc-khanh');
    assert.equal(parseSeasonUrlOverrides('?season=noel').eventId, 'giang-sinh');
    assert.equal(parseSeasonUrlOverrides('?season=off').mode, 'off');
    assert.equal(parseSeasonUrlOverrides('?season=default').mode, 'off');
    assert.deepEqual(parseSeasonUrlOverrides('?season=unknown&date=bad-date'), {});
  });

  it('enforces urlOverride > sessionPreview > persistedPreference', () => {
    const christmasDate = new Date('2026-12-25T04:00:00Z'); // Dec 25 VN

    // Auto detects Christmas
    const autoState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'auto',
      sessionPreviewId: null,
    });
    assert.equal(autoState.activeSeason, 'giang-sinh');
    assert.equal(autoState.source, 'auto');
    assert.equal(autoState.isPreview, false);

    // Persisted 'off' disables decorations on Christmas
    const offState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'off',
      sessionPreviewId: null,
    });
    assert.equal(offState.activeSeason, 'default');
    assert.equal(offState.detectedEvent?.id, 'giang-sinh');
    assert.equal(offState.source, 'off');

    // Session preview overrides persisted 'off' or 'auto'
    const previewState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'off',
      sessionPreviewId: 'tet-nguyen-dan',
    });
    assert.equal(previewState.activeSeason, 'tet-nguyen-dan');
    assert.equal(previewState.source, 'preview');
    assert.equal(previewState.isPreview, true);

    // URL ?season overrides session preview
    const urlState = resolveSeasonalState({
      now: christmasDate,
      persistedMode: 'auto',
      sessionPreviewId: 'tet-nguyen-dan',
      urlSearch: '?season=2-9',
    });
    assert.equal(urlState.activeSeason, 'quoc-khanh');
    assert.equal(urlState.source, 'url');
    assert.equal(urlState.isPreview, true);

    // URL ?date simulates real auto-detection for that date
    const dateSimState = resolveSeasonalState({
      now: new Date('2026-07-10T04:00:00Z'),
      persistedMode: 'auto',
      sessionPreviewId: null,
      urlSearch: '?date=2026-02-17',
    });
    assert.equal(dateSimState.activeSeason, 'tet-nguyen-dan');
    assert.equal(dateSimState.source, 'auto');
  });
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test tests/seasonalResolver.test.ts`
Expected: FAIL (`ERR_MODULE_NOT_FOUND`).

- [ ] **Step 3: Create `src/seasonal/types.ts` and implement `src/seasonal/events.ts`**

Define all types from Interfaces in `src/seasonal/types.ts`. In `src/seasonal/events.ts`, register the 7 holidays with exact date ranges, priority order `1..7`, URL aliases (`tet`, `2-9`, `trung-thu`, `30-4`, `gio-to`, `noel`, `new-year`, plus full IDs), and WCAG-verified swatch hex values from Spec section 5.3. Import sibling modules using `.ts` extension (`import type { ... } from './types.ts'` and `from '../utils/lunarCalendar.ts'`) so Node 24 tests run natively.

- [ ] **Step 4: Run both test suites and TypeScript check**

Run: `node --test tests/lunarCalendar.test.ts tests/seasonalResolver.test.ts; npx tsc --noEmit`
Expected: All tests PASS and `tsc` exits with code 0.

---

### Task 3: Cupertino Minimalist Token System, 16-Theme CSS & Bilingual Locales

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`
- Modify: `src/locales/en.json`
- Modify: `src/locales/vi.json`
- Test: `tests/themeContrast.test.ts`

**Interfaces:**
- Consumes: `ActiveSeasonKey` (`default` + 7 `SeasonalEventId` values)
- Produces (`src/index.css`):
  - Root CSS custom properties on `:root` (Light) and `.dark` (Dark), overridden per `html[data-season="<id>"]` and `html.dark[data-season="<id>"]`:
    - Surfaces: `--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--bg-glass`, `--border-hairline`, `--border-strong`
    - Ink: `--ink-primary`, `--ink-secondary`, `--ink-muted`
    - Accent & Seasonal: `--accent`, `--accent-hover`, `--accent-soft`, `--accent-on`, `--season-secondary`, `--season-banner-bg`, `--season-banner-border`, `--season-banner-text`, `--season-glow`
  - Utility classes: `.surface-card`, `.surface-glass`, `.hairline-border`, `.font-mono-tech`, `.seasonal-particle` (GPU keyframes for drift, fall, rise, twinkle), plus `@media (prefers-reduced-motion: reduce)` and `html[data-seasonal-motion="paused"]` pause rules.
- Produces (`src/locales/en.json`, `src/locales/vi.json`):
  - Fixed typos (`hero.console.status: "AVAILABLE"` in EN, `hero.console.title: "KỸ SƯ PHẦN MỀM"` in VI).
  - New `seasonal` namespace with keys: `buttonAuto`, `buttonOff`, `previewTag`, `resetAuto`, `sheetTitle`, `sheetSubtitle`, `modeAuto`, `modeAutoToday`, `modeAutoNormalDay`, `modeOff`, `modeOffDesc`, `previewHeading`, `motionLabel`, `motionDesc`, `dismissBanner`, and `events.<id>.{name, shortLabel, dateLabel, greeting}` for all 7 IDs.

- [ ] **Step 1: Write failing WCAG AA contrast & locale parity test in `tests/themeContrast.test.ts`**

Test parses `src/index.css` to extract hex tokens for `:root`, `.dark`, and every `[data-season="..."]` / `.dark[data-season="..."]` block (16 blocks total) and verifies:
- `--ink-primary` on `--bg-canvas` and `--bg-surface` >= `7.0:1`
- `--ink-secondary` on `--bg-canvas` and `--bg-surface` >= `4.5:1`
- `--accent` on `--bg-canvas` and `--bg-surface` >= `4.5:1` (body text & links)
- `--accent-on` on `--accent` >= `4.5:1` (primary pill button text)
- `--season-banner-text` on `--bg-surface` >= `4.5:1`
And verifies every key in `en.json` under `seasonal` exists in `vi.json` with non-empty strings, and confirms `"AVAILIBLE"` and `"kỸ SƯ PHÂN MỀM"` no longer exist.

- [ ] **Step 2: Run test to verify failure**

Run: `node --test tests/themeContrast.test.ts`
Expected: FAIL (tokens and `seasonal` locale namespace not yet defined).

- [ ] **Step 3: Update `index.html`, `src/index.css`, `src/locales/en.json`, and `src/locales/vi.json`**

- In `index.html`: keep `Plus Jakarta Sans` (400–800) and `JetBrains Mono` (400–600), drop unused `Outfit`, update `<meta name="theme-color">` with light `#FAF9F6` and dark `#0A0A0C` media tags.
- In `src/index.css`: define all Cupertino Minimalist neutral tokens (`#FAF9F6` / `#0A0A0C`), Default accent (`#0F766E` / `#2DD4BF`), and all 7 Vietnamese holiday palettes (Light & Dark) using 6-digit hex values for `--bg-canvas`, `--bg-surface`, `--ink-primary`, `--ink-secondary`, `--accent`, `--accent-on`, and `--season-banner-text` (so `tests/themeContrast.test.ts` parses them deterministically) tuned so every single pair passes `>= 4.5:1` WCAG AA contrast (note: for Dark mode warm accents where `#F5C451` / `#4ADE80` / `#F87171` / `#FB923C` / `#FBBF24` are used as primary CTA backgrounds, pair with `--accent-on: #0A0A0C` for `> 7:1` contrast!). Remove `.bezel-outer`, `.bezel-inner`, `.radar-dot`, `.tech-grid-pattern`, and `.mesh-ambient-*`. Add clean GPU-only `@keyframes seasonal-fall`, `seasonal-rise`, `seasonal-twinkle`, and `prefers-reduced-motion` / `data-seasonal-motion="paused"` overrides.
- In `src/locales/en.json` and `src/locales/vi.json`: fix typos and add complete, refined bilingual Vietnamese & English copy for all 7 holidays and switcher UI.

- [ ] **Step 4: Run contrast + locale test and build check**

Run: `node --test tests/themeContrast.test.ts; npm run build`
Expected: All contrast and locale assertions PASS; `vite build` succeeds.

---

### Task 4: Seasonal Context Provider & All Seasonal UI Components

**Files:**
- Create: `src/seasonal/SeasonalContext.tsx`
- Create: `src/seasonal/motifs.tsx`
- Create: `src/seasonal/SeasonalBanner.tsx`
- Create: `src/seasonal/SeasonalDecorLayer.tsx`
- Create: `src/seasonal/SeasonalSwitcher.tsx`

**Interfaces:**
- Consumes: `src/seasonal/types.ts`, `src/seasonal/events.ts`, `react-i18next`, `@radix-ui/react-dialog`, `lucide-react`
- Produces:
  - `SeasonalProvider({ children }: { children: React.ReactNode })`
  - `useSeasonalTheme(): { activeSeason: ActiveSeasonKey; activeEvent: SeasonalEventConfig | null; detectedEvent: SeasonalEventConfig | null; persistedMode: PersistedSeasonalMode; source: 'url' | 'preview' | 'auto' | 'off'; isPreview: boolean; motionPaused: boolean; bannerDismissed: boolean; setMode: (mode: PersistedSeasonalMode) => void; previewEvent: (id: SeasonalEventId) => void; resetToAuto: () => void; toggleMotion: () => void; dismissBanner: () => void }`
  - `SeasonalBanner()` — in-flow holiday ribbon (`returns null` when `activeEvent === null || bannerDismissed`)
  - `SeasonalDecorLayer({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> })` — Hero-scoped SVG artwork + backdrop pattern + `<= 16` GPU-animated particles (`returns null` when `activeEvent === null`)
  - `SeasonalSwitcher({ variant?: 'compact' | 'inline' })` — Navbar button + accessible Radix Dialog (positioned as clean popover on desktop `>= 640px`, iOS bottom sheet on mobile `< 640px`)

- [ ] **Step 1: Implement `src/seasonal/SeasonalContext.tsx`**

Implement defensive `safeStorage` wrappers around `localStorage` and `sessionStorage` (catching `SecurityError` in private browsing), initialize 3-layer state via `resolveSeasonalState`, sync `document.documentElement.dataset.season` and `document.documentElement.dataset.seasonalMotion`, update `<meta name="theme-color">` dynamically when dark mode or season changes, and subscribe to `window.matchMedia('(prefers-reduced-motion: reduce)')` so OS reduced-motion automatically pauses ambient animations. Banner dismissal tracks per-event IDs in `sessionStorage` (`seasonal-dismissed-events`).

- [ ] **Step 2: Implement `src/seasonal/motifs.tsx`**

Author clean, refined, minimalist SVG vector components for all 7 events (no emoji, clean strokes and tasteful fills matching each holiday's cultural identity):
- `SeasonalEmblemIcon({ eventId, className })` — crisp `16px` monochrome/accent icon for the banner, switcher list, and footer.
- `SeasonalHeroArtwork({ eventId })` — fine-line cultural corner illustration & subtle hero background pattern (Tết: apricot/hoa mai & peach/hoa đào branch + faint window lattice; Quốc Khánh: 5-point golden star geometric emblem; Trung Thu: soft full moon & hanging star lantern; 30/4–1/5: minimalist peace dove & star; Giỗ Tổ: concentric Đông Sơn bronze drum lines; Giáng Sinh: minimalist evergreen & geometric snowflakes; Tết Dương lịch: clean geometric starburst).

- [ ] **Step 3: Implement `src/seasonal/SeasonalBanner.tsx` and `src/seasonal/SeasonalDecorLayer.tsx`**

- `SeasonalBanner`: single-line frosted pill/bar rendered in-flow inside Hero top container; shows `SeasonalEmblemIcon`, localized holiday greeting, subtle `"Preview"` badge with quick `"Auto"` reset link if `isPreview === true`, and accessible `min-h-[36px] min-w-[36px]` (with `44px` mobile hit area) close button (`aria-label={t('seasonal.dismissBanner')}`).
- `SeasonalDecorLayer`: renders strictly inside `#home` (`position: absolute; inset: 0; overflow: hidden; pointer-events: none; aria-hidden="true"`). Uses `IntersectionObserver` on `containerRef` and `document.addEventListener('visibilitychange', ...)` to toggle a local paused state (`data-paused`) whenever Hero scrolls out of view or the tab is backgrounded. Deterministic seed-based particle positions (no hydration mismatch or random flicker on re-render), strictly `<= 14` lightweight elements using `transform` + `opacity` CSS keyframes only.

- [ ] **Step 4: Implement `src/seasonal/SeasonalSwitcher.tsx`**

Build trigger button (`min-h-[44px] min-w-[44px]` on mobile, compact `h-9` pill on desktop) showing subtle color dot/emblem + short active season tag on desktop. Opening uses `@radix-ui/react-dialog` (`Dialog.Root`, `Dialog.Portal`, `Dialog.Overlay`, `Dialog.Content`) styled as an anchored sleek top-right popover on desktop (`sm:top-20 sm:right-6 sm:w-80 sm:rounded-[20px]`) and an iOS bottom sheet (`inset-x-0 bottom-0 rounded-t-[24px] pb-[max(1.25rem,env(safe-area-inset-bottom))]`) on mobile `< 640px`. Contains: Auto button (showing detected holiday or normal day), Off/Default button, 7-holiday preview grid with live color swatches & date ranges, and Ambient Motion toggle switch (`role="switch"`, `aria-checked`).

- [ ] **Step 5: Run TypeScript build and ESLint verification**

Run: `npm run build; npm run lint`
Expected: Zero TypeScript errors, zero ESLint errors.

---

### Task 5: App Shell, Cupertino Navbar, Mobile Drawer & Editorial Hero

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/LanguageSwitcher.tsx`
- Modify: `src/components/SectionHeader.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: `SeasonalProvider`, `useSeasonalTheme`, `SeasonalBanner`, `SeasonalDecorLayer`, `SeasonalSwitcher`, `useTheme`, `useScrollSpy`, `framer-motion`
- Produces: Redesigned `App`, `Navbar`, `LanguageSwitcher`, `SectionHeader`, `Hero` conforming to Cupertino Minimalist spec.

- [ ] **Step 0: Generate and inspect straight-on UI visual target (Uizze image-first workflow)**

Before editing UI sections, invoke `image-generator` to create a straight-on desktop (`1440×900`) visual reference of the Cupertino Minimalist Hero + Tết Nguyên Đán ribbon/corner blossom aesthetic (saved to the session artifact directory, never into `public/`). Inspect the generated target for hierarchy, spacing, typography, and legibility before implementing Tasks 5–7.

- [ ] **Step 1: Update `src/App.tsx`**

Wrap application root in `<SeasonalProvider>`. Set outer wrapper to `min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] font-sans antialiased`. Replace `SectionLoader` double-bezel pulse with a clean single-layer hairline skeleton card (`rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]`).

- [ ] **Step 2: Redesign `src/components/Navbar.tsx` and `src/components/LanguageSwitcher.tsx`**

- `Navbar`: Frosted Cupertino glass bar (`surface-glass`, `max-w-6xl`, centered pill on `sm+`, sleek full-width safe-area bar on `< sm`).
  - Desktop (`>= md`): Brand (`DN` + `Duong.dev`) | Clean nav links with Framer Motion `layoutId="nav-active"` subtle pill | Right utility cluster: `SeasonalSwitcher` + `LanguageSwitcher` + Light/Dark toggle + `Download CV` primary pill.
  - Mobile (`< md`): Strictly 3 elements in top bar — Brand (`DN` + `Duong.dev`), `SeasonalSwitcher` (`44×44px`), and Hamburger toggle (`44×44px`) — guaranteeing zero overflow at `320px`.
  - Mobile Menu Sheet (Radix Dialog or animated frosted sheet): Full-width `44px` Language (`EN`/`VI`) and Appearance (`Light`/`Dark`) segmented rows at the top, followed by `44px`-tall nav links with active dot and full-width `Download CV` pill.
- `LanguageSwitcher`: Accept optional `size?: 'compact' | 'full'` prop so it renders sleek in desktop navbar and full-width `h-11` (`44px`) segmented control inside mobile drawer.

- [ ] **Step 3: Redesign `src/components/SectionHeader.tsx`**

Remove pulsing `.radar-dot` and gradient-clipped heading text. Render clean uppercase tracked mono/sans eyebrow (`text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]`), crisp solid `h2` (`text-[var(--ink-primary)]`) with optional `titleAccent` styled cleanly in `text-[var(--accent)]`, and calm `max-w-[62ch]` description (`text-[var(--ink-secondary)]`).

- [ ] **Step 4: Redesign `src/components/Hero.tsx`**

- Mount `containerRef` on `<section id="home">` and render `<SeasonalDecorLayer containerRef={containerRef} />` strictly inside Hero's background layer.
- Place `<SeasonalBanner />` in-flow at the top of the Hero container right below navbar clearance (`pt-24 sm:pt-28`).
- Left narrative column: Calm status pill (single static indicator dot) → crisp solid H1 `Duong Nguyen` → clean role line → 2-sentence value prop → Primary pill (`View Projects`, `bg-[var(--accent)] text-[var(--accent-on)]`) + Secondary hairline pill (`Download CV`) + subtle `Email Me` link + `44px` social links.
- Right column: Single-layer hairline **Engineer Snapshot Card** (`rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]`) with avatar `avt.jpg`, HCMC location, IUH education, and 4 clean architecture nodes — fixing `"AI Ingration"` → `"AI Integration"`.
- Wrap hero entrance in a single calm Framer Motion animation (`initial={{ opacity: 0, y: 10 }}`, `animate={{ opacity: 1, y: 0 }}`, `duration: 0.32`, easing `[0.23, 1, 0.32, 1]`, disabled under `useReducedMotion()`).

- [ ] **Step 5: Run TypeScript build and ESLint verification**

Run: `npm run build; npm run lint`
Expected: Zero errors and clean bundle output.

---

### Task 6: About, Skills & Projects (with Architecture Topology Previews & Radix Sheet)

**Files:**
- Modify: `src/components/About.tsx`
- Modify: `src/components/Skills.tsx`
- Create: `src/components/ProjectTopologyPreview.tsx`
- Modify: `src/components/Projects.tsx`

**Interfaces:**
- Consumes: `SectionHeader`, `useGithubStats`, `SKILLS`, `getProjects`, `CV_URL`, `@radix-ui/react-dialog`
- Produces:
  - `ProjectTopologyPreview({ projectId }: { projectId: string })` — renders a clean, responsive 3-stage SVG/HTML architecture schematic matching each real project in `src/utils/data.ts` (`id: '1'..'6'`) with hairline nodes and `--accent` signal connectors.

- [ ] **Step 1: Redesign `src/components/About.tsx`**

Replace all `.bezel-outer`/`.bezel-inner` cards with clean single-layer hairline Bento cards (`rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]`). Remove `💡` emoji from the philosophy quote and style it with a crisp `border-l-2 border-[var(--accent)] pl-4` editorial pull-quote. Render GitHub/experience metrics with `tabular-nums`, generous whitespace, 4-column core pillars, and a 2-column Education & Career strip.

- [ ] **Step 2: Redesign `src/components/Skills.tsx`**

Use clean hairline category cards (`rounded-[20px]`), `min-h-[44px] sm:min-h-[36px]` horizontal filter pills with clear active state (`bg-[var(--ink-primary)] text-[var(--bg-canvas)]`), and uniform quiet skill chips (`rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]`).

- [ ] **Step 3: Create `src/components/ProjectTopologyPreview.tsx`**

Define explicit, truthful 3-node architecture pipelines for all 6 project IDs in `src/utils/data.ts`:
- `id: "6"` (HRMPro): `React UI` → `Spring Boot + RBAC` → `Gemini AI · MySQL`
- `id: "5"` (Sports Platform): `Web / QR Scan` → `STOMP + PayPal` → `PostgreSQL · Gemini`
- `id: "3"` (E-Commerce AI): `React + i18n` → `Spring Boot 3` → `FastAPI Prophet · Neon`
- `id: "2"` (Social Chat): `Web + Mobile` → `STOMP / Socket.IO` → `MongoDB · Cloudinary`
- `id: "1"` (Tech E-Commerce): `React Client` → `Spring Service / RBAC` → `MariaDB · QR Pay`
- `id: "4"` (LIMS Microservices): `Next.js UI` → `5 Services + Kafka` → `AWS · Prometheus`
Render as a crisp `h-28` subtle architectural blueprint card header (`bg-[var(--bg-subtle)]`) with clean Lucide icons, subtle dotted flow connectors in `--border-strong` / `--accent`, zero fabricated UI chrome, and full readability in Light & Dark across every seasonal palette.

- [ ] **Step 4: Redesign `src/components/Projects.tsx`**

Replace double-bezel cards with hairline cards (`rounded-[20px]`, `-translate-y-0.5` hover lift) opening with `<ProjectTopologyPreview projectId={project.id} />`. Replace redundant `"FEATURED"` badge on all 6 cards with crisp monospace index (`01`–`06`) + optional subtle AI badge where `Gemini`/`Prophet`/`Bedrock` is used. Migrate `ProjectDetailModal` from manual fixed `div` portal to `@radix-ui/react-dialog` (`Dialog.Root` / `Dialog.Content` / `Dialog.Title` / `Dialog.Description` / `Dialog.Close`) so focus trapping, ESC dismissal, and screen-reader semantics work natively; style as centered desktop modal (`sm:max-w-3xl sm:rounded-[20px]`) and iOS bottom sheet (`bottom-0 inset-x-0 rounded-t-[24px] max-h-[88dvh]`) on `< 640px`, with `44px` close button and `>= 44px` action buttons.

- [ ] **Step 5: Run TypeScript build and ESLint verification**

Run: `npm run build; npm run lint`
Expected: Zero TypeScript errors, zero ESLint errors.

---

### Task 7: Experience, Services, Contact, Footer & AI Chat Harmonization

**Files:**
- Modify: `src/components/Experience.tsx`
- Modify: `src/components/Services.tsx`
- Modify: `src/components/Contact.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/AiChat.tsx`

**Interfaces:**
- Consumes: `SectionHeader`, `useSeasonalTheme`, `SeasonalEmblemIcon`, `getExperiences`, `getServices`, `CV_URL`, `EMAIL`, `NAV_LINKS`, `geminiService`
- Produces: Complete Cupertino Minimalist harmonization of the lower page sections, Footer, and floating AI assistant.

- [ ] **Step 1: Redesign `src/components/Experience.tsx` and `src/components/Services.tsx`**

- `Experience`: Clean 12-column editorial layout (sticky 4-col header + 8-col vertical 1px hairline timeline with refined `--accent` node rings, clean `rounded-[20px]` cards, `tabular-nums` duration pills, scannable contribution lists, muted tech pills).
- `Services`: Crisp 4-column hairline grid (`rounded-[20px]`, uniform `--accent-soft` icon tiles, clean checklist with `Check` icons in `--accent`).

- [ ] **Step 2: Redesign `src/components/Contact.tsx`**

- Replace double-bezel cards with clean hairline panels.
- Fix phone `href` from `tel:+0356309561` to `tel:+84356309561` (keeping visible display `0356 309 561`).
- Ensure every input (`min-h-[44px]`), copy button (`min-h-[44px] sm:min-h-[36px]`), CTA pill, and social button meets touch ergonomics and uses semantic `--accent` focus rings (`focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]`). Preserve existing `react-hook-form` + `zod` validation, inline field errors, loading state, and success message.

- [ ] **Step 3: Redesign `src/components/Footer.tsx` and `src/components/AiChat.tsx`**

- `Footer`: Clean editorial close adapting gracefully to both Light and Dark modes (`border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]`), showing brand monogram, quick links, `44px` social icon buttons, a discreet active seasonal indicator pill (when a holiday is active), copyright, and `44px` Back to Top button.
- `AiChat`: Replace hardcoded `teal-*` classes with semantic `bg-[var(--accent)] text-[var(--accent-on)]`, `border-[var(--border-hairline)]`, `surface-glass`, and `rounded-[20px]` panel / `rounded-2xl` trigger button so the AI chat widget harmonizes automatically with Default AND all 7 Vietnamese holiday palettes, respecting mobile safe-area bottom insets (`bottom-[max(1.25rem,env(safe-area-inset-bottom))]`).

- [ ] **Step 4: Run TypeScript build, ESLint, and all unit tests**

Run: `node --test tests/lunarCalendar.test.ts tests/seasonalResolver.test.ts tests/themeContrast.test.ts; npm run build; npm run lint`
Expected: All unit tests PASS; `build` and `lint` exit with code 0.

---

### Task 8: Live Browser Visual, Seasonal & Responsive Verification

**Files:**
- Verify live rendered production build (`npm run preview`) across desktop, tablet, and mobile viewports; fix any observed layout, contrast, overlap, or touch-target issues in a bounded polish pass.

**Interfaces:**
- Consumes: All built artifacts in `dist/` via `vite preview` + Playwright / Chrome DevTools MCP browser verification.

- [ ] **Step 1: Start local preview server for the production build**

Run `npm run build` followed by `npx vite preview --port 4173 --host 127.0.0.1` as a background daemon for inspection.

- [ ] **Step 2: Inspect rendered screenshots & DOM metrics across viewports and Vietnamese seasonal states**

Capture and visually inspect:
1. **Desktop `1440×900`:**
   - Default theme (`?season=off`) — Light & Dark
   - Tết Nguyên Đán (`?season=tet`) — Light & Dark (confirm hoa mai/đào artwork, red-gold ribbon, zero CTA obstruction)
   - Quốc Khánh 2/9 (`?season=2-9`) — Light & Dark (confirm crimson-gold ribbon & golden star watermark)
   - Tết Trung Thu (`?season=trung-thu`) & Giáng Sinh (`?season=noel`) — spot-check Light & Dark
   - Auto-detection on real date (`?date=2026-02-17` → Tết, `?date=2026-09-02` → 2/9, `?date=2026-07-15` → Default)
2. **Tablet `768×1024` & Mobile `390×844` + `320×568`:**
   - Verify `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal scroll at `320px` and `390px`).
   - Verify mobile navbar touch targets (`>= 44px`), open mobile drawer (confirm Language & Theme controls), open `SeasonalSwitcher` bottom sheet, switch holiday, toggle ambient motion pause, dismiss `SeasonalBanner`, and open a Project detail bottom sheet + close via ESC/button.
3. **Reduced motion (`prefers-reduced-motion: reduce`) & console check:**
   - Verify zero console errors, zero failed asset requests, and all ambient particle animations paused cleanly under reduced motion.

- [ ] **Step 3: Fix any observed visual/layout defects in one focused batch and re-verify**

Apply targeted fixes to any visual/spacing/contrast mismatches found in Step 2, re-run `node --test tests/*.test.ts; npm run build; npm run lint`, and re-capture affected screenshots to confirm resolution.

- [ ] **Step 4: Stop preview server and review final `git status` & `git diff --stat`**

Confirm no extraneous/untracked temp files remain outside intended changes and report complete verification evidence to the user.
