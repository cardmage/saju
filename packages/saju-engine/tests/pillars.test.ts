import { describe, it, expect } from 'vitest';
import { getDayPillar } from '../src/calc/day-pillar.js';
import { getYearPillar, getAdjustedYear } from '../src/calc/year-pillar.js';
import { getMonthPillar } from '../src/calc/month-pillar.js';
import { getHourPillar } from '../src/calc/hour-pillar.js';
import { getStem, getBranch, hourToBranchIndex } from '../src/constants/index.js';

// ===== 일주 테스트 =====

describe('getDayPillar', () => {
  it('2024-02-10 (설날) → 일간 甲(갑) 일지 辰(진) = 甲辰', () => {
    // 2024년 설날 = 갑진년 병인월 갑진일 (검증된 기준일)
    const pillar = getDayPillar(2024, 2, 10);
    expect(pillar.heavenlyStem.hanja).toBe('甲');
    expect(pillar.earthlyBranch.hanja).toBe('辰');
  });

  it('2024-02-04 → 일간 戊(무) 일지 戌(술) = 戊戌', () => {
    const pillar = getDayPillar(2024, 2, 4);
    expect(pillar.heavenlyStem.hanja).toBe('戊');
    expect(pillar.earthlyBranch.hanja).toBe('戌');
  });

  it('일주는 연속적이어야 함 (60갑자 사이클)', () => {
    const p1 = getDayPillar(2024, 3, 1);
    const p2 = getDayPillar(2024, 3, 2);

    // 천간은 1 증가 (mod 10)
    const expectedStem = (p1.heavenlyStem.index + 1) % 10;
    expect(p2.heavenlyStem.index).toBe(expectedStem);

    // 지지는 1 증가 (mod 12)
    const expectedBranch = (p1.earthlyBranch.index + 1) % 12;
    expect(p2.earthlyBranch.index).toBe(expectedBranch);
  });

  it('60일 주기 확인: 60일 후 같은 일주', () => {
    const p1 = getDayPillar(2024, 1, 1);
    const p2 = getDayPillar(2024, 3, 1); // 60일 후
    expect(p1.heavenlyStem.index).toBe(p2.heavenlyStem.index);
    expect(p1.earthlyBranch.index).toBe(p2.earthlyBranch.index);
  });
});

// ===== 연주 테스트 =====

describe('getAdjustedYear', () => {
  it('입춘 이후 → 당해년도', () => {
    // 2024년 입춘은 2월 4일
    expect(getAdjustedYear(2024, 3, 1)).toBe(2024);
    expect(getAdjustedYear(2024, 2, 4)).toBe(2024);
  });

  it('입춘 이전 → 전년도', () => {
    // 2024년 2월 3일은 입춘 전
    expect(getAdjustedYear(2024, 1, 15)).toBe(2023);
    expect(getAdjustedYear(2024, 2, 3)).toBe(2023);
  });
});

describe('getYearPillar', () => {
  it('2024년(갑진년): 甲辰', () => {
    // 2024년 입춘 이후
    const pillar = getYearPillar(2024, 3, 1);
    expect(pillar.heavenlyStem.hanja).toBe('甲');
    expect(pillar.earthlyBranch.hanja).toBe('辰');
  });

  it('2023년(계묘년): 癸卯', () => {
    // 2023년 입춘 이후
    const pillar = getYearPillar(2023, 6, 1);
    expect(pillar.heavenlyStem.hanja).toBe('癸');
    expect(pillar.earthlyBranch.hanja).toBe('卯');
  });

  it('1988년(무진년): 戊辰', () => {
    const pillar = getYearPillar(1988, 6, 1);
    expect(pillar.heavenlyStem.hanja).toBe('戊');
    expect(pillar.earthlyBranch.hanja).toBe('辰');
  });

  it('입춘 전은 전년 연주', () => {
    // 2024년 1월 1일 → 2023년 연주 (癸卯)
    const pillar = getYearPillar(2024, 1, 1);
    expect(pillar.heavenlyStem.hanja).toBe('癸');
    expect(pillar.earthlyBranch.hanja).toBe('卯');
  });
});

// ===== 월주 테스트 =====

describe('getMonthPillar', () => {
  it('2024년 3월: 월주 丁卯', () => {
    // 2024(甲辰년) 3월 = 묘월(卯月), 월간 = 丁
    const pillar = getMonthPillar(2024, 3, 15);
    expect(pillar.earthlyBranch.hanja).toBe('卯');
    expect(pillar.heavenlyStem.hanja).toBe('丁');
  });

  it('2024년 8월: 월주 壬申', () => {
    // 2024(甲辰년) 8월 = 신월(申月)
    const pillar = getMonthPillar(2024, 8, 15);
    expect(pillar.earthlyBranch.hanja).toBe('申');
    expect(pillar.heavenlyStem.hanja).toBe('壬');
  });

  it('입춘 직전(1월)은 축월(丑月)', () => {
    // 2024년 1월 = 축월
    const pillar = getMonthPillar(2024, 1, 15);
    expect(pillar.earthlyBranch.hanja).toBe('丑');
  });
});

// ===== 시주 테스트 =====

describe('hourToBranchIndex', () => {
  it('자시(23~01시): 자(子)=0', () => {
    expect(hourToBranchIndex(23)).toBe(0);
    expect(hourToBranchIndex(0)).toBe(0);
  });

  it('축시(01~03시): 축(丑)=1', () => {
    expect(hourToBranchIndex(1)).toBe(1);
    expect(hourToBranchIndex(2)).toBe(1);
  });

  it('오시(11~13시): 오(午)=6', () => {
    expect(hourToBranchIndex(11)).toBe(6);
    expect(hourToBranchIndex(12)).toBe(6);
  });

  it('해시(21~23시): 해(亥)=11', () => {
    expect(hourToBranchIndex(21)).toBe(11);
    expect(hourToBranchIndex(22)).toBe(11);
  });
});

describe('getHourPillar', () => {
  it('일간 甲 + 자시 → 甲子', () => {
    const stem = getStem(0); // 甲
    const pillar = getHourPillar(stem, 0);
    expect(pillar.heavenlyStem.hanja).toBe('甲');
    expect(pillar.earthlyBranch.hanja).toBe('子');
  });

  it('일간 甲 + 오시 → 庚午', () => {
    const stem = getStem(0); // 甲
    const pillar = getHourPillar(stem, 12);
    expect(pillar.heavenlyStem.hanja).toBe('庚');
    expect(pillar.earthlyBranch.hanja).toBe('午');
  });

  it('일간 丙 + 자시 → 戊子', () => {
    const stem = getStem(2); // 丙
    const pillar = getHourPillar(stem, 0);
    expect(pillar.heavenlyStem.hanja).toBe('戊');
    expect(pillar.earthlyBranch.hanja).toBe('子');
  });

  it('일간 壬 + 자시 → 庚子 (丁/壬 그룹)', () => {
    const stem = getStem(8); // 壬
    const pillar = getHourPillar(stem, 0);
    expect(pillar.heavenlyStem.hanja).toBe('庚');
    expect(pillar.earthlyBranch.hanja).toBe('子');
  });

  it('일간 癸 + 자시 → 壬子 (戊/癸 그룹)', () => {
    const stem = getStem(9); // 癸
    const pillar = getHourPillar(stem, 0);
    expect(pillar.heavenlyStem.hanja).toBe('壬');
    expect(pillar.earthlyBranch.hanja).toBe('子');
  });
});
