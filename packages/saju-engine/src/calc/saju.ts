import type { BirthDateTime, SajuResult, SajuPillars, FiveElementDistribution } from '@saju-app/shared-types';
import { getYearPillar } from './year-pillar.js';
import { getMonthPillar } from './month-pillar.js';
import { getDayPillar } from './day-pillar.js';
import { getHourPillar } from './hour-pillar.js';
import { analyzeFiveElements } from '../analyze/five-elements.js';
import { interpretBasic } from '../analyze/interpret.js';
import { analyzeDetailedInterpretation } from './detailed-interpretation.js';

/**
 * 사주 계산 메인 함수
 *
 * 생년월일시(양력)를 입력받아 사주 결과를 반환합니다.
 */
export function calculateSaju(birth: BirthDateTime): SajuResult {
  validateInput(birth);

  // 자시(23:00~) 처리: 다음날로 조정
  const adjusted = adjustForJasi(birth);

  // 사주팔자 계산
  const yearPillar = getYearPillar(adjusted.year, adjusted.month, adjusted.day);
  const monthPillar = getMonthPillar(adjusted.year, adjusted.month, adjusted.day);
  const dayPillar = getDayPillar(adjusted.year, adjusted.month, adjusted.day);

  let hourPillar = null;
  if (birth.hour !== undefined) {
    hourPillar = getHourPillar(dayPillar.heavenlyStem, birth.hour);
  }

  const pillars: SajuPillars = {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar,
  };

  const fiveElements = analyzeFiveElements(pillars);
  const interpretation = interpretBasic(pillars, fiveElements);
  const detailedInterpretation = analyzeDetailedInterpretation(pillars, fiveElements, birth);

  return { pillars, fiveElements, interpretation, detailedInterpretation };
}

function validateInput(birth: BirthDateTime): void {
  const { year, month, day, hour, minute } = birth;

  if (year < 1900 || year > 2100) {
    throw new Error(`지원 범위: 1900~2100년 (입력: ${year}년)`);
  }
  if (month < 1 || month > 12) {
    throw new Error(`월은 1~12이어야 합니다 (입력: ${month})`);
  }

  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    throw new Error(`${year}년 ${month}월은 1~${maxDay}일까지 가능합니다 (입력: ${day}일)`);
  }

  if (hour !== undefined && (hour < 0 || hour > 23)) {
    throw new Error(`시간은 0~23이어야 합니다 (입력: ${hour})`);
  }
  if (minute !== undefined && (minute < 0 || minute > 59)) {
    throw new Error(`분은 0~59이어야 합니다 (입력: ${minute})`);
  }
}

function daysInMonth(year: number, month: number): number {
  const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 2 && isLeapYear(year)) return 29;
  return days[month - 1];
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * 자시(子時) 처리: 23:00 이후는 다음날로 조정
 * 시간 자체는 원래 입력값 유지 (시지 계산용)
 */
function adjustForJasi(birth: BirthDateTime): BirthDateTime {
  if (birth.hour !== undefined && birth.hour >= 23) {
    const nextDay = new Date(birth.year, birth.month - 1, birth.day + 1);
    return {
      year: nextDay.getFullYear(),
      month: nextDay.getMonth() + 1,
      day: nextDay.getDate(),
      hour: birth.hour,
      minute: birth.minute,
    };
  }
  return birth;
}
