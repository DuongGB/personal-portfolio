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
  it('converts UTC timestamp to Asia/Ho_Chi_Minh date when UTC+7 crosses midnight', () => {
    // 2026-09-01 18:30 UTC is 2026-09-02 01:30 in Vietnam (National Day)
    const result = getVietnamSolarDate(new Date('2026-09-01T18:30:00Z'));
    assert.deepEqual(result, { year: 2026, month: 9, day: 2 });
  });

  it('validates strict YYYY-MM-DD and rejects invalid calendar dates', () => {
    assert.deepEqual(parseIsoDateString('2026-02-17'), { year: 2026, month: 2, day: 17 });
    assert.equal(parseIsoDateString('2026-02-30'), null);
    assert.equal(parseIsoDateString('2026-13-01'), null);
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
      // In Vietnam (UTC+7), new moon occurs 2030-02-02 23:07 ICT (vs Feb 3 in China UTC+8)
      [2030, 2, 2, 2030],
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
    assert.equal(
      isWithinSolarRange({ year: 2026, month: 12, day: 31 }, { month: 12, day: 30 }, { month: 1, day: 2 }),
      true,
    );
    assert.equal(
      isWithinSolarRange({ year: 2027, month: 1, day: 2 }, { month: 12, day: 30 }, { month: 1, day: 2 }),
      true,
    );
    assert.equal(
      isWithinSolarRange({ year: 2027, month: 1, day: 3 }, { month: 12, day: 30 }, { month: 1, day: 2 }),
      false,
    );

    assert.equal(
      isWithinLunarRange(
        { lunarYear: 2025, lunarMonth: 12, lunarDay: 23, isLeapMonth: false },
        { month: 12, day: 23 },
        { month: 1, day: 10 },
      ),
      true,
    );
    assert.equal(
      isWithinLunarRange(
        { lunarYear: 2026, lunarMonth: 1, lunarDay: 10, isLeapMonth: false },
        { month: 12, day: 23 },
        { month: 1, day: 10 },
      ),
      true,
    );
    assert.equal(
      isWithinLunarRange(
        { lunarYear: 2026, lunarMonth: 1, lunarDay: 11, isLeapMonth: false },
        { month: 12, day: 23 },
        { month: 1, day: 10 },
      ),
      false,
    );
  });
});
