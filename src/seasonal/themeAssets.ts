import type { SeasonalEventId } from './types';

export interface SeasonalAssetSpec {
  src: string;
  width: number;
  height: number;
}

export interface SeasonalThemeVisualConfig {
  heroCorner: SeasonalAssetSpec & {
    className: string;
    floatClass: string;
  };
  heroSecondaryCorner: SeasonalAssetSpec & {
    className: string;
  };
  footerAccent: SeasonalAssetSpec & {
    className: string;
  };
  divider: SeasonalAssetSpec;
}

/**
 * Configuration-driven visual asset registry for all 7 Vietnamese holidays.
 * All imagery is served as lightweight, minimalist transparent SVGs under /seasonal/<eventId>/
 * and loaded lazily so zero bytes are fetched outside active holiday windows.
 * Opacities and outer-margin placements are calibrated so text and cards always stay sharp.
 */
export const SEASONAL_THEME_ASSETS: Record<SeasonalEventId, SeasonalThemeVisualConfig> = {
  'tet-nguyen-dan': {
    heroCorner: {
      src: '/seasonal/tet-nguyen-dan/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-12 -right-12 w-56 sm:top-14 sm:-right-6 sm:w-72 lg:right-0 lg:w-[22rem] opacity-35 sm:opacity-65 dark:opacity-30 sm:dark:opacity-55',
      floatClass: 'seasonal-float-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/tet-nguyen-dan/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-36 opacity-30 dark:opacity-25',
    },
    footerAccent: {
      src: '/seasonal/tet-nguyen-dan/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-25 dark:opacity-20',
    },
    divider: {
      src: '/seasonal/tet-nguyen-dan/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'quoc-khanh': {
    heroCorner: {
      src: '/seasonal/quoc-khanh/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-12 -right-12 w-56 sm:top-14 sm:-right-6 sm:w-72 lg:right-2 lg:w-[21rem] opacity-30 sm:opacity-60 dark:opacity-28 sm:dark:opacity-50',
      floatClass: 'seasonal-float-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/quoc-khanh/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-32 opacity-25 dark:opacity-22',
    },
    footerAccent: {
      src: '/seasonal/quoc-khanh/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-22 dark:opacity-18',
    },
    divider: {
      src: '/seasonal/quoc-khanh/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'trung-thu': {
    heroCorner: {
      src: '/seasonal/trung-thu/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-12 -right-10 w-56 sm:top-14 sm:-right-4 sm:w-72 lg:right-2 lg:w-[21rem] opacity-35 sm:opacity-65 dark:opacity-32 sm:dark:opacity-58',
      floatClass: 'seasonal-sway-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/trung-thu/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-36 opacity-30 dark:opacity-28',
    },
    footerAccent: {
      src: '/seasonal/trung-thu/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-25 dark:opacity-22',
    },
    divider: {
      src: '/seasonal/trung-thu/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'giai-phong-mien-nam': {
    heroCorner: {
      src: '/seasonal/giai-phong-mien-nam/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-12 -right-12 w-56 sm:top-14 sm:-right-6 sm:w-72 lg:right-2 lg:w-[21rem] opacity-32 sm:opacity-60 dark:opacity-28 sm:dark:opacity-52',
      floatClass: 'seasonal-float-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/giai-phong-mien-nam/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-36 opacity-28 dark:opacity-22',
    },
    footerAccent: {
      src: '/seasonal/giai-phong-mien-nam/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-22 dark:opacity-18',
    },
    divider: {
      src: '/seasonal/giai-phong-mien-nam/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'gio-to-hung-vuong': {
    heroCorner: {
      src: '/seasonal/gio-to-hung-vuong/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-10 -right-14 w-56 sm:top-12 sm:-right-8 sm:w-72 lg:right-0 lg:w-[22rem] opacity-30 sm:opacity-52 dark:opacity-26 sm:dark:opacity-45',
      floatClass: 'seasonal-float-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/gio-to-hung-vuong/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-32 opacity-25 dark:opacity-22',
    },
    footerAccent: {
      src: '/seasonal/gio-to-hung-vuong/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-22 dark:opacity-18',
    },
    divider: {
      src: '/seasonal/gio-to-hung-vuong/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'giang-sinh': {
    heroCorner: {
      src: '/seasonal/giang-sinh/hero-corner.svg',
      width: 420,
      height: 320,
      className:
        'top-16 -right-8 w-52 sm:top-20 sm:-right-2 sm:w-68 lg:right-2 lg:w-[20rem] opacity-35 sm:opacity-65 dark:opacity-32 sm:dark:opacity-58',
      floatClass: '',
    },
    heroSecondaryCorner: {
      src: '/seasonal/giang-sinh/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-2 left-4 w-36 opacity-35 dark:opacity-30',
    },
    footerAccent: {
      src: '/seasonal/giang-sinh/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-2 right-2 sm:right-8 w-36 sm:w-44 opacity-30 dark:opacity-25',
    },
    divider: {
      src: '/seasonal/giang-sinh/divider.svg',
      width: 600,
      height: 40,
    },
  },

  'tet-duong-lich': {
    heroCorner: {
      src: '/seasonal/tet-duong-lich/hero-corner.svg',
      width: 420,
      height: 300,
      className:
        'top-12 -right-12 w-56 sm:top-14 sm:-right-4 sm:w-72 lg:right-2 lg:w-[21rem] opacity-35 sm:opacity-65 dark:opacity-32 sm:dark:opacity-58',
      floatClass: 'seasonal-float-gentle',
    },
    heroSecondaryCorner: {
      src: '/seasonal/tet-duong-lich/corner-accent.svg',
      width: 220,
      height: 200,
      className: 'hidden lg:block bottom-4 left-4 w-32 opacity-28 dark:opacity-25',
    },
    footerAccent: {
      src: '/seasonal/tet-duong-lich/corner-accent.svg',
      width: 220,
      height: 200,
      className: '-bottom-4 right-2 sm:right-8 w-36 sm:w-44 opacity-22 dark:opacity-20',
    },
    divider: {
      src: '/seasonal/tet-duong-lich/divider.svg',
      width: 600,
      height: 40,
    },
  },
};
