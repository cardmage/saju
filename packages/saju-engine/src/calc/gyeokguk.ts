import type { FiveElement, Gyeokguk, SajuPillars } from '@saju-app/shared-types';

/**
 * 격국(格局) 판별
 *
 * 월지(月支)의 본기(本氣)가 일간(日干)과 맺는 십신 관계로 격국을 정합니다.
 * 중국 팔자명리학의 핵심 분석 체계입니다.
 */

// ===== 오행 관계 매핑 =====

const PRODUCES: Record<FiveElement, FiveElement> = {
  '목': '화', '화': '토', '토': '금', '금': '수', '수': '목',
};

const CONTROLS: Record<FiveElement, FiveElement> = {
  '목': '토', '화': '금', '토': '수', '금': '목', '수': '화',
};

function getProducedBy(e: FiveElement): FiveElement {
  const map: Record<FiveElement, FiveElement> = {
    '목': '수', '화': '목', '토': '화', '금': '토', '수': '금',
  };
  return map[e];
}

// ===== 정확한 십신 판별 (음양 구분) =====

type PreciseTenGod =
  | '비견' | '겁재'
  | '식신' | '상관'
  | '편재' | '정재'
  | '편관' | '정관'
  | '편인' | '정인';

function getPreciseTenGod(
  dayMasterElement: FiveElement,
  dayMasterYinYang: '양' | '음',
  otherElement: FiveElement,
  otherYinYang: '양' | '음',
): PreciseTenGod {
  const sameYinYang = dayMasterYinYang === otherYinYang;

  if (dayMasterElement === otherElement) {
    return sameYinYang ? '비견' : '겁재';
  }

  if (PRODUCES[dayMasterElement] === otherElement) {
    // 내가 생하는 오행
    return sameYinYang ? '식신' : '상관';
  }

  if (CONTROLS[dayMasterElement] === otherElement) {
    // 내가 극하는 오행
    return sameYinYang ? '편재' : '정재';
  }

  if (CONTROLS[otherElement] === dayMasterElement) {
    // 나를 극하는 오행
    return sameYinYang ? '편관' : '정관';
  }

  // 나를 생하는 오행
  return sameYinYang ? '편인' : '정인';
}

// ===== 격국별 데이터 =====

interface GyeokgukData {
  name: string;
  hanja: string;
  description: string;
  characteristics: string[];
  advice: string[];
}

