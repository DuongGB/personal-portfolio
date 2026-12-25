import { useId } from 'react';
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
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="6.4" stroke="currentColor" strokeWidth="1" strokeDasharray="1.8 1.8" />
          <circle cx="12" cy="12" r="2.2" fill={secondaryFill} />
          {/* 8-ray Đông Sơn solar star */}
          <path
            d="M12 5.2L13 9.5L12 10L11 9.5Z M12 18.8L13 14.5L12 14L11 14.5Z M5.2 12L9.5 11L10 12L9.5 13Z M18.8 12L14.5 11L14 12L14.5 13Z M7.2 7.2L10.3 9.7L9.7 10.3Z M16.8 16.8L13.7 14.3L14.3 13.7Z M16.8 7.2L14.3 10.3L13.7 9.7Z M7.2 16.8L9.7 13.7L10.3 14.3Z"
            fill="currentColor"
          />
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
 * Ultra-subtle full-page repeating cultural SVG pattern rendered on the fixed global backdrop.
 * Kept at low opacity (3.5%–6%) so text and cards stay crystal-clear across every section.
 */
export function SeasonalPagePattern({ eventId }: { eventId: SeasonalEventId }) {
  const patternId = `seasonal-page-pattern-${eventId}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.03] dark:opacity-[0.04]"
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
          <pattern id={patternId} width="160" height="160" patternUnits="userSpaceOnUse">
            <g transform="translate(80, 80)">
              <circle cx="0" cy="0" r="62" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="56" fill="none" stroke="var(--season-secondary)" strokeWidth="0.7" strokeDasharray="2.5 3" />
              <circle cx="0" cy="0" r="34" fill="none" stroke="var(--accent)" strokeWidth="0.8" />
              <circle cx="0" cy="0" r="11" fill="none" stroke="var(--accent)" strokeWidth="0.9" />
              {/* 8-ray Đông Sơn sun star */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <polygon
                  key={`p-ray-${deg}`}
                  points="0,-32 2.8,-11 -2.8,-11"
                  fill="var(--accent)"
                  fillOpacity="0.55"
                  transform={`rotate(${deg})`}
                />
              ))}
              {/* 6 Đông Sơn Lac Birds (Chim Lạc / Chim Hạc) flying around the drum */}
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                  key={`p-lac-${deg}`}
                  d="M-13,-46 L-5.5,-46.8 L-2,-49 L-3.5,-46.5 L1.5,-46 L4.5,-52.5 L6.5,-52 L3.5,-45.5 L11,-44.5 L6,-43.5 L9,-41.5 L3,-43.2 L1,-37.5 L-1,-38 L0,-44.2 L-5.5,-45.2 Z"
                  fill="var(--accent)"
                  fillOpacity="0.7"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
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
 * Expressive festive accessory perched on the top-left corner of the `DN` brand mark:
 * - Giáng sinh: Santa hat (nón Noel) tilted over the brand corner
 * - Tết Nguyên Đán: Hoa Mai & Hoa Đào spring blossom cluster
 * - Quốc Khánh 2/9: Waving Vietnamese red flag with golden star
 * - Trung Thu: Traditional 5-point star lantern (đèn ông sao)
 * - 30/4 – 1/5: Red-and-blue liberation flag with golden star
 * - Giỗ Tổ Hùng Vương: Lạc Việt feathered bronze headdress (mũ lông chim Lạc)
 * - Tết Dương lịch: Champagne gold New Year party hat
 */
export function SeasonalBrandAccessory({ eventId }: { eventId: SeasonalEventId }) {
  const uid = useId();
  const santaRedId = `${uid}-santa-red`;
  const santaFurId = `${uid}-santa-fur`;
  const nyGoldId = `${uid}-ny-gold`;

  switch (eventId) {
    case 'giang-sinh':
      return (
        <svg
          viewBox="0 0 38 34"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-3.5 z-20 h-7 w-8 -rotate-[12deg] drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
        >
          <defs>
            <linearGradient id={santaRedId} x1="8" y1="4" x2="28" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="55%" stopColor="#C81E1E" />
              <stop offset="100%" stopColor="#881313" />
            </linearGradient>
            <linearGradient id={santaFurId} x1="8" y1="19" x2="32" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E7E5E4" />
            </linearGradient>
          </defs>
          {/* Hat crown curving gracefully to the left */}
          <path
            d="M11 21C11.5 11.5 16.5 4.5 23.5 4.8C29 5 31.8 11.2 31.5 19.5C24.5 18.8 17.2 19.2 11 21Z"
            fill={`url(#${santaRedId})`}
          />
          {/* Drooping tail tip */}
          <path
            d="M21 5C14.5 4.2 8.5 9.2 6.8 17.5C8.5 16.2 11 15.2 13.5 14.8C14.8 10.6 17.5 7.4 21 5Z"
            fill="#B91C1C"
          />
          {/* Subtle velvet fold highlight */}
          <path
            d="M18 9.2C20.8 7.6 24.4 8.2 26.6 11.4"
            stroke="#FCA5A5"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Fluffy white pom-pom */}
          <circle cx="6.2" cy="18.6" r="3.4" fill="#FFFDF9" stroke="#E7E5E4" strokeWidth="0.7" />
          {/* Soft fur trim band */}
          <rect
            x="9.5"
            y="18.5"
            width="23.5"
            height="6.4"
            rx="3.2"
            transform="rotate(-5 9.5 18.5)"
            fill={`url(#${santaFurId})`}
            stroke="#D6D3D1"
            strokeWidth="0.6"
          />
        </svg>
      );

    case 'tet-nguyen-dan':
      return (
        <svg
          viewBox="0 0 36 32"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-3 z-20 h-6 w-7 drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.22)]"
        >
          {/* Delicate twig */}
          <path d="M6 21C12 16 19 14 28 15" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
          {/* Spring leaf */}
          <path d="M21 14.5C23 11 27 10 29.5 11.5C27.5 14 24.5 15.2 21 14.5Z" fill="#16A34A" />
          {/* Golden Apricot Blossom (Hoa Mai) */}
          <g transform="translate(13, 14)">
            <circle cx="0" cy="-4.6" r="3.2" fill="#FBBF24" />
            <circle cx="4.4" cy="-1.4" r="3.2" fill="#F59E0B" />
            <circle cx="2.7" cy="3.8" r="3.2" fill="#FBBF24" />
            <circle cx="-2.7" cy="3.8" r="3.2" fill="#F59E0B" />
            <circle cx="-4.4" cy="-1.4" r="3.2" fill="#FBBF24" />
            <circle cx="0" cy="0" r="1.8" fill="#B91C1C" />
          </g>
          {/* Pink Peach Blossom (Hoa Đào) */}
          <g transform="translate(23.5, 17) scale(0.76)">
            <circle cx="0" cy="-4.4" r="3" fill="#FB7185" />
            <circle cx="4.2" cy="-1.4" r="3" fill="#F43F5E" />
            <circle cx="2.6" cy="3.6" r="3" fill="#FB7185" />
            <circle cx="-2.6" cy="3.6" r="3" fill="#F43F5E" />
            <circle cx="-4.2" cy="-1.4" r="3" fill="#FB7185" />
            <circle cx="0" cy="0" r="1.6" fill="#FEF08A" />
          </g>
        </svg>
      );

    case 'quoc-khanh':
      return (
        <svg
          viewBox="0 0 36 32"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-3 z-20 h-6 w-7 -rotate-[8deg] drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.25)]"
        >
          {/* Flagpole */}
          <path d="M9 28L12.5 6" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12.6" cy="5.5" r="1.5" fill="#FACC15" />
          {/* Waving red flag */}
          <path
            d="M12.5 7.5C17.5 6 22 9.5 28.5 8L26.5 19.5C20.5 21 16 17.5 10.8 19Z"
            fill="#DA251D"
            stroke="#991B1B"
            strokeWidth="0.6"
          />
          {/* Golden 5-point star */}
          <polygon
            points="19.8,10.2 20.8,13 23.7,13.1 21.4,14.8 22.2,17.6 19.8,16 17.4,17.6 18.2,14.8 15.9,13.1 18.8,13"
            fill="#FACC15"
          />
        </svg>
      );

    case 'trung-thu':
      return (
        <svg
          viewBox="0 0 34 34"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-3 z-20 h-6 w-6 -rotate-[10deg] drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.26)]"
        >
          {/* Bamboo outer ring of Đèn Ông Sao */}
          <circle cx="17" cy="15" r="10.5" fill="#FEF3C7" fillOpacity="0.92" stroke="#D97706" strokeWidth="1.4" />
          {/* 5-point red star */}
          <polygon
            points="17,5.2 19.7,12.2 27,12.6 21.3,17.2 23.2,24.4 17,20.2 10.8,24.4 12.7,17.2 7,12.6 14.3,12.2"
            fill="#DC2626"
            stroke="#F59E0B"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="15.2" r="2.2" fill="#FDE047" />
          {/* Tassel */}
          <path d="M17 25.5V31" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'giai-phong-mien-nam':
      return (
        <svg
          viewBox="0 0 36 32"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-3 z-20 h-6 w-7 -rotate-[8deg] drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.25)]"
        >
          <path d="M9 28L12.5 6" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12.6" cy="5.5" r="1.5" fill="#FACC15" />
          {/* Upper red half */}
          <path d="M12.5 7.5C17.5 6 22 9.5 28.5 8L27.5 13.8C21.5 15.2 17 11.8 11.6 13.2Z" fill="#DC2626" />
          {/* Lower blue half */}
          <path d="M11.6 13.2C17 11.8 21.5 15.2 27.5 13.8L26.5 19.5C20.5 21 16 17.5 10.8 19Z" fill="#2563EB" />
          {/* Golden star */}
          <polygon
            points="19.8,10.2 20.8,13 23.7,13.1 21.4,14.8 22.2,17.6 19.8,16 17.4,17.6 18.2,14.8 15.9,13.1 18.8,13"
            fill="#FACC15"
          />
        </svg>
      );

    case 'gio-to-hung-vuong':
      return (
        <svg
          viewBox="0 0 38 34"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-3.5 z-20 h-7 w-8 -rotate-[12deg] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
        >
          {/* Lạc Việt feathered crown (Mũ lông chim Lạc) */}
          <path d="M17 16C13 10 9 7.5 6 8.5C9.5 11.5 12 14.5 14 18Z" fill="#F59E0B" stroke="#9A3412" strokeWidth="0.7" />
          <path d="M20 15C18.5 8 18.5 4.5 20.5 3C22 6 22.5 10 22 15.5Z" fill="#FBBF24" stroke="#9A3412" strokeWidth="0.7" />
          <path d="M23 16C26 10.5 30 8 33 9.2C29.5 12 27 15 25 18Z" fill="#F59E0B" stroke="#9A3412" strokeWidth="0.7" />
          {/* Bronze headband */}
          <path
            d="M10 21C14 17.5 25 17.5 29 21L28 24.5C24 22 15 22 11 24.5Z"
            fill="#B45309"
            stroke="#7C2D12"
            strokeWidth="0.8"
          />
          {/* Mini solar medallion */}
          <circle cx="19.5" cy="20.8" r="2.2" fill="#FEF08A" stroke="#9A3412" strokeWidth="0.7" />
        </svg>
      );

    case 'tet-duong-lich':
      return (
        <svg
          viewBox="0 0 36 34"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-3.5 z-20 h-7 w-7 -rotate-[14deg] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
        >
          <defs>
            <linearGradient id={nyGoldId} x1="10" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          {/* Party cone */}
          <path d="M18 5L29 24.5C22.5 26.2 14.5 26 9 24Z" fill={`url(#${nyGoldId})`} stroke="#92400E" strokeWidth="0.7" />
          {/* Festive diagonal stripes */}
          <path d="M14.5 14.5L23.2 16.2M11.8 19.6L26 21.8" stroke="#FEF9C3" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round" />
          {/* Star topper */}
          <path d="M18 1.5L19.1 4.4L22 5.5L19.1 6.6L18 9.5L16.9 6.6L14 5.5L16.9 4.4Z" fill="#FEF08A" />
        </svg>
      );
  }
}

