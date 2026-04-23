import { getStem, getBranch, hourToBranchIndex } from '../constants/index.js';
import type { Pillar, HeavenlyStem } from '@saju-app/shared-types';

/**
 * 시주(時柱) 계산
 *
 * 시지: 시간(0~23) → 12시진 매핑
 * 시간: 일간에 의해 결정 (五鼠遁 공식)
 *   일간인덱스 d → 시간인덱스 = (d % 5 * 2 + branchIndex) % 10
 *
 * 자시(子時): 23:00 ~ 01:00 (다음날로 처리하는 것은 caller 책임)
 */
export function getHourPillar(dayStem: HeavenlyStem, hour: number): Pillar {
  const branchIndex = hourToBranchIndex(hour);
  // 오술도(五鼠遁) 공식
  const hourStemIndex = ((dayStem.index % 5) * 2 + branchIndex) % 10;
  return {
    heavenlyStem: getStem(hourStemIndex),
    earthlyBranch: getBranch(branchIndex),
  };
}
