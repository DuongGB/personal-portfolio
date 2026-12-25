/**
 * Pure TypeScript Vietnamese Lunar Calendar (Âm lịch Việt Nam, UTC+7) & Solar Date utilities.
 * Astronomical conversion based on Ho Ngoc Duc's Vietnamese Lunar Calendar algorithm.
 */

export interface SolarDateParts {
  year: number;
  month: number;
  day: number;
}

export interface LunarDateParts {
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  isLeapMonth: boolean;
}

export interface MonthDay {
  month: number;
  day: number;
}

const PI = Math.PI;
const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh';
const VIETNAM_UTC_OFFSET = 7;

function intFloor(value: number): number {
  return Math.floor(value);
}

/**
 * Convert Gregorian date (dd/mm/yyyy) to Julian Day Number.
 */
function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = intFloor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    intFloor((153 * m + 2) / 5) +
    365 * y +
    intFloor(y / 4) -
    intFloor(y / 100) +
    intFloor(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + intFloor((153 * m + 2) / 5) + 365 * y + intFloor(y / 4) - 32083;
  }
  return jd;
}

/**
 * Compute Julian Day Number of the k-th new moon after Jan 1, 1900 in the given timezone.
 */
function getNewMoonDay(k: number, timeZone: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;

  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);

  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));

  let deltat: number;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }

  const JdNew = Jd1 + C1 - deltat;
  return intFloor(JdNew + 0.5 + timeZone / 24);
}

/**
 * Compute sun longitude sector (0..11) at midnight of the given Julian Day Number.
 */
function getSunLongitude(jdn: number, timeZone: number): number {
  const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
  const T2 = T * T;
  const dr = PI / 180;

  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);

  let L = (L0 + DL) * dr;
  L = L - PI * 2 * intFloor(L / (PI * 2));
  return intFloor((L / PI) * 6);
}

/**
 * Find the Julian Day Number starting lunar month 11 of the given Gregorian year.
 */
function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = intFloor(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

/**
 * Determine the offset of the leap month after lunar month 11 starting at a11.
 */
function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = intFloor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/**
 * Convert a Gregorian date to the corresponding Vietnamese Lunar date (UTC+7 default).
 */
export function solarToLunar(
  year: number,
  month: number,
  day: number,
  timeZoneOffsetHours: number = VIETNAM_UTC_OFFSET,
): LunarDateParts {
  const dayNumber = jdFromDate(day, month, year);
  const k = intFloor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZoneOffsetHours);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZoneOffsetHours);
  }

  let a11 = getLunarMonth11(year, timeZoneOffsetHours);
  let b11 = a11;
  let lunarYear: number;

  if (a11 >= monthStart) {
    lunarYear = year;
    a11 = getLunarMonth11(year - 1, timeZoneOffsetHours);
  } else {
    lunarYear = year + 1;
    b11 = getLunarMonth11(year + 1, timeZoneOffsetHours);
  }

  const lunarDay = dayNumber - monthStart + 1;
  const diff = intFloor((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;

  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZoneOffsetHours);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        isLeapMonth = true;
      }
    }
  }

  if (lunarMonth > 12) {
    lunarMonth -= 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }

  return {
    lunarYear,
    lunarMonth,
    lunarDay,
    isLeapMonth,
  };
}

/**
 * Resolve a JS Date into Gregorian (year, month, day) in Vietnam Standard Time (Asia/Ho_Chi_Minh).
 */
export function getVietnamSolarDate(date: Date = new Date()): SolarDateParts {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: VIETNAM_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const year = Number(parts.find((p) => p.type === 'year')?.value);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return { year, month, day };
}

/**
 * Strictly parse YYYY-MM-DD, rejecting non-existent Gregorian dates such as 2026-02-30.
 */
export function parseIsoDateString(value: string | null | undefined): SolarDateParts | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() + 1 !== month ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

function toMonthDayKey(month: number, day: number): number {
  return month * 100 + day;
}

function isWithinMonthDayRange(target: MonthDay, start: MonthDay, end: MonthDay): boolean {
  const value = toMonthDayKey(target.month, target.day);
  const startKey = toMonthDayKey(start.month, start.day);
  const endKey = toMonthDayKey(end.month, end.day);

  if (startKey <= endKey) {
    return value >= startKey && value <= endKey;
  }
  // Crosses calendar/lunar year boundary (e.g. 12-23 -> 01-10 or 12-30 -> 01-02)
  return value >= startKey || value <= endKey;
}

export function isWithinSolarRange(
  date: SolarDateParts,
  start: MonthDay,
  end: MonthDay,
): boolean {
  return isWithinMonthDayRange({ month: date.month, day: date.day }, start, end);
}

export function isWithinLunarRange(
  lunar: LunarDateParts,
  start: MonthDay,
  end: MonthDay,
): boolean {
  // Never falsely trigger standard Vietnamese lunar holidays during a leap month (tháng nhuận)
  if (lunar.isLeapMonth) return false;
  return isWithinMonthDayRange({ month: lunar.lunarMonth, day: lunar.lunarDay }, start, end);
}
