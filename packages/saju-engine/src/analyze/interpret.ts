import type { SajuPillars, FiveElementDistribution, BasicInterpretation, DayMasterInfo, FiveElement } from '@saju-app/shared-types';
import { analyzeElementBalance } from './five-elements.js';

/**
 * 일간별 기본 성향 설명
 */
const DAY_MASTER_DESCRIPTIONS: Record<string, string> = {
  '甲': '소나무처럼 곧고 굳센 성격. 리더십이 강하고 독립적이며, 자기 주관이 뚜렷합니다.',
  '乙': '풀과 덩굴처럼 유연하고 적응력이 뛰어남. 타인을 배려하고 협조적인 성향입니다.',
  '丙': '태양처럼 밝고 열정적. 사교성이 좋고 주변을 밝히는 존재지만, 참을성이 부족할 수 있습니다.',
  '丁': '촛불처럼 따뜻하고 섬세한 마음. 예술적 감각이 뛰어나고 직감이 발달했습니다.',
  '戊': '큰 산처럼 든든하고 신뢰감 있는 성격. 포용력이 크지만 고집이 셀 수 있습니다.',
  '己': '비옥한 흙처럼 모든 것을 키워내는 포용력. 배려심이 깊고 헌신적인 성향입니다.',
  '庚': '쇠처럼 결단력 있고 의리가 강함. 정의롭고 원칙을 중시하며 직선적으로 표현합니다.',
  '辛': '보석처럼 세련되고 섬세함. 미적 감각이 뛰어나고 완벽을 추구하는 성향입니다.',
  '壬': '바다처럼 넓은 마음과 지혜. 자유분방하고 융통성이 있으며 지적 호기심이 강합니다.',
  '癸': '이슬처럼 부드럽고 유연함. 내면에 깊은 지혜를 지니고 세심한 관찰력을 가졌습니다.',
};

/** 오행별 보충 조언 */
const ELEMENT_ADVICE: Record<FiveElement, { strong: string; weak: string }> = {
  '목': {
    strong: '성장과 창의성이 강합니다. 다만 고집이 세질 수 있으니 유연함을 기르세요.',
    weak: '계획성과 창의성을 기르면 좋겠습니다. 새로운 도전을 두려워하지 마세요.',
  },
  '화': {
    strong: '열정과 표현력이 넘칩니다. 다만 조급해질 수 있으니 여유를 가지세요.',
    weak: '열정과 표현력을 기르면 좋겠습니다. 감정을 솔직하게 표현해보세요.',
  },
  '토': {
    strong: '안정과 포용력이 강합니다. 다만 변화에 느릴 수 있으니 유연함을 기르세요.',
    weak: '안정감과 끈기를 기르면 좋겠습니다. 한 가지를 끝까지 밀고 나가보세요.',
  },
  '금': {
    strong: '결단력과 정밀함이 강합니다. 다만 융통성이 부족할 수 있으니 열린 마음을 가지세요.',
    weak: '결단력과 정밀함을 기르면 좋겠습니다. 원칙을 세우고 지켜보세요.',
  },
  '수': {
    strong: '지혜와 소통력이 뛰어납니다. 다만 우유부단해질 수 있으니 결단력을 기르세요.',
    weak: '유연함과 소통력을 기르면 좋겠습니다. 다양한 시각을 받아들이세요.',
  },
};

/**
 * 기본 해석 생성
 */
export function interpretBasic(
  pillars: SajuPillars,
  fiveElements: FiveElementDistribution,
): BasicInterpretation {
  const dayMaster = getDayMasterInfo(pillars);
  const balance = analyzeElementBalance(fiveElements);

  // 일간 설명에 오행 과부족 정보 추가
  const elementBalance = { ...balance };

  return {
    dayMaster,
    elementBalance,
  };
}

function getDayMasterInfo(pillars: SajuPillars): DayMasterInfo {
  const stem = pillars.day.heavenlyStem;
  return {
    character: stem.hanja,
    hangul: stem.hangul,
    element: stem.element,
    yinYang: stem.yinYang,
    description: DAY_MASTER_DESCRIPTIONS[stem.hanja] || '',
  };
}
