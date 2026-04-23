import { describe, it, expect } from 'vitest';
import { gregorianToJDN } from '../src/calc/julian-day.js';

describe('gregorianToJDN', () => {
  it('기준일: 2000-01-01 → JDN 2451545', () => {
    expect(gregorianToJDN(2000, 1, 1)).toBe(2451545);
  });

  it('기준일: 1970-01-01 → JDN 2440588', () => {
    expect(gregorianToJDN(1970, 1, 1)).toBe(2440588);
  });

  it('기준일: 2024-02-10', () => {
    const jdn = gregorianToJDN(2024, 2, 10);
    expect(jdn).toBe(2460351);
  });

  it('기준일: 1900-01-01', () => {
    expect(gregorianToJDN(1900, 1, 1)).toBe(2415021);
  });

  it('윤년 2024-02-29 존재', () => {
    // 오류 없이 계산되어야 함
    expect(() => gregorianToJDN(2024, 2, 29)).not.toThrow();
  });

  it('연속성: 연속된 날짜의 JDN 차이는 1', () => {
    const jdn1 = gregorianToJDN(2024, 3, 15);
    const jdn2 = gregorianToJDN(2024, 3, 16);
    expect(jdn2 - jdn1).toBe(1);
  });

  it('월 경계: 2024-01-31 → 2024-02-01 차이는 1', () => {
    const jdn1 = gregorianToJDN(2024, 1, 31);
    const jdn2 = gregorianToJDN(2024, 2, 1);
    expect(jdn2 - jdn1).toBe(1);
  });

  it('연 경계: 2023-12-31 → 2024-01-01 차이는 1', () => {
    const jdn1 = gregorianToJDN(2023, 12, 31);
    const jdn2 = gregorianToJDN(2024, 1, 1);
    expect(jdn2 - jdn1).toBe(1);
  });
});
