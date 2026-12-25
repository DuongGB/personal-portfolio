# Portfolio UI/UX Redesign & Vietnamese Seasonal Theme System — Design Specification

**Date:** 2026-12-25  
**Project:** `personal-portfolio` (Duong Nguyen — Software Engineer / Fullstack & AI)  
**Status:** Approved (Ready for Implementation Plan)

---

## 1. Intent & Why

Duong Nguyen's personal portfolio serves recruiters, hiring managers, and prospective engineering clients who evaluate his Fullstack, Spring Boot Microservices, and AI Integration work across desktop, tablet, and mobile devices.

The current interface feels visually dated and monotonous: a single hardcoded teal palette runs across every component, a heavy double-bezel container (`.bezel-outer` / `.bezel-inner`) repeats on almost every section, project cards are text-only with no visual anchors, mobile touch targets fall below comfortable iOS minimums, and there is no seasonal theming system.

This redesign elevates the portfolio to a **modern, minimalist, elegant, and professional** baseline year-round, while layering a **refined, culturally authentic Vietnamese seasonal decoration system** that automatically activates for Vietnam's major solar and lunar holidays and gracefully reverts to the default theme when each occasion concludes.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Timeless Default Craft:** Establish a clean, spacious, minimalist visual system (Cupertino Minimalist) with generous whitespace, crisp typographic hierarchy, hairline borders, and balanced light/dark surfaces.
- **Tasteful Vietnamese Seasonal Identity:** Support 7 major Vietnamese solar and lunar holidays with culturally accurate color accents, dismissible greeting banners, subtle background patterns, minimalist vector illustrations, and gentle GPU-friendly ambient animations.
- **Automatic Solar & Lunar Calendar Activation:** Automatically determine the active Vietnamese holiday using Vietnam Standard Time (`Asia/Ho_Chi_Minh`, UTC+7) and an accurate built-in Vietnamese Lunar Calendar converter (no external holiday API dependency), reverting cleanly to the default appearance outside defined date ranges.
- **Visitor & Recruiter Control (Option B):** Provide a compact, unobtrusive seasonal control in the header so visitors can disable holiday decorations at any time for distraction-free reading, or preview any of the 7 Vietnamese holidays year-round (plus URL query override for testing/demos).
- **Mobile & iOS-Level Polish:** Ensure fluid responsive behavior across desktop (`1440px`), tablet (`768px–1024px`), and mobile (`320px–390px`), with `>= 44px` interactive touch targets, clean iOS-inspired bottom sheets/drawers on mobile, and crisp typography without horizontal overflow.
- **Bilingual Parity & Accessibility:** Maintain 100% EN/VI translation coverage via existing `react-i18next`, WCAG AA contrast across every seasonal palette in both Light and Dark modes, full keyboard accessibility, and strict `prefers-reduced-motion` support.
- **Visual Clarity for Projects:** Replace text-only project cards with clean, honest minimalist architecture topology previews derived from each project's actual stack and features (no fabricated screenshots).

### Non-Goals
- **No Backend / Email Service Addition:** Preserve the existing client-side contact form flow, `mailto:` outreach, static CV link, GitHub stats hook, and Gemini AI chat service (`geminiService.ts`) without introducing new backend infrastructure.
- **No Framework Migration:** Stay strictly on the existing stack (React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, Radix UI primitives, Lucide React, i18next).
- **No Content Fabrication:** Do not invent fake testimonials, fake client logos, fake benchmarks, or fake live URLs. Fix only verified existing typos (`"AI Ingration"` → `"AI Integration"`, `"AVAILIBLE"` → `"AVAILABLE"`, `"kỸ SƯ PHÂN MỀM"` → `"KỸ SƯ PHẦN MỀM"`, `"tel:+0356309561"` → `"tel:+84356309561"`).
- **No Minor Commercial Holidays:** Do not clutter the calendar with minor retail dates (e.g., 14/2, 8/3, 20/10, Halloween); keep the curated set of 7 major Vietnamese cultural & national occasions.

