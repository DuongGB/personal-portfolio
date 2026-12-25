import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SEASONAL_EVENTS } from '../src/seasonal/events.ts';
import { SEASONAL_THEME_ASSETS } from '../src/seasonal/themeAssets.ts';

const ROOT = path.resolve(import.meta.dirname, '..');

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  assert.match(clean, /^[0-9a-fA-F]{6}$/, `Expected 6-digit hex color, got: ${hex}`);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractCssBlockVars(css: string, selectorRegex: RegExp): Record<string, string> {
  const match = selectorRegex.exec(css);
  assert.ok(match, `Missing CSS block matching ${selectorRegex}`);
  const body = match[1];
  const vars: Record<string, string> = {};
  const propRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m: RegExpExecArray | null;
  while ((m = propRegex.exec(body)) !== null) {
    vars[m[1].trim()] = m[2].trim();
  }
  return vars;
}

describe('Cupertino Minimalist & 16 Seasonal Token Contrast (WCAG AA)', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');

  it('meets WCAG AA contrast for Light & Dark neutral base tokens', () => {
    const light = extractCssBlockVars(css, /:root\s*\{([^}]*)\}/);
    const dark = extractCssBlockVars(css, /(?:^|\n)\.dark\s*\{([^}]*)\}/);

    for (const [modeName, tokens] of [
      ['light', light],
      ['dark', dark],
    ] as const) {
      assert.ok(
        contrastRatio(tokens['--ink-primary'], tokens['--bg-canvas']) >= 7.0,
        `${modeName} --ink-primary on --bg-canvas must be >= 7.0`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-primary'], tokens['--bg-surface']) >= 7.0,
        `${modeName} --ink-primary on --bg-surface must be >= 7.0`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-secondary'], tokens['--bg-canvas']) >= 4.5,
        `${modeName} --ink-secondary on --bg-canvas must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-secondary'], tokens['--bg-surface']) >= 4.5,
        `${modeName} --ink-secondary on --bg-surface must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-muted'], tokens['--bg-canvas']) >= 4.5,
        `${modeName} --ink-muted on --bg-canvas must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-muted'], tokens['--bg-surface']) >= 4.5,
        `${modeName} --ink-muted on --bg-surface must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--ink-muted'], tokens['--bg-subtle']) >= 4.5,
        `${modeName} --ink-muted on --bg-subtle must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--accent'], tokens['--bg-canvas']) >= 4.5,
        `${modeName} default --accent on --bg-canvas must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--accent'], tokens['--bg-surface']) >= 4.5,
        `${modeName} default --accent on --bg-surface must be >= 4.5`,
      );
      assert.ok(
        contrastRatio(tokens['--accent-on'], tokens['--accent']) >= 4.5,
        `${modeName} default --accent-on on --accent must be >= 4.5`,
      );
    }
  });

  it('meets WCAG AA contrast across all 7 Vietnamese seasonal palettes in Light and Dark modes', () => {
    const lightBase = extractCssBlockVars(css, /:root\s*\{([^}]*)\}/);
    const darkBase = extractCssBlockVars(css, /(?:^|\n)\.dark\s*\{([^}]*)\}/);

    for (const event of SEASONAL_EVENTS) {
      const escapedId = event.id.replace(/-/g, '\\-');
      const lightSeason = {
        ...lightBase,
        ...extractCssBlockVars(css, new RegExp(`html\\[data-season="${escapedId}"\\]\\s*\\{([^}]*)\\}`)),
      };
      // Swatch metadata must stay synced with Light mode --accent token
      assert.equal(
        event.swatchLight.toUpperCase(),
        lightSeason['--accent'].toUpperCase(),
        `${event.id} swatchLight (${event.swatchLight}) must match light --accent (${lightSeason['--accent']})`,
      );
      const darkSeason = {
        ...darkBase,
        ...extractCssBlockVars(css, new RegExp(`html\\.dark\\[data-season="${escapedId}"\\]\\s*\\{([^}]*)\\}`)),
      };

      for (const [modeName, tokens] of [
        ['light', lightSeason],
        ['dark', darkSeason],
      ] as const) {
        const inkOnCanvas = contrastRatio(tokens['--ink-primary'], tokens['--bg-canvas']);
        const secondaryOnCanvas = contrastRatio(tokens['--ink-secondary'], tokens['--bg-canvas']);
        const mutedOnSubtle = contrastRatio(tokens['--ink-muted'], tokens['--bg-subtle']);
        const accentOnCanvas = contrastRatio(tokens['--accent'], tokens['--bg-canvas']);
        const accentOnSurface = contrastRatio(tokens['--accent'], tokens['--bg-surface']);
        const accentOnSubtle = contrastRatio(tokens['--accent'], tokens['--bg-subtle']);
        const textOnAccent = contrastRatio(tokens['--accent-on'], tokens['--accent']);
        const bannerText = contrastRatio(tokens['--season-banner-text'], tokens['--bg-surface']);

        assert.ok(
          inkOnCanvas >= 7.0,
          `${event.id} (${modeName}) --ink-primary on tinted --bg-canvas = ${inkOnCanvas.toFixed(2)} (< 7.0)`,
        );
        assert.ok(
          secondaryOnCanvas >= 4.5,
          `${event.id} (${modeName}) --ink-secondary on tinted --bg-canvas = ${secondaryOnCanvas.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          mutedOnSubtle >= 4.5,
          `${event.id} (${modeName}) --ink-muted on tinted --bg-subtle = ${mutedOnSubtle.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          accentOnCanvas >= 4.5,
          `${event.id} (${modeName}) --accent on --bg-canvas = ${accentOnCanvas.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          accentOnSurface >= 4.5,
          `${event.id} (${modeName}) --accent on --bg-surface = ${accentOnSurface.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          accentOnSubtle >= 4.5,
          `${event.id} (${modeName}) --accent on --bg-subtle = ${accentOnSubtle.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          textOnAccent >= 4.5,
          `${event.id} (${modeName}) --accent-on on --accent = ${textOnAccent.toFixed(2)} (< 4.5)`,
        );
        assert.ok(
          bannerText >= 4.5,
          `${event.id} (${modeName}) --season-banner-text on --bg-surface = ${bannerText.toFixed(2)} (< 4.5)`,
        );
      }
    }
  });
  it('uses viewport-relative vh units in seasonal-rise keyframes so lanterns travel across Hero', () => {
    const riseBlock = /@keyframes\s+seasonal-rise\s*\{([\s\S]*?)\n\}/.exec(css);
    assert.ok(riseBlock, 'Missing @keyframes seasonal-rise');
    assert.match(riseBlock[1], /108vh/, 'seasonal-rise must start at 108vh, not element-relative %');
    assert.match(riseBlock[1], /-14vh/, 'seasonal-rise must end at -14vh, not element-relative %');
  });

  it('registers lightweight, existing transparent SVG assets for all 7 Vietnamese holidays', () => {
    for (const event of SEASONAL_EVENTS) {
      const assets = SEASONAL_THEME_ASSETS[event.id];
      assert.ok(assets, `Missing SEASONAL_THEME_ASSETS entry for ${event.id}`);
      for (const spec of [assets.heroCorner, assets.heroSecondaryCorner, assets.footerAccent, assets.divider]) {
        assert.ok(spec.src.startsWith('/seasonal/'), `Asset path must start with /seasonal/: ${spec.src}`);
        const diskPath = path.join(ROOT, 'public', spec.src.replace(/^\//, ''));
        assert.ok(fs.existsSync(diskPath), `Missing seasonal asset on disk: ${diskPath}`);
        const raw = fs.readFileSync(diskPath, 'utf8');
        assert.match(raw, /<svg[\s>]/, `Asset must be valid SVG: ${spec.src}`);
        assert.ok(raw.length < 16384, `Seasonal SVG should remain lightweight (<16KB): ${spec.src} (${raw.length}B)`);
      }
    }
  });
});

describe('Bilingual EN/VI locale parity & typo cleanup', () => {
  const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/locales/en.json'), 'utf8'));
  const vi = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/locales/vi.json'), 'utf8'));

  it('fixes verified existing typos in en.json and vi.json', () => {
    assert.equal(en.hero.console.status, 'AVAILABLE');
    assert.equal(vi.hero.console.title, 'KỸ SƯ PHẦN MỀM');
  });

  it('defines complete bilingual seasonal keys for all 7 Vietnamese holidays', () => {
    const requiredKeys = [
      'buttonAuto',
      'buttonOff',
      'previewTag',
      'resetAuto',
      'sheetTitle',
      'sheetSubtitle',
      'modeAuto',
      'modeAutoToday',
      'modeAutoNormalDay',
      'modeOff',
      'modeOffDesc',
      'previewHeading',
      'motionLabel',
      'motionDesc',
      'dismissBanner',
    ];

    for (const key of requiredKeys) {
      assert.equal(typeof en.seasonal?.[key], 'string', `en.seasonal.${key} missing`);
      assert.ok(en.seasonal[key].trim().length > 0, `en.seasonal.${key} empty`);
      assert.equal(typeof vi.seasonal?.[key], 'string', `vi.seasonal.${key} missing`);
      assert.ok(vi.seasonal[key].trim().length > 0, `vi.seasonal.${key} empty`);
    }

    for (const event of SEASONAL_EVENTS) {
      for (const field of ['name', 'shortLabel', 'dateLabel', 'greeting']) {
        assert.ok(
          en.seasonal?.events?.[event.id]?.[field]?.trim().length > 0,
          `en.seasonal.events.${event.id}.${field} missing`,
        );
        assert.ok(
          vi.seasonal?.events?.[event.id]?.[field]?.trim().length > 0,
          `vi.seasonal.events.${event.id}.${field} missing`,
        );
      }
    }
  });
});
