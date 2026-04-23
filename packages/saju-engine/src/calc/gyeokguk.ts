import type {
  FiveElement,
  Gyeokguk,
  ElementLine,
  SajuPillars,
  FiveElementDistribution,
} from '@saju-app/shared-types';

/**
 * 격국(格局) 복합 분석
 *
 * 월지 본기 + 전체 명식 오행 구조를 종합 분석하여
 * 중국 팔자명리학 스타일의 복합 격국을 판별합니다.
 */

// ===== 오행 관계 =====

const PRODUCES: Record<FiveElement, FiveElement> = {
  '목': '화', '화': '토', '토': '금', '금': '수', '수': '목',
};
const CONTROLS: Record<FiveElement, FiveElement> = {
  '목': '토', '화': '금', '토': '수', '금': '목', '수': '화',
};
function producedBy(e: FiveElement): FiveElement {
  return ({ '목': '수', '화': '목', '토': '화', '금': '토', '수': '금' } as Record<FiveElement, FiveElement>)[e];
}
function controlledBy(e: FiveElement): FiveElement {
  return ({ '목': '금', '화': '수', '토': '목', '금': '화', '수': '토' } as Record<FiveElement, FiveElement>)[e];
}

// ===== 정확한 십신 (음양 구분) =====

type PreciseTenGod =
  | '비견' | '겁재' | '식신' | '상관'
  | '편재' | '정재' | '편관' | '정관'
  | '편인' | '정인';

function getTenGod(
  dmElement: FiveElement, dmYinYang: '양' | '음',
  otherElement: FiveElement, otherYinYang: '양' | '음',
): PreciseTenGod {
  const same = dmYinYang === otherYinYang;
  if (dmElement === otherElement) return same ? '비견' : '겁재';
  if (PRODUCES[dmElement] === otherElement) return same ? '식신' : '상관';
  if (CONTROLS[dmElement] === otherElement) return same ? '편재' : '정재';
  if (CONTROLS[otherElement] === dmElement) return same ? '편관' : '정관';
  return same ? '편인' : '정인';
}

// ===== 십신 그룹 =====

type TenGodRole = '비겁' | '식상' | '재성' | '관성' | '인성';

function tenGodRole(tg: PreciseTenGod): TenGodRole {
  if (tg === '비견' || tg === '겁재') return '비겁';
  if (tg === '식신' || tg === '상관') return '식상';
  if (tg === '편재' || tg === '정재') return '재성';
  if (tg === '편관' || tg === '정관') return '관성';
  return '인성';
}

// ===== 메인 함수 =====

export function determineGyeokguk(
  pillars: SajuPillars,
  fiveElements: FiveElementDistribution,
): Gyeokguk {
  const dm = pillars.day.heavenlyStem;
  const dmEl = dm.element;

  // 1. 기본 격국 (월지 본기 기준)
  const monthBranch = pillars.month.earthlyBranch;
  const bonGi = monthBranch.hiddenStems[0];
  const baseTenGod = getTenGod(dmEl, dm.yinYang, bonGi.element, bonGi.yinYang);
  const { name, hanja } = basicGyeokguk(baseTenGod);

  // 2. 전체 명식의 십신 역할 분포 계산
  const allStems = collectAllStems(pillars);
  const roles = allStems.map(s => tenGodRole(getTenGod(dmEl, dm.yinYang, s.element, s.yinYang)));
  const roleSet = new Set(roles);

  // 3. 복합 구조 판별
  const structure = analyzeStructure(dmEl, roleSet, fiveElements);

  // 4. 압박/보호 라인 추적
  const pressureLines = tracePressureLines(dmEl, fiveElements);
  const supportLines = traceSupportLines(dmEl, fiveElements);

  // 5. 결손 오행 영향
  const missing = findMissingImpact(dmEl, fiveElements);

  // 6. 동적 특성/조언 생성
  const { characteristics, advice } = generateDynamicInsights(dmEl, structure.type, roleSet, fiveElements);

  return {
    name,
    hanja,
    tenGod: baseTenGod,
    element: bonGi.element,
    structureType: structure.type,
    structureDesc: structure.desc,
    pressureLines,
    supportLines,
    missingImpact: missing,
    description: structure.desc,
    characteristics,
    advice,
  };
}