const GYEOKGUK_DATA: Record<string, GyeokgukData> = {
  '정관격': {
    name: '정관격',
    hanja: '正官格',
    description: '월지 본기가 일간을 극하는 정관(正官)인 격국입니다. 정관은 규율, 명예, 직위를 상징하며, 사회적 질서 속에서 발전하는 체질입니다.',
    characteristics: ['원칙을 중시하는 성격', '조직적이고 체계적인 사고', '책임감이 강함', '공직이나 관리직에 적합'],
    advice: ['규칙과 법도를 지키는 삶이 길합니다', '공직, 관리, 법률 분야에서 두각을 나타냅니다', '인간관계에서 예의를 갖추면 복을 받습니다', '정관이 손상되지 않도록 무리한 도박은 피하세요'],
  },
  '편관격': {
    name: '편관격',
    hanja: '偏官格',
    description: '월지 본기가 일간을 극하는 편관(偏官)인 격국입니다. 편관은 권력, 결단력, 경쟁을 상징하며, 강한 추진력으로 목표를 달성합니다.',
    characteristics: ['결단력이 뛰어남', '경쟁을 두려워하지 않음', '권력과 통솔력이 있음', '위기 상황에서 진가를 발휘'],
    advice: ['군인, 경찰, 스포츠 등 경쟁 분야가 유리합니다', '편관을 식신으로 제복(制伏)하면 권력을 얻습니다', '충동적인 결정은 피하고 신중을 기하세요', '건강 관리에 특히 주의하세요'],
  },
  '정인격': {
    name: '정인격',
    hanja: '正印格',
    description: '월지 본기가 일간을 생하는 정인(正印)인 격국입니다. 정인은 학문, 자애, 보호를 상징하며, 지식을 바탕으로 타인을 이끕니다.',
    characteristics: ['학문과 지식을 사랑함', '타인을 배려하는 따뜻한 마음', '교육과 멘토링에 재능', '차분하고 인내심이 강함'],
    advice: ['교육, 연구, 문화 분야에서 재능을 발휘합니다', '학문과 자격증 취득이 운을 엽니다', '어머니나 윗사람의 도움을 받을 운입니다', '인(印)이 과하면 의존적이 될 수 있으니 자립도 중요합니다'],
  },
  '편인격': {
    name: '편인격',
    hanja: '偏印格',
    description: '월지 본기가 일간을 생하는 편인(偏印)인 격국입니다. 편인은 독창성, 직관, 비주류적 사고를 상징하며, 독특한 영역에서 두각을 나타냅니다.',
    characteristics: ['독창적이고 비판적인 사고', '직감과 영감이 뛰어남', '예술, 종교, 철학에 관심', '남다른 시각과 접근법'],
    advice: ['예술, 종교, 철학, IT 등 독창적 분야가 유리합니다', '편인의 기운을 식상으로 발산하면 재능이 빛납니다', '고집을 줄이고 유연함을 기르세요', '정서적 안정을 위해 명상이나 취미를 가지세요'],
  },
  '식신격': {
    name: '식신격',
    hanja: '食神格',
    description: '월지 본기가 일간이 생하는 식신(食神)인 격국입니다. 식신은 재능, 복록, 온화함을 상징하며, 자연스럽게 복을 누리는 체질입니다.',
    characteristics: ['재능이 풍부하고 다재다능', '온화하고 여유로운 성격', '미식과 예술을 즐김', '인복이 많음'],
    advice: ['식신이 재성을 생하면 부자가 됩니다', '요리, 예술, 엔터테인먼트 분야에서 재능을 발휘합니다', '과식이나 향락에 빠지지 않도록 주의하세요', '자연스러운 흐름을 따르면 복이 저절로 옵니다'],
  },
  '상관격': {
    name: '상관격',
    hanja: '傷官格',
    description: '월지 본기가 일간이 생하는 상관(傷官)인 격국입니다. 상관은 창의력, 반항심, 뛰어난 표현력을 상징하며, 기존 틀을 깨며 발전합니다.',
    characteristics: ['뛰어난 창의력과 표현력', '권위에 얽매이지 않음', '논리적이고 언변이 좋음', '변화와 혁신을 추구'],
    advice: ['상관이 정관을 극하지 않도록 주의하세요 (상관겸정관의 경우 예외)', '기술, 법률, 언론, 예술 분야에서 재능을 발휘합니다', '인내심을 기르면 큰 성취를 얻습니다', '말실수로 인한 구설에 주의하세요'],
  },
  '정재격': {
    name: '정재격',
    hanja: '正財格',
    description: '월지 본기가 일간이 극하는 정재(正財)인 격국입니다. 정재는 근면, 성실, 정당한 부를 상징하며, 꾸준한 노력으로 재물을 축적합니다.',
    characteristics: ['근면하고 성실함', '계획적이고 체계적인 재물 관리', '신뢰를 중시함', '가정적이고 안정 지향'],
    advice: ['부동산, 금융, 유통 등 안정적 사업이 유리합니다', '근검절약과 성실이 부를 부릅니다', '투기나 일확천금은 피하세요', '배우자의 도움으로 재물운이 향상됩니다'],
  },
  '편재격': {
    name: '편재격',
    hanja: '偏財格',
    description: '월지 본기가 일간이 극하는 편재(偏財)인 격국입니다. 편재는 활동성, 교제, 투자를 상징하며, 넓은 인맥으로 기회를 만듭니다.',
    characteristics: ['사교적이고 활동적', '투자와 사업 감각이 뛰어남', '사람을 끌어당기는 매력', '다양한 분야에 관심'],
    advice: ['영업, 무역, 투자 분야에서 재능을 발휘합니다', '인맥을 활용하면 큰 기회를 잡을 수 있습니다', '편재가 너무 많으면 산만해질 수 있으니 집중력을 기르세요', '거래와 투자는 신중하게 접근하세요'],
  },
  '월건록격': {
    name: '월건록격',
    hanja: '月建祿格',
    description: '월지 본기가 일간과 같은 오행인 격국입니다. 비견/겁재가 월령에 자리하여 자립과 경쟁을 상징합니다. 강한 자아로 스스로 개척하는 체질입니다.',
    characteristics: ['자립심이 매우 강함', '경쟁에서 물러서지 않음', '독립적이고 주관이 뚜렷함', '스스로 기회를 만드는 개척 정신'],
    advice: ['창업이나 프리랜서 등 독립적 활동이 유리합니다', '동업보다는 단독 사업이 맞습니다', '인화와 협력을 배우면 더 큰 성취를 얻습니다', '겸손을 실천하면 인복이 따릅니다'],
  },
};

// ===== 십신 → 격국 매핑 =====

const TENGOD_TO_GYEOKGUK: Record<string, string> = {
  '정관': '정관격',
  '편관': '편관격',
  '정인': '정인격',
  '편인': '편인격',
  '식신': '식신격',
  '상관': '상관격',
  '정재': '정재격',
  '편재': '편재격',
  '비견': '월건록격',
  '겁재': '월건록격',
};

// ===== 메인 함수 =====

export function determineGyeokguk(pillars: SajuPillars): Gyeokguk {
  const dayMaster = pillars.day.heavenlyStem;
  const monthBranch = pillars.month.earthlyBranch;

  // 월지의 본기 (첫 번째 장간)
  const bonGi = monthBranch.hiddenStems[0];

  // 본기와 일간의 정확한 십신 관계 파악 (음양 구분)
  const tenGod = getPreciseTenGod(
    dayMaster.element,
    dayMaster.yinYang,
    bonGi.element,
    bonGi.yinYang,
  );

  // 십신 → 격국 매핑
  const gyeokgukName = TENGOD_TO_GYEOKGUK[tenGod] || '월건록격';
  const data = GYEOKGUK_DATA[gyeokgukName];

  return {
    name: data.name,
    hanja: data.hanja,
    tenGod,
    element: bonGi.element,
    description: data.description,
    characteristics: data.characteristics,
    advice: data.advice,
  };
}