### Anti-Goals (Failure Conditions)
- **Overwhelming Holiday Clutter:** Heavy full-screen overlays, flashing neon effects, loud clip-art, or dense falling particles that obscure typography, degrade frame rates, or make the portfolio look unprofessional to recruiters.
- **AI-Slop Aesthetics:** Generic violet/indigo gradient CTAs, glowing borders on every card, gradient-clipped headings on every section, pulsing radar dots on every eyebrow, or emoji used as UI icons.
- **Broken Light/Dark Contrast:** Seasonal accent colors that look fine in light mode but fail legibility in dark mode (or vice versa).
- **Layout Shift on Seasonal Activation:** Banners or overlays that cause abrupt cumulative layout shift (CLS) or cover the hero's primary actions on first paint.

---

## 3. Constraints

- **Tech Stack:** React 19, TypeScript 6, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `framer-motion` (already installed), `@radix-ui/react-dialog` & `@radix-ui/react-tooltip` (already installed), `lucide-react`, `react-i18next`, `react-hook-form`, `zod`.
- **Zero Heavy New Runtime Dependencies:** The Vietnamese lunar calendar converter, SVG cultural motifs, and ambient animation layer must be implemented cleanly in TypeScript/React/CSS without heavy third-party animation or calendar libraries.
- **Existing Features Preserved:** All sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Services`, `Contact`, `Footer`), `AiChat` floating assistant, `useGithubStats`, `useTheme` (Light/Dark persistence), and `LanguageSwitcher` (`EN`/`VI` persistence) must remain fully functional.
- **Performance & Motion Hygiene:** Ambient animations must only animate `transform` and `opacity`, remain `pointer-events: none` and `aria-hidden="true"`, cap particle count at `<= 16`, pause automatically when `document.hidden` is true, and collapse completely when `prefers-reduced-motion: reduce` or the user's animation-pause toggle is active.
- **Git Hygiene:** Keep `.superpowers/` added to `.gitignore` if appropriate during implementation (no accidental commits of local mockup artifacts).

---

## 4. Approaches Considered

### Visual Redesign Direction
1. **Direction A — Cupertino Minimalist *(Selected)*:** Warm alabaster light ground (`#FAF9F6`) / deep obsidian dark ground (`#0A0A0C`), 1px hairline borders, generous whitespace, frosted navigation bar, single refined accent token, subtle dismissible holiday ribbon banner, fine-line corner botanical/cultural SVGs, and iOS-inspired bottom sheets on mobile.
   - *Trade-off:* Balances year-round recruiter professionalism, refined holiday warmth, and smooth mobile ergonomics; intentionally calmer than editorial poster or heavy glass styles.
2. **Direction B — Swiss Editorial Monograph:** Warm paper ground with exposed full-bleed 1px grid rules, numbered sections (`01`, `02`, `03`), oversized typographic hero, and commemorative print-style masthead stamps on holidays.
   - *Trade-off:* Distinctive studio aesthetic, but leans closer to print editorial than tactile iOS/product minimalism.
3. **Direction C — Spatial Liquid Glass:** Deep translucent glass panels floating over luminous seasonal ambient washes.
   - *Trade-off:* Strongest atmospheric holiday glow, but higher risk of text contrast issues and mobile GPU blur overhead.

**Why A was chosen:** The user selected Direction A after comparing interactive live mockups across Default, Tết Nguyên Đán, Quốc Khánh 2/9, and Trung Thu in both Light and Dark modes. It directly fulfills "modern, minimalist, elegant, and professional" while letting Vietnamese seasonal elements shine with restraint.

### Seasonal Control & Activation
1. **Option A — Strictly Auto + Hidden URL Parameter:** Zero seasonal UI chrome; test via `?season=...`.
   - *Trade-off:* Purest navbar, but visitors on ordinary days never see the seasonal capability and holiday visitors cannot easily turn decorations off.
2. **Option B — Auto by Date + Compact Switcher/Toggle *(Selected)*:** Automatically activates by Vietnam solar/lunar date by default (`auto`), paired with a compact navbar control allowing visitors to toggle decorations off (`off`) or preview any of the 7 Vietnamese holidays year-round, plus URL override (`?season=...`, `?date=YYYY-MM-DD`).
   - *Trade-off:* Adds one discreet compact control to the header utility bar, in exchange for accessibility control and year-round portfolio discoverability.

---

## 5. Detailed Design Specification

### 5.1 Design Tokens & Visual Language (Cupertino Minimalist)

All colors migrate from hardcoded Tailwind `teal-*` / `emerald-*` utilities to semantic CSS custom properties defined in `src/index.css`, driven by `.dark` and `data-season="<event-id|default>"` on `<html>`.