// ===== 기본 격국명 =====

function basicGyeokguk(tg: PreciseTenGod): { name: string; hanja: string } {
  const map: Record<string, { name: string; hanja: string }> = {
    '정관': { name: '정관격', hanja: '正官格' },
    '편관': { name: '편관격', hanja: '偏官格' },
    '정인': { name: '정인격', hanja: '正印格' },
    '편인': { name: '편인격', hanja: '偏印格' },
    '식신': { name: '식신격', hanja: '食神格' },
    '상관': { name: '상관격', hanja: '傷官格' },
    '정재': { name: '정재격', hanja: '正財格' },
    '편재': { name: '편재격', hanja: '偏財格' },
    '비견': { name: '월건록격', hanja: '月建祿格' },
    '겁재': { name: '월건록격', hanja: '月建祿格' },
  };
  return map[tg] || { name: '월건록격', hanja: '月建祿格' };
}

// ===== 전체 천간 수집 =====

function collectAllStems(pillars: SajuPillars) {
  const stems: { element: FiveElement; yinYang: '양' | '음' }[] = [];
  // 년간, 월간, 일간, 시간 (일간 제외)
  for (const key of ['year', 'month', 'hour'] as const) {
    const p = pillars[key];
    if (p) {
      stems.push({ element: p.heavenlyStem.element, yinYang: p.heavenlyStem.yinYang });
      for (const hs of p.earthlyBranch.hiddenStems) {
        stems.push({ element: hs.element, yinYang: hs.yinYang });
      }
    }
  }
  // 일간의 지지 장간도 포함
  for (const hs of pillars.day.earthlyBranch.hiddenStems) {
    stems.push({ element: hs.element, yinYang: hs.yinYang });
  }
  return stems;
}

// ===== 복합 구조 판별 =====

function analyzeStructure(
  dmEl: FiveElement,
  roleSet: Set<TenGodRole>,
  fe: FiveElementDistribution,
): { type: string; desc: string } {
  const has = (r: TenGodRole) => roleSet.has(r);
  const parts: string[] = [];

  // 주요 작용 십신 그룹 식별
  if (has('재성') && has('관성')) parts.push('재관혼잡');
  else if (has('재성') && !has('관성')) parts.push('재성중심');
  else if (has('관성') && !has('재성')) parts.push('관성중심');

  if (has('인성')) parts.push('인성보좌');
  if (has('식상')) parts.push('식상발산');

  // 오행 과부족
  const strong = Object.entries(fe).filter(([_, c]) => c >= 3).map(([e]) => e as FiveElement);
  const missing = Object.entries(fe).filter(([_, c]) => c === 0).map(([e]) => e as FiveElement);

  // 신강/신약 판단
  const supportCount = (fe[dmEl] || 0) + (fe[producedBy(dmEl)] || 0);
  const attackCount = (fe[CONTROLS[dmEl]] || 0) + (fe[controlledBy(dmEl)] || 0);
  const isWeak = attackCount > supportCount;

  const strengthLabel = isWeak ? '신약' : '신강';

  // 구조 설명 생성
  let desc = `일간 ${dmEl}은 ${strengthLabel} 구조입니다. `;
  if (parts.length > 0) {
    desc += `${parts.join(' + ')} 형태이며, `;
  }
  if (strong.length > 0) {
    desc += `${strong.join(', ')} 오행이 강하고, `;
  }
  if (missing.length > 0) {
    desc += `${missing.join(', ')} 오행이 결손되어 있습니다. `;
  }

  // 핵심 관계 설명
  const prodEl = producedBy(dmEl);
  const ctrlEl = controlledBy(dmEl);
  desc += `${prodEl}(인성)이 ${dmEl}을(를) 생조${fe[prodEl] > 0 ? '하고' : '하지 못하며'}, `;
  desc += `${ctrlEl}(관성)이 ${dmEl}을(를) 극${fe[ctrlEl] > 0 ? '합니다' : '하지 못합니다'}.`;

  return {
    type: parts.length > 0 ? parts.join(' + ') : '균형형',
    desc,
  };
}

