import { getStem, getBranch, getSolarTermDate } from '../constants/index.js';
import type { Pillar } from '@saju-app/shared-types';

/**
 * 연주(年柱) 계산
 *
 * 입춘(立春)을 기준으로 연도를 판별합니다.
 * 입춘 이전出生 → 전년도 연주 적용.
 *
 * 년간: (adjustedYear - 4) % 10
 * 년지: (adjustedYear - 4) % 12
 *
 * 기준: 서기 4년 = 甲子年 (인덱스 0,0)
 */
export function getYearPillar(year: number, month: number, day: number): Pillar {
  const adjustedYear = getAdjustedYear(year, month, day);
  const stemIndex = ((adjustedYear - 4) % 10 + 10) % 10;
  const branchIndex = ((adjustedYear - 4) % 12 + 12) % 12;
  return {
    heavenlyStem: getStem(stemIndex),
    earthlyBranch: getBranch(branchIndex),
  };
}

/**
 * 입춘 기준 조정 연도
 * 입춘(立春)은 SOLAR_TERMS[0] = 인덱스 0
 */
export function getAdjustedYear(year: number, month: number, day: number): number {
  // 입춘 날짜 구하기 (해당 년도의 입춘)
  const ipchun = getSolarTermDate(year, 0);

  // 입춘 이전이면 전년도
  if (month < ipchun.month || (month === ipchun.month && day < ipchun.day)) {
    return year - 1;
  }
  return year;
}
