import type { SajuPillars, FiveElement, DayMasterStrength, DayMasterStrengthAnalysis } from '@saju-app/shared-types';
import { analyzeGanjiRelationships } from './relationships.js';

export function analyzeDayMasterStrength(
  pillars: SajuPillars,
  fiveElementCount: Record<FiveElement, number>,
): DayMasterStrengthAnalysis {
  const dayMasterElement = pillars.day.heavenlyStem.element;

  let score = 0;
  const supporting: string[] = [];
  const opposing: string[] = [];

  // 1. 월령(월지)의 영향 (가장 중요)
  const monthElement = pillars.month.earthlyBranch.element;
  if (monthElement === dayMasterElement) {
    score += 3;
    supporting.push('월지가 일간과 같은 오행');
  } else if (isSupportingElement(monthElement, dayMasterElement)) {
    score += 2;
    supporting.push('월지가 일간을 생하는 오행');
  } else if (isOpposingElement(monthElement, dayMasterElement)) {
    score -= 2;
    opposing.push('월지가 일간을 극하는 오행');
  }

  // 2. 다른 기둥들의 천간/지지 오행
  const allPillars = [pillars.year, pillars.day];
  if (pillars.hour) allPillars.push(pillars.hour);

  const pillarNames = ['년주', '일주', '시주'];
  allPillars.forEach((pillar, idx) => {
    const name = pillarNames[idx] || '';

    // 천간
    if (pillar.heavenlyStem.element === dayMasterElement) {
      score += 1;
      supporting.push(`${name} 천간이 비견`);
    } else if (isSupportingElement(pillar.heavenlyStem.element, dayMasterElement)) {
      score += 0.5;
      supporting.push(`${name} 천간이 인성`);
    } else if (isOpposingElement(pillar.heavenlyStem.element, dayMasterElement)) {
      score -= 0.5;
      opposing.push(`${name} 천간이 관성`);
    }

    // 지지
    if (pillar.earthlyBranch.element === dayMasterElement) {
      score += 1;
      supporting.push(`${name} 지지가 비견`);
    } else if (isSupportingElement(pillar.earthlyBranch.element, dayMasterElement)) {
      score += 0.5;
      supporting.push(`${name} 지지가 인성`);
    }
  });

  // 3. 오행 분포 고려
  const myElementCount = fiveElementCount[dayMasterElement];
  const supportingElementCount = getSupportingElementCount(dayMasterElement, fiveElementCount);
  const opposingElementCount = getOpposingElementCount(dayMasterElement, fiveElementCount);

  if (myElementCount + supportingElementCount > opposingElementCount) {
    score += 1;
    supporting.push('전체 오행 균형에서 도움이 됨');
  } else {
    score -= 1;
    opposing.push('전체 오행 균형에서 억압받음');
  }

  // 4. 간지 관계 (합, 충 등) 고려
  const relationships = analyzeGanjiRelationships([pillars.year, pillars.month, pillars.day].filter(Boolean) as any);

  // 충은 일간 약화
  relationships.branchBranch
    .filter(r => r.type === '충')
    .forEach(clash => {
      if (clash.source.includes('월지') || clash.target.includes('월지')) {
        score -= 1;
        opposing.push(`월지 충돌: ${clash.description}`);
      }
    });

  // 5. 점수를 강약 단계로 변환
  const strength = scoreToStrength(score);
  const interpretation = getStrengthInterpretation(strength, score, dayMasterElement);

  return {
    strength,
    score,
    factors: { supporting, opposing },
    interpretation
  };
}

function isSupportingElement(element: FiveElement, dayMaster: FiveElement): boolean {
  const supportingMap: Record<FiveElement, FiveElement[]> = {
    '목': ['수'], '화': ['목'], '토': ['화'], '금': ['토'], '수': ['금']
  };
  return supportingMap[dayMaster]?.includes(element) || false;
}

function isOpposingElement(element: FiveElement, dayMaster: FiveElement): boolean {
  const opposingMap: Record<FiveElement, FiveElement[]> = {
    '목': ['금'], '화': ['수'], '토': ['목'], '금': ['화'], '수': ['토']
  };
  return opposingMap[dayMaster]?.includes(element) || false;
}

function getSupportingElementCount(dayMaster: FiveElement, counts: Record<FiveElement, number>): number {
  const supportingMap: Record<FiveElement, FiveElement[]> = {
    '목': ['수'], '화': ['목'], '토': ['화'], '금': ['토'], '수': ['금']
  };
  const elements = supportingMap[dayMaster] || [];
  return elements.reduce((sum, elem) => sum + counts[elem], 0);
}

function getOpposingElementCount(dayMaster: FiveElement, counts: Record<FiveElement, number>): number {
  const opposingMap: Record<FiveElement, FiveElement[]> = {
    '목': ['금'], '화': ['수'], '토': ['목'], '금': ['화'], '수': ['토']
  };
  const elements = opposingMap[dayMaster] || [];
  return elements.reduce((sum, elem) => sum + counts[elem], 0);
}

function scoreToStrength(score: number): DayMasterStrength {
  if (score >= 5) return '매우강';
  if (score >= 2) return '강';
  if (score >= -1) return '중간';
  if (score >= -4) return '약';
  return '매우약';
}

function getStrengthInterpretation(strength: DayMasterStrength, score: number, element: FiveElement): string {
  const baseInterpretation: Record<DayMasterStrength, string> = {
    '매우강': '일간이 매우 강한 사주입니다. 자신감이 넘치고 리더십이 있으나, 고집이 세고 타인의 의견을 받아들이기 어려울 수 있습니다.',
    '강': '일간이 강한 사주입니다. 독립적이고 의지가 강하며, 목표를 향해 나아가는 힘이 있습니다.',
    '중간': '일간의 강약이 균형 잡힌 사주입니다. 유연함과 원칙 사이에서 균형을 유지할 수 있습니다.',
    '약': '일간이 약한 사주입니다. 타인의 도움이 필요하고, 인내심을 기르는 것이 중요합니다.',
    '매우약': '일간이 매우 약한 사주입니다. 조심성과 신중함이 필요하며, 타인과의 협력이 필수적입니다.'
  };

  return baseInterpretation[strength];
}