// ===== 압박 라인 추적 =====

function tracePressureLines(dmEl: FiveElement, fe: FiveElementDistribution): ElementLine[] {
  const lines: ElementLine[] = [];

  // 일간을 극하는 오행 (관성)
  const ctrlEl = controlledBy(dmEl);
  // 관성을 생하는 오행 (재성)
  const wealthEl = producedBy(ctrlEl);

  // 재성 → 관성 → 일간
  if (fe[ctrlEl] > 0) {
    const hasWealth = fe[wealthEl] > 0;
    lines.push({
      path: hasWealth ? `${wealthEl}→${ctrlEl}→${dmEl}` : `${ctrlEl}→${dmEl}`,
      description: hasWealth
        ? `재성(${wealthEl})이 관성(${ctrlEl})을 생하고, 관성이 일간(${dmEl})을 극`
        : `관성(${ctrlEl})이 일간(${dmEl})을 직접 극`,
      meaning: hasWealth
        ? '재물이 권력/책임을 키우고 본인을 압박하는 구조'
        : '직장, 관계 등에서 직접적인 압박을 받는 구조',
      severity: fe[ctrlEl] >= 3 ? 'strong' : fe[ctrlEl] >= 2 ? 'medium' : 'weak',
    });
  }

  // 일간이 극하는 오행 (재성) — 과다하면 일간 기운 소모
  const targetEl = CONTROLS[dmEl];
  if (fe[targetEl] >= 3) {
    lines.push({
      path: `${dmEl}→${targetEl}`,
      description: `일간(${dmEl})이 재성(${targetEl})을 과도하게 극제`,
      meaning: '재물/업무에 에너지를 과다하게 쏟아 자신을 소진시키는 구조',
      severity: 'medium',
    });
  }

  // 일간을 생하는 오행을 극하는 오행 (인성을 극하는 오행)
  const sealEl = producedBy(dmEl);
  const sealKiller = controlledBy(sealEl);
  if (fe[sealKiller] > 0 && fe[sealEl] > 0) {
    lines.push({
      path: `${sealKiller}→${sealEl}→${dmEl}`,
      description: `${sealKiller}이(가) 인성(${sealEl})을 극제하여 일간(${dmEl})의 보호막 약화`,
      meaning: '도와주는 사람이나 환경이 공격받아 지원이 끊길 위험',
      severity: fe[sealKiller] >= 2 ? 'strong' : 'medium',
    });
  }

  return lines;
}

// ===== 보호 라인 추적 =====

function traceSupportLines(dmEl: FiveElement, fe: FiveElementDistribution): ElementLine[] {
  const lines: ElementLine[] = [];

  // 인성 → 일간 (생조)
  const sealEl = producedBy(dmEl);
  if (fe[sealEl] > 0) {
    lines.push({
      path: `${sealEl}→${dmEl}`,
      description: `인성(${sealEl})이 일간(${dmEl})을 생조`,
      meaning: '지식, 학문, 어른의 도움으로 자신을 보호받는 구조',
      severity: fe[sealEl] >= 3 ? 'strong' : fe[sealEl] >= 2 ? 'medium' : 'weak',
    });
  }

  // 비겁 (동일 오행) 지원
  if (fe[dmEl] >= 2) {
    lines.push({
      path: `${dmEl}+${dmEl}`,
      description: `비겁(동일 오행 ${dmEl})이 일간을 후원`,
      meaning: '동료, 형제, 친구의 도움으로 자신을 강화하는 구조',
      severity: fe[dmEl] >= 3 ? 'strong' : 'medium',
    });
  }

  // 식상 → 재성 흐름 (일간 기운 발산)
  const outputEl = PRODUCES[dmEl];
  if (fe[outputEl] > 0) {
    const wealthEl = CONTROLS[dmEl];
    lines.push({
      path: `${dmEl}→${outputEl}${fe[wealthEl] > 0 ? `→${wealthEl}` : ''}`,
      description: `식상(${outputEl})으로 기운을 발산${fe[wealthEl] > 0 ? `하여 재성(${wealthEl})을 창출` : ''}`,
      meaning: fe[wealthEl] > 0
        ? '재능과 노력으로 재물을 창출하는 능력이 있음'
        : '재능과 표현력으로 에너지를 발산하는 구조',
      severity: 'medium',
    });
  }

  return lines;
}

