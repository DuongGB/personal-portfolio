import type { SeasonalEventId } from './types';

/**
 * Corner-framed minimalist seasonal card backdrop inspired by clean editorial vector stationery.
 * Decorations are strictly anchored to outer corners at balanced opacity so the center
 * content area (avatar, name, education, status) always maintains WCAG AAA readability
 * in both Light Mode and Dark Mode.
 */
export default function SeasonalProfileCardBackdrop({
  eventId,
}: {
  eventId: SeasonalEventId;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] select-none"
    >
      {/* Ultra-soft corner-only radial tint (keeps center surface clean & high-contrast) */}
      <div
        className="absolute -right-12 -top-12 h-44 w-44 rounded-full blur-2xl opacity-65 dark:opacity-45"
        style={{ background: 'var(--season-glow)' }}
      />
      <div
        className="absolute -bottom-14 -left-10 h-36 w-36 rounded-full blur-2xl opacity-45 dark:opacity-30"
        style={{ background: 'var(--season-glow-secondary, var(--season-glow))' }}
      />

      {/* Event-specific minimalist corner accents */}
      {eventId === 'tet-duong-lich' && (
        <>
          {/* Top-right starburst corner */}
          <svg
            viewBox="0 0 110 110"
            className="absolute -right-3 -top-3 h-24 w-24 opacity-45 dark:opacity-40"
            fill="none"
          >
            <g transform="translate(82, 28)" stroke="#C89F5D" strokeWidth="1.2" strokeLinecap="round">
              <line x1="0" y1="-10" x2="0" y2="-44" />
              <line x1="0" y1="10" x2="0" y2="44" />
              <line x1="-10" y1="0" x2="-44" y2="0" />
              <line x1="10" y1="0" x2="44" y2="0" />
              <line x1="-7" y1="-7" x2="-31" y2="-31" />
              <line x1="7" y1="7" x2="31" y2="31" />
              <line x1="7" y1="-7" x2="31" y2="-31" />
              <line x1="-7" y1="7" x2="-31" y2="31" />
              <circle cx="0" cy="0" r="2.5" fill="#E5C88B" />
            </g>
          </svg>
          {/* Bottom-right tiny 4-point star */}
          <svg
            viewBox="0 0 40 40"
            className="absolute bottom-3 right-3.5 h-5 w-5 opacity-55 dark:opacity-45"
            fill="none"
          >
            <path
              d="M20 6L22.5 17.5L34 20L22.5 22.5L20 34L17.5 22.5L6 20L17.5 17.5Z"
              fill="#C89F5D"
            />
          </svg>
        </>
      )}

      {eventId === 'tet-nguyen-dan' && (
        <>
          {/* Top-right delicate pink Hoa Đào twig */}
          <svg
            viewBox="0 0 120 96"
            className="absolute -right-1 -top-1 h-22 w-28 opacity-55 dark:opacity-45"
            fill="none"
          >
            <path d="M120 8C98 18 82 32 66 48" stroke="#7A4E41" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M94 22C82 16 70 16 58 20" stroke="#7A4E41" strokeWidth="1.3" strokeLinecap="round" />
            <g transform="translate(96, 20) scale(0.72)">
              <circle cx="0" cy="-7" r="5" fill="#F29CB0" />
              <circle cx="6.7" cy="-2.2" r="5" fill="#E97C97" />
              <circle cx="4.1" cy="5.7" r="5" fill="#F29CB0" />
              <circle cx="-4.1" cy="5.7" r="5" fill="#E97C97" />
              <circle cx="-6.7" cy="-2.2" r="5" fill="#F29CB0" />
              <circle cx="0" cy="0" r="2.2" fill="#F2C94C" />
            </g>
            <g transform="translate(72, 42) scale(0.58)">
              <circle cx="0" cy="-7" r="5" fill="#F2C94C" />
              <circle cx="6.7" cy="-2.2" r="5" fill="#E5B339" />
              <circle cx="4.1" cy="5.7" r="5" fill="#F2C94C" />
              <circle cx="-4.1" cy="5.7" r="5" fill="#E5B339" />
              <circle cx="-6.7" cy="-2.2" r="5" fill="#F2C94C" />
              <circle cx="0" cy="0" r="2.2" fill="#C83E4D" />
            </g>
          </svg>
          {/* Bottom-right tiny red lucky envelope */}
          <svg
            viewBox="0 0 40 48"
            className="absolute bottom-2.5 right-3 h-7 w-6 opacity-45 dark:opacity-38"
            fill="none"
          >
            <g transform="rotate(8 20 24)">
              <rect x="8" y="6" width="24" height="34" rx="3.5" fill="#C83E4D" />
              <path d="M8 14C16 20 24 20 32 14" stroke="#F6D58E" strokeWidth="1.2" />
              <circle cx="20" cy="24" r="4.5" fill="#E5B95C" />
            </g>
          </svg>
        </>
      )}

      {eventId === 'gio-to-hung-vuong' && (
        <>
          {/* Top-right flying terracotta Lac bird */}
          <svg
            viewBox="0 0 64 48"
            className="absolute right-3 top-3 h-9 w-12 opacity-45 dark:opacity-40"
            fill="none"
          >
            <path
              d="M12 18C24 14 36 12 46 6C40 16 36 22 30 28C40 28 50 30 58 36C46 36 36 36 26 34C18 40 8 44 2 44C10 36 14 28 12 18Z"
              fill="#9E4A2B"
            />
          </svg>
          {/* Bottom-right Đông Sơn bronze drum quarter-medallion */}
          <svg
            viewBox="0 0 110 110"
            className="absolute -bottom-6 -right-6 h-28 w-28 opacity-25 dark:opacity-25"
            fill="none"
          >
            <g transform="translate(82, 82)">
              <circle cx="0" cy="0" r="68" stroke="#9E4A2B" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="52" stroke="#B67B3E" strokeWidth="1.1" strokeDasharray="3 3" />
              <circle cx="0" cy="0" r="34" stroke="#9E4A2B" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="10" fill="#B67B3E" fillOpacity="0.4" stroke="#9E4A2B" strokeWidth="1.2" />
            </g>
          </svg>
        </>
      )}

      {eventId === 'giai-phong-mien-nam' && (
        <>
          {/* Top-right minimalist line-art peace dove */}
          <svg
            viewBox="0 0 80 64"
            className="absolute right-2.5 top-2.5 h-12 w-16 opacity-45 dark:opacity-40"
            fill="none"
          >
            <path
              d="M10 42C24 36 34 30 44 18C50 12 58 8 68 8C62 18 56 26 52 34C60 32 68 34 74 38C64 40 54 42 46 40C40 46 30 52 18 54C24 46 26 42 24 38C18 40 14 40 10 42Z"
              stroke="#C89F5D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          {/* Bottom-right tiny gold star & ribbon hint */}
          <svg
            viewBox="0 0 60 36"
            className="absolute bottom-2.5 right-3 h-6 w-10 opacity-45 dark:opacity-40"
            fill="none"
          >
            <path
              d="M4 22C18 14 32 16 46 26C50 29 54 30 58 29V33C53 34 48 33 43 30C30 21 18 19 4 26Z"
              fill="#B8323A"
            />
            <path d="M46 6L47.8 11.2L53 13L47.8 14.8L46 20L44.2 14.8L39 13L44.2 11.2Z" fill="#D4A64A" />
          </svg>
        </>
      )}

      {eventId === 'quoc-khanh' && (
        <>
          {/* Top-right crimson ribbon wave */}
          <svg
            viewBox="0 0 96 52"
            className="absolute -right-1 top-1.5 h-11 w-20 opacity-45 dark:opacity-40"
            fill="none"
          >
            <path
              d="M10 16C34 6 58 10 82 28C88 32 92 34 96 34V43C90 43 84 40 77 35C55 19 34 15 10 24Z"
              fill="#C62828"
            />
          </svg>
          {/* Bottom-right crisp golden star */}
          <svg
            viewBox="0 0 36 36"
            className="absolute bottom-3 right-3.5 h-5 w-5 opacity-55 dark:opacity-48"
            fill="none"
          >
            <polygon
              points="18,4 21.4,13.4 31.4,13.8 23.5,19.8 26.2,29.4 18,23.8 9.8,29.4 12.5,19.8 4.6,13.8 14.6,13.4"
              fill="#E5B95C"
            />
          </svg>
        </>
      )}

      {eventId === 'trung-thu' && (
        <>
          {/* Top-right tiny hanging star lantern */}
          <svg
            viewBox="0 0 64 84"
            className="absolute right-3 top-0 h-16 w-12 opacity-50 dark:opacity-45"
            fill="none"
          >
            <line x1="32" y1="0" x2="32" y2="20" stroke="#C89F5D" strokeWidth="1.2" />
            <polygon
              points="32,18 36.5,30 49,30.5 39,38.2 42.6,50.5 32,43.2 21.4,50.5 25,38.2 15,30.5 27.5,30"
              fill="#E5A952"
              stroke="#364F6B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="32" y1="45" x2="32" y2="64" stroke="#C89F5D" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          {/* Bottom-right soft crescent/moon dot */}
          <svg
            viewBox="0 0 40 40"
            className="absolute bottom-3 right-3.5 h-5 w-5 opacity-45 dark:opacity-40"
            fill="none"
          >
            <circle cx="20" cy="20" r="9" fill="#F2D07D" />
          </svg>
        </>
      )}

      {eventId === 'giang-sinh' && (
        <>
          {/* Top-right minimalist pine sprig */}
          <svg
            viewBox="0 0 96 76"
            className="absolute -right-1 -top-1 h-16 w-20 opacity-45 dark:opacity-40"
            fill="none"
          >
            <g transform="translate(92, 6) rotate(140)">
              <line x1="0" y1="0" x2="72" y2="0" stroke="#4D6F5A" strokeWidth="2.2" strokeLinecap="round" />
              <g stroke="#4A7A62" strokeWidth="1.5" strokeLinecap="round">
                <line x1="14" y1="0" x2="24" y2="-13" />
                <line x1="14" y1="0" x2="24" y2="13" />
                <line x1="30" y1="0" x2="40" y2="-14" />
                <line x1="30" y1="0" x2="40" y2="14" />
                <line x1="46" y1="0" x2="56" y2="-12" />
                <line x1="46" y1="0" x2="56" y2="12" />
              </g>
            </g>
          </svg>
          {/* Bottom-right delicate gold bauble + snowflake */}
          <svg
            viewBox="0 0 44 44"
            className="absolute bottom-2.5 right-3 h-7 w-7 opacity-45 dark:opacity-40"
            fill="none"
          >
            <g transform="translate(22, 22)" stroke="#7EA3B5" strokeWidth="1.4" strokeLinecap="round">
              <line x1="0" y1="-11" x2="0" y2="11" />
              <line x1="-9.5" y1="-5.5" x2="9.5" y2="5.5" />
              <line x1="9.5" y1="-5.5" x2="-9.5" y2="5.5" />
            </g>
          </svg>
        </>
      )}
    </div>
  );
}
