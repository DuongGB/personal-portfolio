import type { SeasonalEventId } from './types';

/**
 * Crisp 16px vector emblems for banners, switcher rows, and footer credits.
 * When `monochrome` is true (e.g. inside colored switcher swatches), never reference
 * global active-theme CSS variables so each holiday's icon stays high-contrast and accurate.
 */
export function SeasonalEmblemIcon({
  eventId,
  className = 'h-4 w-4',
  monochrome = false,
}: {
  eventId: SeasonalEventId;
  className?: string;
  monochrome?: boolean;
}) {
  const secondaryFill = monochrome ? '#FEF08A' : 'var(--season-secondary)';
  const centerCutout = monochrome ? 'currentColor' : 'var(--bg-surface)';

  switch (eventId) {
    case 'tet-nguyen-dan':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="6.5" r="3" fill="currentColor" opacity="0.92" />
          <circle cx="17.2" cy="10.3" r="3" fill="currentColor" opacity="0.92" />
          <circle cx="15.2" cy="16.4" r="3" fill="currentColor" opacity="0.92" />
          <circle cx="8.8" cy="16.4" r="3" fill="currentColor" opacity="0.92" />
          <circle cx="6.8" cy="10.3" r="3" fill="currentColor" opacity="0.92" />
          <circle cx="12" cy="12" r="2.1" fill={secondaryFill} />
        </svg>
      );
    case 'quoc-khanh':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,2.5 14.8,9 21.8,9.4 16.4,14 18.1,21 12,17.2 5.9,21 7.6,14 2.2,9.4 9.2,9"
            fill={secondaryFill}
            stroke={monochrome ? '#FEF08A' : 'currentColor'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'trung-thu':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
          <polygon
            points="12,6.5 13.5,10.2 17.5,10.5 14.4,13 15.4,16.8 12,14.7 8.6,16.8 9.6,13 6.5,10.5 10.5,10.2"
            fill="currentColor"
            opacity="0.92"
          />
        </svg>
      );
    case 'giai-phong-mien-nam':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 17C7.5 13.5 11 11 19 8.5C15.5 12 13.5 15 11.5 18.5C10.5 16 8 15.5 4 17Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="7.5,4.5 8.4,6.7 10.8,6.8 8.9,8.3 9.5,10.6 7.5,9.3 5.5,10.6 6.1,8.3 4.2,6.8 6.6,6.7"
            fill={secondaryFill}
          />
        </svg>
      );
    case 'gio-to-hung-vuong':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'giang-sinh':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill={centerCutout} stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'tet-duong-lich':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L13.8 9.2L20.5 11L13.8 12.8L12 19.5L10.2 12.8L3.5 11L10.2 9.2L12 2.5Z"
            fill="currentColor"
          />
          <circle cx="18.5" cy="5.5" r="1.4" fill={secondaryFill} />
        </svg>
      );
  }
}

/**
 * Refined, Hero-scoped architectural vector illustrations & subtle background patterns.
 * Positioned strictly along upper-right / outer margins so text and CTAs remain unobstructed.
 */