// ===== 결손 오행 영향 =====

function findMissingImpact(dmEl: FiveElement, fe: FiveElementDistribution): string {
  const missing = (Object.entries(fe) as [FiveElement, number][])
    .filter(([_, c]) => c === 0)
    .map(([e]) => e);

  if (missing.length === 0) return '모든 오행이 갖춰져 있어 생극 사슬이 원활합니다.';

  const impacts: string[] = [];
  for (const m of missing) {
    if (m === producedBy(dmEl)) {
      impacts.push(`${m}(인성) 부재 → 보호막 없음, 학문/어른의 도움 부족`);
    } else if (m === CONTROLS[dmEl]) {
      impacts.push(`${m}(재성) 부재 → 재물 운 약화, 식상→재성 사슬 단절`);
    } else if (m === PRODUCES[dmEl]) {
      impacts.push(`${m}(식상) 부재 → 자기 표현/실행력 부족, 재물 창출 경로 차단`);
    } else if (m === controlledBy(dmEl)) {
      impacts.push(`${m}(관성) 부재 → 규율/체계 약화, 조직 적응력 저하`);
    } else {
      impacts.push(`${m} 부재 → 해당 오행 관련 영역의 기운 필요`);
    }
  }
  return impacts.join(' / ');
}

// ===== 동적 특성/조언 생성 =====

function generateDynamicInsights(
  dmEl: FiveElement,
  structureType: string,
  roleSet: Set<TenGodRole>,
  fe: FiveElementDistribution,
): { characteristics: string[]; advice: string[] } {
  const characteristics: string[] = [];
  const advice: string[] = [];

  // 구조 기반 특성
  if (structureType.includes('재관혼잡')) {
    characteristics.push('책임감이 강하고 현실적인 사고를 가짐');
    characteristics.push('재물과 권력의 압박을 동시에 받는 구조');
    advice.push('재물 문제로 인한 스트레스 관리가 필수');
  }
  if (structureType.includes('인성보좌')) {
    characteristics.push('학습력과 보호 본능이 강함');
    characteristics.push('생각이 먼저오고 행동은 뒤따르는 타입');
    advice.push('따뜻한 환경(인성 기운)이 인생의 핵심 열쇠');
  }
  if (structureType.includes('식상발산')) {
    characteristics.push('재능과 표현력이 풍부함');
    advice.push('재능을 실질적 성과로 연결하면 큰 발전 가능');
  }
  if (structureType.includes('관성중심')) {
    characteristics.push('조직 적응력이 뛰어남');
    advice.push('안정적인 조직에서 전문성을 쌓는 것이 유리');
  }

  // 결손 기반 조언
  const missing = (Object.entries(fe) as [FiveElement, number][])
    .filter(([_, c]) => c === 0).map(([e]) => e);
  if (missing.includes(PRODUCES[dmEl])) {
    advice.push('자기 표현과 실행력을 의식적으로 키워야 함');
    characteristics.push('내면형, 안정지향 성향');
  }
  if (missing.includes('금')) {
    advice.push('결단력과 실행력을 기르는 활동(운동, 프로젝트) 권장');
  }

  // 중복 제거 및 기본값
  const uniqueChars = [...new Set(characteristics)];
  const uniqueAdvice = [...new Set(advice)];

  if (uniqueChars.length === 0) {
    uniqueChars.push('오행이 고르게 분포된 균형 잡힌 성향');
  }
  if (uniqueAdvice.length === 0) {
    uniqueAdvice.push('현재의 균형을 유지하며 자신의 강점을 발휘하세요');
  }

  return { characteristics: uniqueChars, advice: uniqueAdvice };
}