/**
 * Refined hairline garland, frosted tint, and signature navbar decorations:
 * - Giáng sinh: Soft snow cap + animated Santa & reindeer sleigh gliding along the navbar top
 * - Tết Nguyên Đán: Climbing Hoa Đào (peach) & Hoa Mai (apricot) blossoms trailing along the navbar
 */
export function SeasonalNavbarAccent({
  eventId,
  motionPaused = false,
}: {
  eventId: SeasonalEventId;
  motionPaused?: boolean;
}) {
  return (
    <>
      {/* Inside frosted bar: luminous hairline & soft tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-none sm:rounded-full"
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] opacity-85"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, var(--accent) 28%, var(--season-secondary) 50%, var(--accent) 72%, transparent 96%)',
          }}
        />

        <div
          className="absolute inset-0 opacity-45"
          style={{
            background: 'var(--season-banner-bg)',
          }}
        />

        {eventId !== 'giang-sinh' && eventId !== 'tet-nguyen-dan' && (
          <div className="hidden lg:block absolute -right-1 top-1/2 -translate-y-1/2 opacity-20 text-[var(--accent)]">
            <SeasonalEmblemIcon eventId={eventId} className="h-12 w-12" />
          </div>
        )}
      </div>

      {/* Giáng sinh: Snow rim + Santa & Reindeer Sleigh riding along the navbar */}
      {eventId === 'giang-sinh' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 sm:inset-x-6 -top-[22px] z-20 h-[26px] overflow-hidden select-none"
          style={{
            maskImage: 'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)',
          }}
        >
          {/* Soft snow drift capping the top edge of the navbar */}
          <svg
            viewBox="0 0 1200 10"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-[5px] w-full opacity-90 drop-shadow-[0_1px_2px_rgba(148,163,184,0.35)]"
          >
            <path
              d="M0 10V5.5C65 2.5 130 6.5 210 4.5C295 2.2 385 6.8 480 4.2C575 1.8 665 6.4 760 4C855 1.8 945 6.5 1040 4.2C1110 2.5 1160 5 1200 4.5V10H0Z"
              fill="#F8FAFC"
            />
          </svg>

          {/* Animated Santa & Reindeer Sleigh */}
          <div
            className={
              motionPaused
                ? 'absolute bottom-[2px] left-[62%] -translate-x-1/2'
                : 'seasonal-sleigh-runner absolute bottom-[2px] inset-x-0'
            }
          >
            <svg
              viewBox="0 0 176 34"
              fill="none"
              className="h-[22px] w-[114px] sm:h-[25px] sm:w-[132px] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
            >
              {/* Magic stardust trail behind sleigh */}
              <circle cx="6" cy="21" r="1.3" fill="#FDE047" opacity="0.7" />
              <circle cx="13" cy="18" r="1" fill="#FEF08A" opacity="0.65" />
              <circle cx="18" cy="23" r="1.4" fill="#FBBF24" opacity="0.75" />
              <path d="M10 14L10.7 15.8L12.5 16.5L10.7 17.2L10 19L9.3 17.2L7.5 16.5L9.3 15.8Z" fill="#FEF08A" opacity="0.85" />

              {/* Gift sack & presents in sleigh */}
              <path d="M27 21C25 16 28 11.5 33 12C37 12.4 39.5 16 38.5 21Z" fill="#92400E" />
              <rect x="29" y="10.5" width="5" height="4.5" rx="0.8" fill="#16A34A" />
              <path d="M31.5 10.5V15M29 12.7H34" stroke="#FDE047" strokeWidth="0.9" />
              <rect x="34.5" y="12.5" width="4.2" height="4" rx="0.7" fill="#F59E0B" />

              {/* Santa Claus */}
              <ellipse cx="44.5" cy="17.5" rx="4.6" ry="5" fill="#DC2626" />
              <circle cx="45" cy="10.8" r="2.6" fill="#FED7AA" />
              {/* Santa white beard */}
              <path d="M43.2 12.2C44.2 14.5 47 14.5 47.8 12.4C46.5 12.8 44.5 12.8 43.2 12.2Z" fill="#FFFFFF" />
              {/* Santa hat */}
              <path d="M42.2 9.4C43.2 6.2 46.5 6 48 8.8Z" fill="#DC2626" />
              <rect x="42" y="8.8" width="6.2" height="1.7" rx="0.85" fill="#FFFFFF" />
              <circle cx="41.4" cy="8.2" r="1.1" fill="#FFFFFF" />

              {/* Sleigh body & golden runner */}
              <path
                d="M24 19C26 24.5 31 26.5 38 26.5H54C57.5 26.5 60 24.2 61.5 20.5C58 21.5 55.5 21.8 52.5 21.8H35C30.5 21.8 27.5 20.6 24 19Z"
                fill="#B91C1C"
                stroke="#7F1D1D"
                strokeWidth="0.8"
              />
              <path
                d="M25.5 20.2C29 22 33 22.8 53 22.8C56 22.8 58.2 22.4 60 21.5"
                stroke="#FBBF24"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Curved golden runners */}
              <path
                d="M22 30.2H58.5C62.5 30.2 65.5 28.4 66.5 25.6"
                stroke="#D97706"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path d="M33 26.5V30M49 26.5V30" stroke="#D97706" strokeWidth="1.4" />

              {/* Reins connecting Santa to reindeer */}
              <path d="M48 16.5C68 18.8 92 18.5 112 17.5" stroke="#FBBF24" strokeWidth="0.95" strokeOpacity="0.85" />
              <path d="M48 16.5C82 19.6 122 18.8 148 17.2" stroke="#FBBF24" strokeWidth="0.85" strokeOpacity="0.75" />

              {/* Reindeer 1 (Back) */}
              <g transform="translate(86, 1)">
                {/* Antlers */}
                <path d="M24.5 11L22.5 5.5M23.5 8.5L20.8 7.5M25.8 10.5L26.8 5.2M26.2 8L28.8 6.8" stroke="#78350F" strokeWidth="1.1" strokeLinecap="round" />
                {/* Body & neck */}
                <ellipse cx="14" cy="20.5" rx="9" ry="4.2" fill="#92400E" />
                <path d="M20.5 18.5L24.5 12.2L27.5 13.5L23.5 20.5Z" fill="#92400E" />
                <ellipse cx="27.2" cy="12.8" rx="3.4" ry="2.2" fill="#B45309" />
                {/* Tail */}
                <path d="M5.5 19.5L3 17.8" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
                {/* Galloping legs */}
                <path d="M8.5 23.2L4.2 29.2M11.5 23.8L9.5 29.8M18.5 23.5L22.8 29M20.8 22.8L26.2 27.6" stroke="#78350F" strokeWidth="1.7" strokeLinecap="round" />
                {/* Festive collar */}
                <path d="M21 16.8L24.5 18.2" stroke="#DC2626" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              {/* Reindeer 2 (Lead - Rudolph with glowing red nose!) */}
              <g transform="translate(124, 0)">
                {/* Antlers */}
                <path d="M24.5 11L22.5 5.2M23.5 8.5L20.8 7.4M25.8 10.5L27 5M26.2 8L29 6.6" stroke="#78350F" strokeWidth="1.15" strokeLinecap="round" />
                {/* Body & neck */}
                <ellipse cx="14" cy="20.5" rx="9.2" ry="4.3" fill="#B45309" />
                <path d="M20.5 18.5L24.5 12.2L27.5 13.5L23.5 20.5Z" fill="#B45309" />
                <ellipse cx="27.4" cy="12.8" rx="3.5" ry="2.2" fill="#C2621A" />
                {/* Rudolph glowing red nose */}
                <circle cx="31.2" cy="12.8" r="2.2" fill="#EF4444" opacity="0.35" />
                <circle cx="31.2" cy="12.8" r="1.25" fill="#EF4444" />
                {/* Tail */}
                <path d="M5.5 19.5L3 17.8" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
                {/* Galloping legs */}
                <path d="M8.5 23.2L4 28.8M11.5 23.8L9.5 29.8M18.5 23.5L23.2 28.8M20.8 22.8L26.5 27.2" stroke="#78350F" strokeWidth="1.7" strokeLinecap="round" />
                {/* Collar & golden bell */}
                <path d="M21 16.8L24.6 18.2" stroke="#DC2626" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="24.2" cy="18.6" r="1.2" fill="#FACC15" />
              </g>
            </svg>
          </div>
        </div>
      )}

      {/* Tết Nguyên Đán: Climbing Hoa Đào (left) & Hoa Mai (right) trailing along the navbar */}
      {eventId === 'tet-nguyen-dan' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-2.5 z-20 flex items-start justify-between overflow-x-clip px-2 sm:px-5 select-none"
        >
          {/* Left climbing Peach Blossom branch (Cây Đào leo dọc navbar) */}
          <svg
            viewBox="0 0 460 36"
            fill="none"
            className="h-6 w-[48%] max-w-[460px] sm:h-7 object-contain object-left drop-shadow-[0_1px_2px_rgba(120,53,15,0.18)]"
          >
            {/* Main climbing dark wood vine */}
            <path
              d="M4 26C38 14 74 10 124 14C178 18 228 9 288 13C344 17 392 10 452 15"
              stroke="#78350F"
              strokeOpacity="0.78"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Secondary delicate shoots */}
            <path
              d="M66 13C84 6 102 5 118 8M194 14C212 7 232 6 250 9M318 14C338 8 358 8 378 11M146 15C160 21 174 23 188 21"
              stroke="#92400E"
              strokeOpacity="0.65"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Fresh spring leaves */}
            <path d="M52 15C56 10 64 9 68 12C63 15 57 16 52 15Z" fill="#16A34A" fillOpacity="0.82" />
            <path d="M168 14C173 9 180 9 184 12C179 15 173 15.5 168 14Z" fill="#22C55E" fillOpacity="0.78" />
            <path d="M272 13C277 8 285 8 289 11C284 14 278 14.5 272 13Z" fill="#16A34A" fillOpacity="0.82" />
            <path d="M396 13C401 8 409 8 413 11C408 14 402 14.5 396 13Z" fill="#22C55E" fillOpacity="0.78" />

            {/* Hoa Đào blossoms (pink 5-petal flowers along the branch) */}
            {[
              { x: 34, y: 17, s: 0.9 },
              { x: 96, y: 9, s: 1.05 },
              { x: 158, y: 18, s: 0.82 },
              { x: 228, y: 10, s: 1.0 },
              { x: 304, y: 14, s: 0.88 },
              { x: 368, y: 11, s: 0.96 },
              { x: 432, y: 15, s: 0.78 },
            ].map((b, idx) => (
              <g key={`dao-${idx}`} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
                <circle cx="0" cy="-4.6" r="3.3" fill="#FB7185" />
                <circle cx="4.4" cy="-1.4" r="3.3" fill="#F43F5E" />
                <circle cx="2.7" cy="3.7" r="3.3" fill="#FDA4AF" />
                <circle cx="-2.7" cy="3.7" r="3.3" fill="#FB7185" />
                <circle cx="-4.4" cy="-1.4" r="3.3" fill="#F43F5E" />
                <circle cx="0" cy="0" r="1.8" fill="#FEF08A" />
              </g>
            ))}
            {/* Tiny pink buds */}
            <circle cx="126" cy="9" r="2.2" fill="#F43F5E" />
            <circle cx="258" cy="10" r="2" fill="#FB7185" />
            <circle cx="338" cy="9" r="2.2" fill="#F43F5E" />
          </svg>

          {/* Right climbing Apricot Blossom branch (Cây Mai vàng leo dọc navbar) */}
          <svg
            viewBox="0 0 460 36"
            fill="none"
            className="h-6 w-[48%] max-w-[460px] sm:h-7 object-contain object-right drop-shadow-[0_1px_2px_rgba(120,53,15,0.18)]"
          >
            {/* Main climbing dark wood vine (mirrored from right) */}
            <path
              d="M456 26C422 14 386 10 336 14C282 18 232 9 172 13C116 17 68 10 8 15"
              stroke="#78350F"
              strokeOpacity="0.78"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Secondary delicate shoots */}
            <path
              d="M394 13C376 6 358 5 342 8M266 14C248 7 228 6 210 9M142 14C122 8 102 8 82 11M314 15C300 21 286 23 272 21"
              stroke="#92400E"
              strokeOpacity="0.65"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Fresh spring leaves */}
            <path d="M408 15C404 10 396 9 392 12C397 15 403 16 408 15Z" fill="#16A34A" fillOpacity="0.82" />
            <path d="M292 14C287 9 280 9 276 12C281 15 287 15.5 292 14Z" fill="#22C55E" fillOpacity="0.78" />
            <path d="M188 13C183 8 175 8 171 11C176 14 182 14.5 188 13Z" fill="#16A34A" fillOpacity="0.82" />
            <path d="M64 13C59 8 51 8 47 11C52 14 58 14.5 64 13Z" fill="#22C55E" fillOpacity="0.78" />

            {/* Hoa Mai blossoms (golden 5-petal flowers along the branch) */}
            {[
              { x: 426, y: 17, s: 0.92 },
              { x: 364, y: 9, s: 1.05 },
              { x: 302, y: 18, s: 0.84 },
              { x: 232, y: 10, s: 1.0 },
              { x: 156, y: 14, s: 0.88 },
              { x: 92, y: 11, s: 0.96 },
              { x: 28, y: 15, s: 0.8 },
            ].map((b, idx) => (
              <g key={`mai-${idx}`} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
                <circle cx="0" cy="-4.6" r="3.3" fill="#FBBF24" />
                <circle cx="4.4" cy="-1.4" r="3.3" fill="#F59E0B" />
                <circle cx="2.7" cy="3.7" r="3.3" fill="#FDE047" />
                <circle cx="-2.7" cy="3.7" r="3.3" fill="#FBBF24" />
                <circle cx="-4.4" cy="-1.4" r="3.3" fill="#F59E0B" />
                <circle cx="0" cy="0" r="1.8" fill="#B45309" />
              </g>
            ))}
            {/* Tiny golden buds */}
            <circle cx="334" cy="9" r="2.2" fill="#F59E0B" />
            <circle cx="202" cy="10" r="2" fill="#FBBF24" />
            <circle cx="122" cy="9" r="2.2" fill="#F59E0B" />
          </svg>
        </div>
      )}
    </>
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
