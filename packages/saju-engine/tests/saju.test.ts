import { describe, it, expect } from 'vitest';
import { calculateSaju } from '../src/calc/saju.js';

describe('calculateSaju', () => {
  it('기본 사주 계산이 결과를 반환해야 함', () => {
    const result = calculateSaju({ year: 1990, month: 3, day: 15, hour: 14 });
    expect(result).toBeDefined();
    expect(result.pillars).toBeDefined();
    expect(result.fiveElements).toBeDefined();
    expect(result.interpretation).toBeDefined();
  });

  it('시간 없이 계산 시 시주가 null이어야 함', () => {
    const result = calculateSaju({ year: 1990, month: 3, day: 15 });
    expect(result.pillars.hour).toBeNull();
  });

  it('시간 있을 때 시주가 계산되어야 함', () => {
    const result = calculateSaju({ year: 1990, month: 3, day: 15, hour: 14 });
    expect(result.pillars.hour).not.toBeNull();
  });

  // ===== 입력 검증 =====

  it('범위 밖 년도는 에러', () => {
    expect(() => calculateSaju({ year: 1899, month: 1, day: 1 }))
      .toThrow('지원 범위');
    expect(() => calculateSaju({ year: 2101, month: 1, day: 1 }))
      .toThrow('지원 범위');
  });

  it('잘못된 월은 에러', () => {
    expect(() => calculateSaju({ year: 2000, month: 0, day: 1 }))
      .toThrow();
    expect(() => calculateSaju({ year: 2000, month: 13, day: 1 }))
      .toThrow();
  });

  it('잘못된 일은 에러 (2월 30일)', () => {
    expect(() => calculateSaju({ year: 2000, month: 2, day: 30 }))
      .toThrow();
  });

  it('윤년 2월 29일은 정상 처리', () => {
    expect(() => calculateSaju({ year: 2024, month: 2, day: 29 }))
      .not.toThrow();
  });

  it('평년 2월 29일은 에러', () => {
    expect(() => calculateSaju({ year: 2023, month: 2, day: 29 }))
      .toThrow();
  });

  it('잘못된 시간은 에러', () => {
    expect(() => calculateSaju({ year: 2000, month: 1, day: 1, hour: 24 }))
      .toThrow();
    expect(() => calculateSaju({ year: 2000, month: 1, day: 1, hour: -1 }))
      .toThrow();
  });

  // ===== 결과 구조 검증 =====

  it('일간 정보가 올바르게 설정됨', () => {
    const result = calculateSaju({ year: 1990, month: 3, day: 15, hour: 14 });
    const dayMaster = result.interpretation.dayMaster;
    expect(dayMaster.character).toBeTruthy();
    expect(dayMaster.hangul).toBeTruthy();
    expect(dayMaster.element).toBeTruthy();
    expect(dayMaster.description).toBeTruthy();
  });

  it('오행 분포가 양수 합계를 가져야 함', () => {
    const result = calculateSaju({ year: 1990, month: 3, day: 15, hour: 14 });
    const fe = result.fiveElements;
    const total = fe.목 + fe.화 + fe.토 + fe.금 + fe.수;
    expect(total).toBe(8); // 천간 4 + 지지 4
  });

  // ===== 자시(23시) 경계 =====

  it('22시와 23시는 다른 일주여야 함', () => {
    const r22 = calculateSaju({ year: 2024, month: 3, day: 15, hour: 22 });
    const r23 = calculateSaju({ year: 2024, month: 3, day: 15, hour: 23 });

    // 23시는 다음날 일주
    expect(r23.pillars.day.heavenlyStem.index).not.toBe(r22.pillars.day.heavenlyStem.index);
  });
});
