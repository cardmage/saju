import type { FiveElement, YongShen, YongShenAnalysis, SajuPillars, DayMasterStrengthAnalysis } from '@saju-app/shared-types';

export function findYongShen(
  pillars: SajuPillars,
  dayMasterStrength: DayMasterStrengthAnalysis,
  fiveElementCount: Record<FiveElement, number>,
): YongShenAnalysis {
  const dayMasterElement = pillars.day.heavenlyStem.element;
  const monthElement = pillars.month.earthlyBranch.element;

  let primary: YongShen | null = null;
  let secondary: YongShen | null = null;

  // 일간이 강한 경우: 식상(상관) 또는 재(편재/정재)가 용신
  if (dayMasterStrength.strength === '매우강' || dayMasterStrength.strength === '강') {
    const shangGuanElement = getProducedElement(dayMasterElement);
    const caiElement = getControlledElement(dayMasterElement);

    // 식상이 없는지 확인
    if (fiveElementCount[shangGuanElement] === 0) {
      primary = {
        element: shangGuanElement,
        reason: '일간이 강하여 식상(상관)으로 기운을 발산시켜야 함',
        description: `${shangGuanElement} 오행을 활용하면 자신의 재능을 발휘하고 에너지를 조절할 수 있습니다.`
      };
    }
    // 재가 없는지 확인
    else if (fiveElementCount[caiElement] === 0) {
      primary = {
        element: caiElement,
        reason: '일간이 강하여 재로 에너지를 통제해야 함',
        description: `${caiElement} 오행을 활용하면 실질적인 성과를 낼 수 있습니다.`
      };
    }
    // 식상도 재도 있는 경우
    else {
      primary = {
        element: shangGuanElement,
        reason: '일간이 강하여 식상으로 에너지를 발산',
        description: `${shangGuanElement} 오행을 통해 창의적인 활동을 추천합니다.`
      };
    }
  }
  // 일간이 약한 경우: 인성(편인/정인) 또는 비견이 용신
  else if (dayMasterStrength.strength === '약' || dayMasterStrength.strength === '매우약') {
    const inSeongElement = getProducingElement(dayMasterElement);

    // 인성이 없는지 확인
    if (fiveElementCount[inSeongElement] === 0) {
      primary = {
        element: inSeongElement,
        reason: '일간이 약하여 인성으로 보강해야 함',
        description: `${inSeongElement} 오행을 활용하면 지혜와 지식을 얻고 자신감을 키울 수 있습니다.`
      };
    }
    // 비견 확인
    else if (fiveElementCount[dayMasterElement] === 0) {
      primary = {
        element: dayMasterElement,
        reason: '일간이 약하여 비견으로 지원해야 함',
        description: `같은 오행(${dayMasterElement})의 사람들과 교류하면 도움이 됩니다.`
      };
    }
    else {
      primary = {
        element: inSeongElement,
        reason: '일간이 약하여 인성으로 보강',
        description: `${inSeongElement} 오행을 통해 학습과 성찰의 시간을 가지세요.`
      };
    }
  }
  // 중간인 경우: 부족한 오행 찾기
  else {
    const missingElements = Object.entries(fiveElementCount)
      .filter(([_, count]) => count === 0)
      .map(([element, _]) => element as FiveElement);

    if (missingElements.length > 0) {
      const missing = missingElements[0];
      primary = {
        element: missing,
        reason: '균형을 위해 부족한 오행 보충',
        description: `${missing} 오행을 활용하면 더 균형 잡힌 삶을 살 수 있습니다.`
      };
    } else {
      // 모든 오행이 있는 경우, 가장 적은 오행
      const weakestElement = Object.entries(fiveElementCount)
        .reduce((min, [elem, count]) => count < min.count ? { element: elem as FiveElement, count } : min,
                { element: dayMasterElement, count: Infinity });

      primary = {
        element: weakestElement.element,
        reason: '균형을 위해 가장 적은 오행 강화',
        description: `${weakestElement.element} 오행을 더 활용하면 더욱 균형 잡힐 수 있습니다.`
      };
    }
  }

  // 보조 용신: 월지의 오행과 다른, 필요한 오행
  if (primary && primary.element !== monthElement) {
    secondary = {
      element: monthElement,
      reason: '월령(월지) 오행',
      description: `${monthElement} 오행은 본래 가지고 있는 에너지로 활용 가능합니다.`
    };
  }

  const interpretation = generateYongShenInterpretation(primary, secondary, dayMasterStrength);

  return { primary, secondary, interpretation };
}

function getProducingElement(element: FiveElement): FiveElement {
  const map: Record<FiveElement, FiveElement> = {
    '목': '수', '화': '목', '토': '화', '금': '토', '수': '금'
  };
  return map[element];
}

function getProducedElement(element: FiveElement): FiveElement {
  const map: Record<FiveElement, FiveElement> = {
    '목': '화', '화': '토', '토': '금', '금': '수', '수': '목'
  };
  return map[element];
}

function getControlledElement(element: FiveElement): FiveElement {
  const map: Record<FiveElement, FiveElement> = {
    '목': '토', '화': '금', '토': '수', '금': '목', '수': '화'
  };
  return map[element];
}

function generateYongShenInterpretation(
  primary: YongShen | null,
  secondary: YongShen | null,
  dayMasterStrength: DayMasterStrengthAnalysis
): string {
  if (!primary) {
    return '용신을 찾기 어려운 사주입니다. 균형 잡힌 생활 습관이 중요합니다.';
  }

  let interpretation = `용신(用神)은 ${primary.element} 오행입니다. `;
  interpretation += primary.description;

  if (secondary) {
    interpretation += ` 보조 용신은 ${secondary.element} 오행으로, ${secondary.description}`;
  }

  interpretation += '\n\n';
  interpretation += `일간이 ${dayMasterStrength.strength}하므로, `;
  if (['강', '매우강'].includes(dayMasterStrength.strength)) {
    interpretation += '자신의 에너지를 적절히 발산하는 활동(운동, 창작, 사업 등)이 좋습니다.';
  } else {
    interpretation += '자신을 보강하고 쉬는 활동(독서, 휴식, 자기계발 등)이 좋습니다.';
  }

  return interpretation;
}