#### Neutral Surface System (Single Warm-Neutral Family)
| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF9F6` | `#0A0A0C` | Primary page canvas |
| `--bg-surface` | `#FFFFFF` | `#121215` | Primary cards, sheets, dialogs |
| `--bg-subtle` | `#F3F1EC` | `#1A1A1F` | Secondary wells, chips, icon containers |
| `--bg-glass` | `rgba(250, 249, 246, 0.78)` | `rgba(14, 14, 18, 0.78)` | Navbar, festive ribbon, floating panels |
| `--border-hairline` | `rgba(20, 20, 22, 0.08)` | `rgba(255, 255, 255, 0.09)` | Primary 1px borders & dividers |
| `--border-strong` | `rgba(20, 20, 22, 0.16)` | `rgba(255, 255, 255, 0.18)` | Hover borders & input focus |
| `--ink-primary` | `#141416` | `#F5F5F7` | Headings & primary copy |
| `--ink-secondary` | `#52525B` | `#A1A1AA` | Body copy & descriptions |
| `--ink-muted` | `#71717A` | `#71717A` | Captions, metadata, timestamps |

#### Default Theme Accent (Non-Holiday Baseline)
- Light: `--accent: #0F766E` (Deep Jade), `--accent-hover: #115E59`, `--accent-soft: rgba(15, 118, 110, 0.09)`, `--accent-on: #FFFFFF`
- Dark: `--accent: #2DD4BF` (Calm Teal), `--accent-hover: #5EEAD4`, `--accent-soft: rgba(45, 212, 191, 0.12)`, `--accent-on: #09090B`

#### Typography & Shape Lock
- **Typeface:** `Plus Jakarta Sans` for display and body copy; `JetBrains Mono` reserved strictly for technical metadata (stack tags, dates, GitHub metrics, topology labels).
- **Scale & Rhythm:**
  - Hero `h1`: `clamp(2.5rem, 5vw, 4rem)`, weight `800`, tracking `-0.035em`, line-height `1.06`. Solid `--ink-primary` (no rainbow/teal gradient clip).
  - Section `h2`: `clamp(1.85rem, 3.2vw, 2.75rem)`, weight `750`, tracking `-0.03em`, line-height `1.14`. Emphasis uses `--accent` cleanly on the accent phrase (solid color, not gradient clip).
  - Body text: `1rem` (`16px`) / `1.0625rem` (`17px`), line-height `1.65`, comfortable measure `<= 65ch`.
  - Metrics & dates: `font-variant-numeric: tabular-nums`.
- **Shape Lock (strictly 3 radii across the entire UI):**
  - `9999px` (pill): buttons, navigation shell, filter tabs, status pills, ribbon banner.
  - `20px` (`rounded-[20px]`): top-level Bento cards, modals, bottom sheets, AI chat panel.
  - `12px` (`rounded-xl`): form inputs, icon badges, inner architecture nodes, tech chips (`8px` for compact micro-tags).
- **Retire Legacy Habits:**
  - Remove `.bezel-outer` / `.bezel-inner` double-frame nesting entirely; replace with clean single-layer hairline cards (`1px solid var(--border-hairline)` + ultra-soft ambient shadow on light mode only).
  - Remove `.radar-dot` pulsing dots from all `SectionHeader` eyebrows (keep a single subtle availability indicator dot only in the Hero availability badge).
  - Remove emoji from UI chrome (replace `💡` in `About` quote with clean editorial left hairline rule).

#### Motion Grammar
- **Hero Entrance:** One calm, cohesive entrance (`opacity 0→1`, `y 10px→0`, `320ms`, cubic-bezier `[0.23, 1, 0.32, 1]`, subtle 50ms stagger across headline/actions/card) — content remains visible by default if reduced motion is enabled.
- **Interactive Feedback:** Buttons press to `scale(0.97)` (`120ms`); interactive cards lift `-2px` on hover (`200ms`); filter tabs & active nav pill use smooth Framer Motion `layoutId` spring (`stiffness: 420, damping: 34`).
- **Dialogs & Sheets:** Desktop dialogs enter from `scale(0.97) + fade` (`200ms`); mobile bottom sheets slide up from `y: 100%` (`260ms`, ease-out).
- **No Scroll-Fade Fatigue:** Do NOT hide every section or card behind repetitive `whileInView` fade-ins; sections stay immediately legible during fast scrolling.

---

