import type {
  SajuPillars,
  FiveElementDistribution,
  BirthDateTime,
  DetailedInterpretation
} from '@saju-app/shared-types';
import { calculateAllTenGods } from './ten-gods.js';
import { analyzeGanjiRelationships } from './relationships.js';
import { analyzeDayMasterStrength } from './day-master-strength.js';
import { findYongShen } from './yong-shen.js';
import { analyzeMonthFate } from './month-fate.js';
import { calculateFortuneCycle } from './fortune-cycle.js';
import { determineGyeokguk } from './gyeokguk.js';

export function analyzeDetailedInterpretation(
  pillars: SajuPillars,
  fiveElements: FiveElementDistribution,
  birth: BirthDateTime,
): DetailedInterpretation {
  const dayMasterElement = pillars.day.heavenlyStem.element;
  const allPillars = [pillars.year, pillars.month, pillars.day].filter(Boolean) as any;
  if (pillars.hour) allPillars.push(pillars.hour);

  // 1. 십신 계산
  const tenGods = calculateAllTenGods(allPillars, dayMasterElement);

  // 2. 간지 관계 분석
  const relationships = analyzeGanjiRelationships(allPillars);

  // 3. 일간 강약 분석
  const dayMasterStrength = analyzeDayMasterStrength(pillars, fiveElements);

  // 4. 용신 탐색
  const yongShen = findYongShen(pillars, dayMasterStrength, fiveElements);

  // 5. 월령 기반 해석
  const monthFate = analyzeMonthFate(pillars);

  // 6. 대운/세운 계산
  const fortuneCycle = calculateFortuneCycle(birth, pillars);

  // 7. 격국 판별 (중국 팔자명리학)
  const gyeokguk = determineGyeokguk(pillars, fiveElements);

  return {
    tenGods,
    relationships,
    dayMasterStrength,
    yongShen,
    monthFate,
    fortuneCycle,
    gyeokguk,
  };
}
