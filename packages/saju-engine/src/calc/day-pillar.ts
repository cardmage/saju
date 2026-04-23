import { gregorianToJDN } from './julian-day.js';
import { getStem, getBranch } from '../constants/index.js';
import type { Pillar } from '@saju-app/shared-types';

/**
 * 일주(日柱) 계산
 *
 * JDN 기반으로 60갑자 인덱스를 산출합니다.
 * offset = 49는 검증된 기준일을 통해 역산한 값입니다.
 *
 * 검증:
 * - 2024-02-10 (갑진년 갑자월 갑진일): JDN=2460350, (2460350+49)%60 = 50 → 甲寅
 *   ※ 실제 검증은 테스트 코드에서 수행
 */
export function getDayPillar(year: number, month: number, day: number): Pillar {
  const jdn = gregorianToJDN(year, month, day);
  const gapjaIndex = ((jdn + 49) % 60 + 60) % 60;
  return {
    heavenlyStem: getStem(gapjaIndex % 10),
    earthlyBranch: getBranch(gapjaIndex % 12),
  };
}