### 5.2 Section-by-Section Redesign

1. **Header & Festive Ribbon (`Navbar` + `SeasonalBanner`)**
   - Fixed top frosted container (`max-w-6xl`, centered pill on desktop, clean edge-to-edge translucent bar with safe-area padding on small mobile `< 640px`).
   - Left: Refined `DN` monogram + `Duong.dev`.
   - Center (desktop): Clean text links (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Contact`) with soft active indicator pill.
   - Right utility cluster (desktop `>= md`):
     - **Seasonal Switcher button** (Option B — see 5.4).
     - `EN / VI` segmented toggle.
     - Light / Dark theme toggle.
     - Primary `Download CV` pill CTA.
   - **Mobile Top Bar & Drawer (`< md`, Builder Call):** To guarantee `>= 44px` touch targets and zero horizontal overflow down to `320px` while keeping `DN + Duong.dev` legible, the mobile top bar shows only the Brand, the `44px × 44px` Seasonal Switcher icon button, and the `44px × 44px` Menu trigger. The `EN / VI` language switcher and Light / Dark toggle live cleanly as full-width `44px` segmented rows at the top of the frosted mobile sheet, above the navigation links (`min-h-[44px]` each) and full-width `Download CV` button.
   - **Festive Ribbon Banner (`SeasonalBanner`, Builder Call):** Renders **in-flow at the top of `<main>` / `Hero`** directly below the fixed navbar clearance (NOT fixed/sticky on scroll) ONLY when a holiday theme is active and not dismissed for that holiday in `sessionStorage`. Scrolling down naturally moves past the banner so downstream reading sections retain full vertical viewport height (especially on `390×844` mobile) and anchor/sticky offsets remain constant with zero CLS. Features a tiny custom vector icon for the event, concise bilingual greeting, and an accessible `44px` dismiss (`×`) button.

2. **Hero (`Hero.tsx`)**
   - Clean 2-column layout (`lg:grid-cols-[1.15fr_0.85fr]`) with generous vertical breathing room (`pt-28 sm:pt-36 pb-20 sm:pb-28`), fitting hero narrative + primary CTAs cleanly above the fold at `1440×900` and stacking text-first on `390×844`.
   - Left column: Availability badge → crisp H1 (`Duong Nguyen`) → concise role line (`Fullstack Engineer · Spring Boot & Applied AI`) → focused 2-sentence value proposition → 2 primary/secondary pill actions (`View Projects`, `Download CV`) + subtle `Email Me` link + minimal social icon buttons (`40px–44px`).
   - Right column: Clean hairline **Engineer Snapshot Card** combining Duong's portrait (`avt.jpg`), location/education metadata, and a minimalist 4-node architecture summary (`Spring Boot 3`, `React 19`, `WebSocket & Kafka`, `AI Integration` — fixing typo) with clean visual hierarchy and zero visual clutter.
   - **Seasonal Decoration Layer (`SeasonalDecorLayer` — Hero-scoped):** Mounts strictly inside `#home` (`Hero.tsx`) between the Hero ground and content container (`pointer-events: none`, `aria-hidden="true"`). Contains: (1) subtle seasonal background pattern (e.g. faint Vietnamese window-lattice for Tết, concentric Đông Sơn drum geometry for Giỗ Tổ), (2) fine-line SVG cultural corner artwork positioned cleanly away from copy/CTAs, and (3) `<= 16` lightweight GPU-composited ambient particles (`transform`/`opacity` only). Uses `IntersectionObserver` to pause animations automatically when scrolled past the Hero, in addition to pausing on `document.hidden` and `prefers-reduced-motion: reduce`. All downstream recruiter-reading sections (`About`, `Skills`, `Projects`, `Experience`, `Services`, `Contact`) remain strictly unobstructed and typographically clean, carrying the active holiday identity cohesively via `--accent` semantic tokens plus a subtle seasonal note in `Footer`.

3. **About (`About.tsx`)**
   - Asymmetric minimalist Bento layout:
     - Row 1: Engineering Philosophy narrative + hairline-bordered pull-quote (7 cols) paired with Live Track Record metrics (`1+`, `24+`, `3.22`, live GitHub LOC with `tabular-nums`) and immediate availability strip (5 cols).
     - Row 2: 4 Core Architectural Pillars in a calm 4-column hairline grid with restrained accent icons.
     - Row 3: Compact 2-column strip for Education (IUH, GPA 3.22/4.0) and Career Objective.

4. **Skills (`Skills.tsx`)**
   - Clean section header paired with horizontally scrollable filter pills (`All`, `Frontend`, `Backend`, `DevOps`, `Database`, `Realtime & Messaging`, `Monitoring`, `Tools`, `AI Development`) with `44px` mobile tap height.
   - Clean 3-column hairline grid displaying categories with uniform, legible skill chips (no noisy multi-color per-category gradients).

5. **Projects (`Projects.tsx`)**
   - Filterable grid (`All`, `Spring Boot & Backend`, `AI Integrations`, `Realtime & Messaging`).
   - **Minimalist Architecture Topology Strip:** Every project card opens with a crisp, subtle header diagram (`h-28` subtle tinted surface) illustrating its real architecture flow (3–4 clean connected nodes derived from that project's actual data — e.g., `Client UI → Spring Boot API → Gemini AI / MySQL`, `Web/QR → STOMP + PayPal → PostgreSQL`, `Next.js → Microservices + Kafka → AWS`). This replaces empty text walls with authentic engineering substance.
   - Clean card body: title, concise 2–3 line description, 2 key architectural highlights, compact tech stack tags (`<= 5` + `+N`), and clear actions (`Deep Dive` + GitHub / Live links). Only surface `"Featured"` badge selectively if helpful or replace with clean project index (`01`–`06`) so all 6 cards aren't redundantly stamped `"FEATURED"`.
   - **Project Detail Dialog / Mobile Bottom Sheet:** Built on existing `@radix-ui/react-dialog` for proper focus trap, ESC close, and ARIA dialog semantics; renders as a centered elevated panel on desktop (`max-w-3xl`) and an iOS-style bottom sheet (`rounded-t-[24px]`, slide-up) on mobile (`< 640px`).

6. **Experience (`Experience.tsx`)**
   - Clean 12-column split: sticky summary column on desktop (4 cols) + crisp single-hairline vertical timeline (8 cols) with clean circular timeline markers, company/role/duration header, scannable contribution bullets, and muted technology tags.

7. **Services (`Services.tsx`)**
   - 4-column clean hairline grid (`sm:grid-cols-2 lg:grid-cols-4`) with consistent icon tiles, concise description, and structured capability checklist.

8. **Contact (`Contact.tsx`)**
   - Clean 2-column layout:
     - Left (5 cols): Recruiter Fast-Track card with one-click email copy feedback, direct `Send Email` & `Download CV` pills, contact details (fixing phone link to `tel:+84356309561`), and clean social buttons.
     - Right (7 cols): Accessible form (`react-hook-form` + `zod`) with clear visible labels, crisp hairline inputs (`min-h-[44px]`), inline validation errors beneath each field, loading indicator on submit, and calm success confirmation state.

9. **Footer & AI Assistant (`Footer.tsx`, `AiChat.tsx`)**
   - Footer: Grounded minimal close adapting cleanly to Light/Dark mode (subtle top hairline border, clean brand summary, quick nav links, socials, current active seasonal badge/status, and Back to Top button).
   - `AiChat`: Refreshed to inherit `--accent`, `--bg-glass`, `--border-hairline`, and the 3-radius shape lock (`rounded-[20px]` panel, `rounded-2xl` trigger button) so it harmonizes seamlessly across Default and every Vietnamese holiday theme, while staying clear of mobile safe areas.

---

### 5.3 Vietnamese Seasonal Engine (7 Major Holidays — Solar & Lunar)

#### Date Resolution & Vietnamese Lunar Calendar
- **Timezone:** Evaluate current date in **`Asia/Ho_Chi_Minh` (UTC+7)** via `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })` so visitors globally experience Vietnam's actual holiday dates accurately.
- **Built-in Lunar Calendar Utility (`src/utils/lunarCalendar.ts`):** Pure TypeScript implementation of Hồ Ngọc Đức's Vietnamese astronomical lunar conversion algorithm (UTC+7), mapping any Gregorian date `(year, month, day)` to Vietnamese Lunar `{ lunarDay, lunarMonth, lunarYear, isLeapMonth }`. Must be verified with automated unit tests against official Vietnamese lunar dates (2025–2030), including Tết Nguyên Đán, Giỗ Tổ Hùng Vương, Trung Thu, and leap-month years (e.g., 2025 leap month 6, 2028 leap month 5).
- **Year-Boundary Handling:** Supports date ranges crossing calendar/lunar year boundaries cleanly (e.g., Solar `12-30 → 01-02` and Lunar `12-23 → 01-10`).

#### The 7 Curated Vietnamese Holidays
All palettes are tuned for **WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text/controls)** in both Light and Dark modes, while keeping the base warm-neutral canvas untouched so the brand remains consistent year-round.

| Priority | ID | Holiday (VI / EN) | Calendar & Date Range | Light Accent / Secondary | Dark Accent / Secondary | Tasteful Decoration Elements |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `tet-nguyen-dan` | Tết Nguyên Đán / Lunar New Year | **Lunar** 23/12 – 10/01 | Vermilion `#B91C1C` / Gold `#B47B15` | Coral Red `#F87171` / Warm Gold `#FBBF24` | Frosted red-gold greeting ribbon; fine-line SVG hoa mai (apricot) & hoa đào (peach) corner branches in Hero; faint geometric Vietnamese window-lattice backdrop; 12–14 gently drifting blossoms |
| 2 | `quoc-khanh` | Quốc Khánh 2/9 / National Day | **Solar** 29/08 – 04/09 | Crimson `#C81E1E` / Flag Gold `#B47B09` | Bright Red `#F87171` / Gold `#FACC15` | Red-gold flag-inspired greeting ribbon; refined 5-point golden star geometric watermark in Hero; subtle warm golden shimmer motes |
| 3 | `trung-thu` | Tết Trung Thu / Mid-Autumn | **Lunar** 10/08 – 16/08 | Moon Amber `#B45309` / Deep Indigo `#1E3A8A` | Warm Amber `#FBBF24` / Soft Sky `#93C5FD` | Warm amber greeting ribbon; minimalist full moon & fine-line star lantern (đèn ông sao) illustration in Hero; 8–10 softly rising warm paper-lantern glows |
| 4 | `giai-phong-mien-nam` | 30/4 – 1/5 / Reunification & Labor Day | **Solar** 27/04 – 02/05 | Crimson `#BE123C` / Gold `#B47B09` | Rose Red `#FB7185` / Gold `#FACC15` | Patriotic red-gold greeting ribbon; minimalist peace dove & star line-art motif in Hero; subtle golden confetti sparks (very sparse, slow) |
| 5 | `gio-to-hung-vuong` | Giỗ Tổ Hùng Vương / Hung Kings' Day | **Lunar** 08/03 – 10/03 | Bronze Lacquer `#9A3412` / Antique Gold `#A16207` | Warm Copper `#FB923C` / Gold `#FBBF24` | Respectful commemorative ribbon; concentric Đông Sơn bronze drum (trống đồng) hairline geometric watermark in Hero; calm golden ambient shimmer |
| 6 | `giang-sinh` | Giáng Sinh / Christmas | **Solar** 18/12 – 26/12 | Pine Emerald `#15803D` / Mulled Red `#B91C1C` | Soft Pine `#4ADE80` / Soft Coral `#F87171` | Pine-and-crimson ribbon; minimalist evergreen & snowflake line-art corner motif; 14–16 soft slow falling snowflakes |
| 7 | `tet-duong-lich` | Tết Dương lịch / New Year's Day | **Solar** 30/12 – 02/01 | Champagne Gold `#A16207` / Deep Slate `#334155` | Champagne `#F5C451` / Cool Silver `#CBD5E1` | Elegant champagne-gold greeting ribbon; minimalist geometric starburst vector in Hero; subtle slow ascending champagne sparkles |

*Outside all 7 date ranges, `activeEvent` resolves to `null` (`data-season="default"`), rendering the pure Default Cupertino Minimalist theme with zero seasonal overlays or scripts executing.*

---

### 5.4 Visitor Control UX (Option B — `SeasonalSwitcher`)

- **Trigger:** Compact pill/icon button placed beside `LanguageSwitcher` and Theme Toggle in `Navbar`.
  - When on `auto` during an ordinary day: calm calendar/sparkle icon (`Auto` tooltip / minimal indicator).
  - When a holiday is active (auto or preview): shows a subtle colored dot + short holiday tag (e.g., `Tết`, `2/9`, `Trung Thu`, `Giáng Sinh`) on desktop, clean icon with indicator dot on mobile (`44px × 44px` hit target).
  - When `off`: subtle muted state (`Off`).
- **Popover / Mobile Bottom Sheet Contents:**
  1. **Auto (Theo lịch Việt Nam / Auto by Vietnam Calendar)** — shows today's detected status (e.g., *"Hôm nay: Giáng Sinh"* or *"Ngày thường"*).
  2. **Tắt trang trí / Default (No Decorations)** — forces clean baseline appearance.
  3. **Xem thử các dịp lễ / Preview Vietnamese Holidays** — crisp list of all 7 holidays with color swatch & date label so recruiters or the owner can inspect every seasonal theme in one click.
  4. **Hiệu ứng chuyển động / Ambient Motion Toggle** — lets users keep seasonal colors & illustrations while pausing moving particles (respects OS `prefers-reduced-motion` by default).
- **State & Persistence Model (3 Layers):**
  1. `persistedPreference` (`localStorage` key `seasonal-mode`: `'auto' | 'off'`, default `'auto'`; plus `seasonal-motion`: `'auto' | 'paused'`, default `'auto'`): Remembers only whether the visitor wants automatic Vietnamese seasonal themes or decorations turned off, plus their ambient-motion preference.
  2. `sessionPreview` (ephemeral in React state / `sessionStorage`, cleared on new session/visit): Selecting one of the 7 holidays from "Preview Vietnamese Holidays" activates a temporary preview for the current browsing session ONLY — never locking `localStorage` so returning visitors always receive accurate automatic holiday detection when the real calendar changes. While previewing, the switcher displays a crisp *"Preview · Reset to Auto"* affordance.
  3. `urlOverride` (`?season=<id|auto|off>` and optional `?date=YYYY-MM-DD`): Takes precedence for QA/demo links without overwriting `localStorage`. Supports short aliases (`tet`, `2-9`, `trung-thu`, `30-4`, `gio-to`, `noel`, `new-year`, `default`, `off`, `auto`) and date simulation (e.g., `?date=2026-02-17` for Mùng 1 Tết Bính Ngọ 2026).

---

### 5.5 Verification & Quality Bar

Before claiming completion, implementation will be verified on real builds:
- **Unit Tests:** Automated verification of `lunarCalendar.ts` and `resolveSeasonalEvent(date)` across all 7 holidays, boundary dates (day before / first day / last day / day after), lunar leap years, and overlap precedence.
- **Type & Build Checks:** `npm run build` (`tsc -b && vite build`) and `npm run lint` pass cleanly with zero warnings/errors.
- **Visual & Responsive Inspection in Real Browser:** Inspect rendered captures at `1440×900` (desktop), `768×1024` (tablet), and `390×844` (mobile/iPhone) across:
  - Default theme (Light & Dark)
  - Tết Nguyên Đán (Light & Dark)
  - Quốc Khánh 2/9 (Light & Dark)
  - Tết Trung Thu & Giáng Sinh (spot-check Light & Dark)
  - Reduced-motion state & seasonal banner dismiss + switcher popover/sheet interactions.
- **Mechanical Anti-Slop & Accessibility Audit:** Confirm `>= 44px` touch targets on mobile, zero horizontal scroll at `320px`/`390px`, WCAG AA contrast across light/dark holiday tokens, zero emoji in UI chrome, single radius scale, keyboard navigation & ESC dismissal on dialogs/sheets.

---

## 6. What Is Left to the Builder

The implementing engineer/planner owns the following technical details within the constraints above:
- Exact file decomposition under `src/seasonal/` (e.g., `types.ts`, `events.ts`, `useSeasonalTheme.ts`, `SeasonalContext.tsx`, `SeasonalBanner.tsx`, `SeasonalDecorLayer.tsx`, `SeasonalSwitcher.tsx`, `motifs/` SVG components).
- Exact SVG path geometry for each of the 7 minimalist cultural motifs and lightweight particle animations (CSS keyframes vs. tiny `<canvas>`), ensuring smooth 60fps performance and crisp retina rendering.
- Specific per-project schematic node definitions in `Projects.tsx` derived faithfully from `src/utils/data.ts`.
- Choosing the cleanest lightweight test runner for unit testing the lunar/seasonal resolver (e.g., Node's built-in `node:test` with `tsx`/TypeScript compile check, or adding `vitest` only if desired — prefer zero extra runtime deps).
- Adding `.superpowers/` to `.gitignore`.