export function SeasonalHeroArtwork({ eventId }: { eventId: SeasonalEventId }) {
  switch (eventId) {
    case 'tet-nguyen-dan':
      return (
        /* Fine-line Apricot (Hoa Mai) & Peach (Hoa Đào) corner branch */
        <svg
          className="pointer-events-none absolute top-14 -right-6 h-56 w-72 sm:top-16 sm:right-2 sm:h-64 sm:w-80 opacity-45 sm:opacity-85 dark:opacity-35 sm:dark:opacity-75"
          viewBox="0 0 320 240"
          fill="none"
          aria-hidden="true"
        >
          {/* Delicate ink branches */}
          <path
            d="M320 18C268 36 226 62 174 96M248 48C226 30 198 24 176 28M210 72C194 98 176 116 146 130M276 34C266 58 258 76 238 92"
            stroke="var(--ink-secondary)"
            strokeOpacity="0.34"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Hoa Mai (golden apricot blossoms) */}
          <g transform="translate(248, 46)">
            <circle cx="0" cy="-7" r="5" fill="#F59E0B" />
            <circle cx="6.7" cy="-2.2" r="5" fill="#FBBF24" />
            <circle cx="4.1" cy="5.7" r="5" fill="#F59E0B" />
            <circle cx="-4.1" cy="5.7" r="5" fill="#FBBF24" />
            <circle cx="-6.7" cy="-2.2" r="5" fill="#F59E0B" />
            <circle cx="0" cy="0" r="2.6" fill="#92400E" />
          </g>
          <g transform="translate(292, 26) scale(0.78)">
            <circle cx="0" cy="-7" r="5" fill="#FBBF24" />
            <circle cx="6.7" cy="-2.2" r="5" fill="#F59E0B" />
            <circle cx="4.1" cy="5.7" r="5" fill="#FBBF24" />
            <circle cx="-4.1" cy="5.7" r="5" fill="#F59E0B" />
            <circle cx="-6.7" cy="-2.2" r="5" fill="#FBBF24" />
            <circle cx="0" cy="0" r="2.5" fill="#92400E" />
          </g>
          {/* Hoa Đào (peach blossoms) */}
          <g transform="translate(178, 94) scale(0.92)">
            <circle cx="0" cy="-7" r="5" fill="#F43F5E" />
            <circle cx="6.7" cy="-2.2" r="5" fill="#FB7185" />
            <circle cx="4.1" cy="5.7" r="5" fill="#F43F5E" />
            <circle cx="-4.1" cy="5.7" r="5" fill="#FB7185" />
            <circle cx="-6.7" cy="-2.2" r="5" fill="#F43F5E" />
            <circle cx="0" cy="0" r="2.5" fill="#FDE047" />
          </g>
          <g transform="translate(238, 92) scale(0.68)">
            <circle cx="0" cy="-7" r="5" fill="#FB7185" />
            <circle cx="6.7" cy="-2.2" r="5" fill="#FDA4AF" />
            <circle cx="4.1" cy="5.7" r="5" fill="#FB7185" />
            <circle cx="-4.1" cy="5.7" r="5" fill="#FDA4AF" />
            <circle cx="-6.7" cy="-2.2" r="5" fill="#FB7185" />
            <circle cx="0" cy="0" r="2.4" fill="#FDE047" />
          </g>
          {/* Tiny buds */}
          <circle cx="150" cy="128" r="3.2" fill="#F59E0B" opacity="0.85" />
          <circle cx="182" cy="28" r="2.8" fill="#FB7185" opacity="0.85" />
        </svg>
      );

    case 'quoc-khanh':
      return (
        <svg
          className="pointer-events-none absolute top-16 -right-10 h-64 w-64 sm:right-6 sm:h-80 sm:w-80 opacity-[0.16] dark:opacity-[0.20]"
          viewBox="0 0 260 260"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="130" cy="130" r="112" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="130" cy="130" r="88" stroke="var(--season-secondary)" strokeWidth="1" opacity="0.7" />
          <polygon
            points="130,36 153,102 222,102 166,143 187,210 130,169 73,210 94,143 38,102 107,102"
            fill="var(--season-secondary)"
            fillOpacity="0.42"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'trung-thu':
      return (
        <svg
          className="pointer-events-none absolute top-14 -right-4 h-64 w-64 sm:right-6 sm:h-72 sm:w-72 opacity-80 dark:opacity-75"
          viewBox="0 0 260 260"
          fill="none"
          aria-hidden="true"
        >
          {/* Full moon with soft halo */}
          <circle cx="176" cy="84" r="52" fill="var(--accent)" fillOpacity="0.09" />
          <circle cx="176" cy="84" r="34" fill="#F59E0B" fillOpacity="0.24" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Minimalist cloud line */}
          <path
            d="M126 112H208C214 112 218 108 218 104C218 100 214 96 208 96H194"
            stroke="var(--ink-secondary)"
            strokeOpacity="0.22"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Fine-line hanging star lantern (đèn ông sao) */}
          <line x1="94" y1="0" x2="94" y2="78" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="94" cy="108" r="29" stroke="var(--accent)" strokeOpacity="0.42" strokeWidth="1.3" />
          <polygon
            points="94,81 101,99 120,100 105,112 110,130 94,119 78,130 83,112 68,100 87,99"
            fill="#F59E0B"
            fillOpacity="0.22"
            stroke="var(--accent)"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <line x1="94" y1="137" x2="94" y2="162" stroke="#D97706" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'giai-phong-mien-nam':
      return (
        <svg
          className="pointer-events-none absolute top-16 -right-8 h-64 w-72 sm:right-6 opacity-[0.18] dark:opacity-[0.22]"
          viewBox="0 0 280 220"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimalist peace dove line-art & golden star */}
          <path
            d="M48 164C98 136 146 108 232 66C198 108 172 140 144 176C134 150 102 146 48 164Z"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M116 126C124 88 152 60 184 44"
            stroke="var(--accent)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 5"
          />
          <polygon
            points="92,42 99,61 119,61 103,73 109,92 92,80 75,92 81,73 65,61 85,61"
            fill="var(--season-secondary)"
            fillOpacity="0.55"
          />
        </svg>
      );

    case 'gio-to-hung-vuong':
      return (
        <svg
          className="pointer-events-none absolute top-12 -right-14 h-72 w-72 sm:right-2 sm:h-80 sm:w-80 opacity-[0.14] dark:opacity-[0.18]"
          viewBox="0 0 280 280"
          fill="none"
          aria-hidden="true"
        >
          {/* Concentric Đông Sơn bronze drum geometric motif */}
          <circle cx="140" cy="140" r="126" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="140" cy="140" r="108" stroke="var(--season-secondary)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="140" cy="140" r="84" stroke="var(--accent)" strokeWidth="1.4" />
          <circle cx="140" cy="140" r="62" stroke="var(--season-secondary)" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="140" cy="140" r="24" fill="var(--accent)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="1.4" />
          {/* 12 solar rays */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 140 + Math.cos(angle) * 28;
            const y1 = 140 + Math.sin(angle) * 28;
            const x2 = 140 + Math.cos(angle) * 58;
            const y2 = 140 + Math.sin(angle) * 58;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );

    case 'giang-sinh':
      return (
        <svg
          className="pointer-events-none absolute top-14 -right-6 h-60 w-64 sm:right-4 opacity-70 dark:opacity-60"
          viewBox="0 0 260 240"
          fill="none"
          aria-hidden="true"
        >
          {/* Fine-line pine sprig & crystalline snowflakes */}
          <path
            d="M258 24C220 44 190 66 154 96M228 42L218 22M208 55L194 36M188 70L172 52M224 46L242 58M202 60L220 74M180 76L196 92"
            stroke="var(--accent)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="212" cy="52" r="3.4" fill="var(--season-secondary)" opacity="0.78" />
          <circle cx="192" cy="68" r="3" fill="var(--season-secondary)" opacity="0.72" />
          <g transform="translate(118, 62)" stroke="var(--accent)" strokeOpacity="0.32" strokeWidth="1.3">
            <path d="M0 -18V18M-15.6 -9L15.6 9M15.6 -9L-15.6 9" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4" fill="var(--bg-canvas)" />
          </g>
        </svg>
      );

    case 'tet-duong-lich':
      return (
        <svg
          className="pointer-events-none absolute top-14 -right-6 h-64 w-64 sm:right-4 opacity-[0.22] dark:opacity-[0.26]"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="136" cy="96" r="68" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 6" />
          <path
            d="M136 28L144 88L204 96L144 104L136 164L128 104L68 96L128 88L136 28Z"
            fill="var(--accent)"
            fillOpacity="0.32"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <path
            d="M72 48L75 62L89 65L75 68L72 82L69 68L55 65L69 62L72 48Z"
            fill="var(--accent)"
            fillOpacity="0.55"
          />
        </svg>
      );
  }
}

