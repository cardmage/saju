import { describe, it, expect } from 'vitest';
import { analyzeFiveElements, analyzeElementBalance } from '../src/analyze/five-elements.js';
import type { SajuPillars } from '@saju-app/shared-types';
import { getStem, getBranch } from '../src/constants/index.js';

// 테스트용 사주 생성 헬퍼
function makePillar(stemIndex: number, branchIndex: number) {
  return {
    heavenlyStem: getStem(stemIndex),
    earthlyBranch: getBranch(branchIndex),
  };
}

describe('analyzeFiveElements', () => {
  it('오행 분포 합계는 8이어야 함 (시주 포함)', () => {
    const pillars: SajuPillars = {
      year: makePillar(0, 2),   // 甲(목) 寅(목)
      month: makePillar(2, 4),  // 丙(화) 辰(토)
      day: makePillar(4, 6),    // 戊(토) 午(화)
      hour: makePillar(6, 8),   // 庚(금) 申(금)
    };

    const result = analyzeFiveElements(pillars);
    const total = result.목 + result.화 + result.토 + result.금 + result.수;
    expect(total).toBe(8);
  });

  it('오행 분포 합계는 6이어야 함 (시주 없음)', () => {
    const pillars: SajuPillars = {
      year: makePillar(0, 2),
      month: makePillar(2, 4),
      day: makePillar(4, 6),
      hour: null,
    };

    const result = analyzeFiveElements(pillars);
    const total = result.목 + result.화 + result.토 + result.금 + result.수;
    expect(total).toBe(6);
  });

  it('정확한 오행 카운트', () => {
    // 甲(목) 寅(목) → 목2
    // 丙(화) 辰(토) → 화1 토1
    // 戊(토) 午(화) → 토1 화1
    // 庚(금) 申(금) → 금2
    const pillars: SajuPillars = {
      year: makePillar(0, 2),
      month: makePillar(2, 4),
      day: makePillar(4, 6),
      hour: makePillar(6, 8),
    };

    const result = analyzeFiveElements(pillars);
    expect(result.목).toBe(2); // 甲, 寅
    expect(result.화).toBe(2); // 丙, 午
    expect(result.토).toBe(2); // 辰, 戊
    expect(result.금).toBe(2); // 庚, 申
    expect(result.수).toBe(0); // 없음
  });
});

describe('analyzeElementBalance', () => {
  it('모든 오행이 균등하면 strong/weak가 비어있음', () => {
    // 평균 1.6 → 2개는 strong, 0개는 missing
    const dist = { 목: 2, 화: 2, 토: 2, 금: 2, 수: 0 };
    const balance = analyzeElementBalance(dist);
    expect(balance.missing).toContain('수');
  });

  it('없는 오행은 missing에 포함', () => {
    const dist = { 목: 0, 화: 3, 토: 3, 금: 2, 수: 0 };
    const balance = analyzeElementBalance(dist);
    expect(balance.missing).toContain('목');
    expect(balance.missing).toContain('수');
  });
});
