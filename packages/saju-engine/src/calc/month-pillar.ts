import { getStem, getBranch, getSolarTermDate, SOLAR_TERMS } from '../constants/index.js';
import type { Pillar } from '@saju-app/shared-types';
import { getAdjustedYear } from './year-pillar.js';

/**
 * 월주(月柱) 계산
 *
 * 절기(節氣)를 기준으로 월을 판별합니다.
 * 각 절기가 시작되면 해당 월의 지지가 바뀝니다.
 *
 * 월지: 절기에 의해 결정 (인월=寅, 묘월=卯, ...)
 * 월간: 년간에 의해 결정 (五虎遁 공식)
 *   년간인덱스 y → 월간인덱스 = (y % 5 * 2 + monthIndex) % 10
 */

/** 각 양력 월(1~12)에서 시작되는 절기 인덱스 */
const MONTH_TO_TERM_INDEX: Record<number, number> = {
  1: 11,  // 소한 (축월 시작)
  2: 0,   // 입춘 (인월 시작)
  3: 1,   // 경칩 (묘월 시작)
  4: 2,   // 청명 (진월 시작)
  5: 3,   // 입하 (사월 시작)
  6: 4,   // 망종 (오월 시작)
  7: 5,   // 소서 (미월 시작)
  8: 6,   // 입추 (신월 시작)
  9: 7,   // 백로 (유월 시작)
  10: 8,  // 한로 (술월 시작)
  11: 9,  // 입동 (해월 시작)
  12: 10, // 대설 (자월 시작)
};

export function getMonthPillar(year: number, month: number, day: number): Pillar {
  const adjustedYear = getAdjustedYear(year, month, day);
  const { branchIndex, monthIndex } = getAdjustedMonth(year, month, day);

  // 월간: 오호도(五虎遁) 공식
  // 甲/己년 인월=丙寅, 乙/庚년 인월=戊寅, 丙/辛년 인월=庚寅, 丁/壬년 인월=壬寅, 戊/癸년 인월=甲寅
  const yearStemIndex = ((adjustedYear - 4) % 10 + 10) % 10;
  const baseMonthStem = ((yearStemIndex % 5) * 2 + 2) % 10; // 인월 시작 천간
  const monthStemIndex = (baseMonthStem + monthIndex) % 10;

  return {
    heavenlyStem: getStem(monthStemIndex),
    earthlyBranch: getBranch(branchIndex),
  };
}

/**
 * 현재 날짜가 어느 절기 월에 속하는지 판별
 *
 * 각 양력 월에는 하나의 절기가 있고, 그 절기 이후면 해당 절기 월,
 * 이전이면 이전 절기 월에 속합니다.
 */
export function getAdjustedMonth(
  year: number,
  month: number,
  day: number,
): { branchIndex: number; monthIndex: number } {
  // 현재 월의 절기
  const termIdx = MONTH_TO_TERM_INDEX[month];
  const termDate = getSolarTermDate(year, termIdx);

  // 현재 날짜가 이번 달 절기 이후면 → 이번 절기 월
  if (termDate.month === month && day >= termDate.day) {
    return {
      branchIndex: SOLAR_TERMS[termIdx].branchIndex,
      monthIndex: termIdx,
    };
  }

  // 이번 달 절기 이전이면 → 이전 절기 월
  const prevIdx = termIdx === 0 ? 11 : termIdx - 1;
  return {
    branchIndex: SOLAR_TERMS[prevIdx].branchIndex,
    monthIndex: prevIdx,
  };
}