/**
 * Ultra-subtle full-page repeating cultural SVG pattern rendered on the fixed global backdrop.
 * Kept at low opacity (3.5%–6%) so text and cards stay crystal-clear across every section.
 */
export function SeasonalPagePattern({ eventId }: { eventId: SeasonalEventId }) {
  const patternId = `seasonal-page-pattern-${eventId}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] dark:opacity-[0.06]"
      aria-hidden="true"
    >
      <defs>
        {eventId === 'tet-nguyen-dan' && (
          <pattern id={patternId} width="96" height="96" patternUnits="userSpaceOnUse">
            <rect x="8" y="8" width="80" height="80" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <rect x="20" y="20" width="56" height="56" fill="none" stroke="var(--season-secondary)" strokeWidth="0.8" />
            <path d="M48 8V88M8 48H88" stroke="var(--accent)" strokeWidth="0.6" opacity="0.7" />
            <circle cx="48" cy="48" r="6" fill="none" stroke="var(--season-secondary)" strokeWidth="0.9" />
          </pattern>
        )}

        {eventId === 'quoc-khanh' && (
          <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M0 120L120 0" stroke="var(--accent)" strokeWidth="0.7" opacity="0.6" />
            <polygon
              points="60,34 65,50 82,50 68,60 73,76 60,66 47,76 52,60 38,50 55,50"
              fill="none"
              stroke="var(--season-secondary)"
              strokeWidth="1.1"
            />
          </pattern>
        )}

        {eventId === 'trung-thu' && (
          <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
            <circle cx="60" cy="60" r="24" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <circle cx="60" cy="60" r="34" fill="none" stroke="var(--season-secondary)" strokeWidth="0.7" strokeDasharray="3 5" />
            <path d="M16 92C28 84 42 84 54 92C66 100 80 100 92 92" fill="none" stroke="var(--accent)" strokeWidth="0.8" />
          </pattern>
        )}

        {eventId === 'giai-phong-mien-nam' && (
          <pattern id={patternId} width="112" height="112" patternUnits="userSpaceOnUse">
            <path d="M0 56H112" stroke="var(--accent)" strokeWidth="0.6" strokeDasharray="4 8" />
            <polygon
              points="56,22 60,34 73,34 63,41 66,53 56,46 46,53 49,41 39,34 52,34"
              fill="none"
              stroke="var(--season-secondary)"
              strokeWidth="1"
            />
            <path d="M22 86C42 74 70 74 90 86" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
          </pattern>
        )}

        {eventId === 'gio-to-hung-vuong' && (
          <pattern id={patternId} width="128" height="128" patternUnits="userSpaceOnUse">
            <circle cx="64" cy="64" r="46" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <circle cx="64" cy="64" r="30" fill="none" stroke="var(--season-secondary)" strokeWidth="0.8" strokeDasharray="3 4" />
            <circle cx="64" cy="64" r="10" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
            <path d="M64 18V34M64 94V110M18 64H34M94 64H110" stroke="var(--accent)" strokeWidth="0.9" />
          </pattern>
        )}

        {eventId === 'giang-sinh' && (
          <pattern id={patternId} width="104" height="104" patternUnits="userSpaceOnUse">
            <g transform="translate(52,52)" stroke="var(--accent)" strokeWidth="0.9">
              <path d="M0 -18V18M-15.6 -9L15.6 9M15.6 -9L-15.6 9" strokeLinecap="round" />
              <circle cx="0" cy="0" r="4" fill="none" stroke="var(--season-secondary)" />
            </g>
            <circle cx="14" cy="18" r="2" fill="var(--accent)" opacity="0.65" />
            <circle cx="88" cy="84" r="1.8" fill="var(--season-secondary)" opacity="0.65" />
          </pattern>
        )}

        {eventId === 'tet-duong-lich' && (
          <pattern id={patternId} width="112" height="112" patternUnits="userSpaceOnUse">
            <path
              d="M56 26L59 53L86 56L59 59L56 86L53 59L26 56L53 53L56 26Z"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.9"
            />
            <circle cx="18" cy="22" r="1.8" fill="var(--season-secondary)" />
            <circle cx="94" cy="90" r="1.8" fill="var(--accent)" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Refined hairline garland & subtle corner flourish rendered inside the frosted Navbar.
 */
export function SeasonalNavbarAccent({ eventId }: { eventId: SeasonalEventId }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-none sm:rounded-full"
    >
      {/* Luminous seasonal top hairline accent thread */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-85"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, var(--accent) 28%, var(--season-secondary) 50%, var(--accent) 72%, transparent 96%)',
        }}
      />

      {/* Subtle warm tint sheen inside frosted bar */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: 'var(--season-banner-bg)',
        }}
      />

      {/* Delicate desktop edge accent motif (right shoulder, clear of text/buttons) */}
      <div className="hidden lg:block absolute -right-1 top-1/2 -translate-y-1/2 opacity-20 text-[var(--accent)]">
        <SeasonalEmblemIcon eventId={eventId} className="h-12 w-12" />
      </div>
    </div>
  );
}

/**
 * Tasteful miniature cultural motif tucked in the upper-right of the AI Chatbot panel header.
 */
export function SeasonalChatHeaderAccent({ eventId }: { eventId: SeasonalEventId }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft top festive hairline inside chat panel */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-85"
        style={{
          background:
            'linear-gradient(90deg, var(--accent), var(--season-secondary), var(--accent))',
        }}
      />

      {/* Delicate right-corner emblem watermark behind header */}
      <div className="absolute -right-2 -top-2 opacity-[0.16] text-[var(--accent)]">
        <SeasonalEmblemIcon eventId={eventId} className="h-16 w-16" />
      </div>
    </div>
  );
}
