import type { SajuPillars, FiveElementDistribution, FiveElement } from '@saju-app/shared-types';

/**
 * 오행(五行) 분포 분석
 *
 * 사주팔자의 8개 간지(천간 4 + 지지 4)에서
 * 각 오행이 몇 개씩 있는지 카운트합니다.
 * MVP에서는 장간(藏干)을 제외한 표면 오행만 카운트합니다.
 */
export function analyzeFiveElements(pillars: SajuPillars): FiveElementDistribution {
  const count: FiveElementDistribution = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };

  const allPillars = [pillars.year, pillars.month, pillars.day];
  if (pillars.hour) allPillars.push(pillars.hour);

  for (const pillar of allPillars) {
    count[pillar.heavenlyStem.element]++;
    count[pillar.earthlyBranch.element]++;
  }

  return count;
}

/**
 * 오행 과부족 분석
 *
 * 전체 오행 개수를 기준으로:
 * - strong: 평균 이상인 오행
 * - weak: 평균 미만인 오행
 * - missing: 0개인 오행
 */
export function analyzeElementBalance(
  dist: FiveElementDistribution,
): { strong: FiveElement[]; weak: FiveElement[]; missing: FiveElement[] } {
  const elements: FiveElement[] = ['목', '화', '토', '금', '수'];
  const total = elements.reduce((sum, e) => sum + dist[e], 0);
  const avg = total / elements.length;

  const strong: FiveElement[] = [];
  const weak: FiveElement[] = [];
  const missing: FiveElement[] = [];

  for (const e of elements) {
    if (dist[e] === 0) missing.push(e);
    else if (dist[e] > avg) strong.push(e);
    else weak.push(e);
  }

  return { strong, weak, missing };
}
