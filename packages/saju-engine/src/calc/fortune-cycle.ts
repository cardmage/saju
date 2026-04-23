import type {
  Pillar,
  Daewun,
  Sewun,
  FortuneCycle,
  BirthDateTime,
  SajuPillars,
  GanjiRelationship,
  RelationshipType,
  DaewunDirection,
} from '@saju-app/shared-types';
import { getYearPillar } from './year-pillar.js';
import { getAdjustedMonth } from './month-pillar.js';
import {
  HEAVENLY_STEMS,
  EARTHLY_BRANCHES,
  getSolarTermDate,
  SOLAR_TERMS,
} from '../constants/index.js';

// 천간 합 관계
const HEAVENLY_STEM_COMBINATIONS: Record<string, string> = {
  '甲己': '토',
  '乙庚': '금',
  '丙辛': '수',
  '丁壬': '목',
  '戊癸': '화',
  '己甲': '토',
  '庚乙': '금',
  '辛丙': '수',
  '壬丁': '목',
  '癸戊': '화',
};

// 지지 합 관계
const EARTHLY_BRANCH_COMBINATIONS: Record<string, string> = {
  '子丑': '토',
  '寅亥': '목',
  '卯戌': '화',
  '辰酉': '금',
  '巳申': '수',
  '午未': '화',
  '丑子': '토',
  '亥寅': '목',
  '戌卯': '화',
  '酉辰': '금',
  '申巳': '수',
  '未午': '화',
};

// 지지 충 관계
const EARTHLY_BRANCH_CLASHES: Record<string, string> = {
  '子午': '충',
  '丑未': '충',
  '寅申': '충',
  '卯酉': '충',
  '辰戌': '충',
  '巳亥': '충',
};

// 지지 형 관계
const EARTHLY_BRANCH_PUNISHMENTS: Record<string, string> = {
  '子卯': '형',
  '寅巳': '형',
  '丑戌': '형',
  '辰辰': '자형',
  '午午': '자형',
  '酉酉': '자형',
  '亥亥': '자형',
  '申申': '자형',
  '未未': '자형',
  '卯子': '형',
  '巳寅': '형',
  '戌丑': '형',
};

// 지지 해 관계
const EARTHLY_BRANCH_HARMS: Record<string, string> = {
  '子未': '해',
  '丑午': '해',
  '寅巳': '해',
  '卯辰': '해',
  '申亥': '해',
  '未子': '해',
  '午丑': '해',
  '巳寅': '해',
  '辰卯': '해',
  '亥申': '해',
};

// 지지 파 관계
const EARTHLY_BRANCH_BREAKS: Record<string, string> = {
  '子酉': '파',
  '丑辰': '파',
  '寅亥': '파',
  '卯午': '파',
  '巳申': '파',
  '未戌': '파',
  '酉子': '파',
  '辰丑': '파',
  '亥寅': '파',
  '午卯': '파',
  '申巳': '파',
  '戌未': '파',
};

// ===== 메인 함수 =====

export function calculateFortuneCycle(
  birth: BirthDateTime,
  pillars: SajuPillars,
): FortuneCycle {
  const daewun = calculateDaewun(birth, pillars);
  const currentYear = new Date().getFullYear();
  const sewun = calculateSewun(birth, currentYear);

  const currentDaewun = findCurrentDaewun(daewun, currentYear);
  const interpretation = generateFortuneInterpretation(currentDaewun, sewun, currentYear);

  if (currentDaewun) {
    analyzeDaewunRelationships(currentDaewun, pillars);
  }

  return {
    daewun,
    currentDaewun,
    sewun,
    interpretation,
  };
}

// ===== 대운 계산 =====

function calculateDaewun(birth: BirthDateTime, pillars: SajuPillars): Daewun[] {
  const daewun: Daewun[] = [];

  const monthPillar = pillars.month;
  const monthStemIndex = monthPillar.heavenlyStem.index;
  const monthBranchIndex = monthPillar.earthlyBranch.index;

  // 연간 양음 판단 (입춘 기준 조정된 연주 사용)
  const yearPillar = getYearPillar(birth.year, birth.month, birth.day);
  const isYangYear = yearPillar.heavenlyStem.yinYang === '양';

  // 대운 방향 결정
  // 남자 + 양년 → 순행(順行), 남자 + 음년 → 역행(逆行)
  // 여자 + 양년 → 역행(逆行), 여자 + 음년 → 순행(順行)
  const isMale = birth.gender !== 'female'; // undefined 포함 male 취급
  const isForward = isMale ? isYangYear : !isYangYear;
  const direction: DaewunDirection = isForward ? 'forward' : 'backward';

  // 대운 시작 나이 계산 (절기 기준 정확한 계산)
  const startAge = calculateDaewunStartAge(birth, isForward);

  // 8개 대운 계산 (각 10년 = 총 80년)
  for (let i = 0; i < 8; i++) {
    const age = startAge + i * 10;
    const startYear = birth.year + age;

    const pillar = calculateDaewunPillar(monthStemIndex, monthBranchIndex, i, isForward);

    daewun.push({
      year: startYear,
      age,
      pillar,
      duration: 10,
      startDate: buildDateString(birth.year + age, birth.month, birth.day),
      endDate: buildDateString(birth.year + age + 10, birth.month, birth.day),
      direction,
    });
  }

  return daewun;
}

/**
 * 대운 시작 나이 계산 (절기 기준)
 *
 * 순행: 생일로부터 다음 절기까지의 일수를 3일=1년으로 환산
 * 역행: 현재 절기로부터 생일까지의 일수를 3일=1년으로 환산
 */
function calculateDaewunStartAge(birth: BirthDateTime, isForward: boolean): number {
  const { monthIndex } = getAdjustedMonth(birth.year, birth.month, birth.day);
  const birthDate = new Date(birth.year, birth.month - 1, birth.day);

  // 현재 월주를 시작한 절기의 연도 결정
  // 예: 1월 초순(소한 이전) 출생 → 전년 대설이 현재 절기
  const currentTermYear =
    SOLAR_TERMS[monthIndex].month > birth.month ? birth.year - 1 : birth.year;
  const currentTermInfo = getSolarTermDate(currentTermYear, monthIndex);
  const currentTermDate = new Date(
    currentTermYear,
    currentTermInfo.month - 1,
    currentTermInfo.day,
  );

  // 다음 절기 연도 결정
  const nextIdx = (monthIndex + 1) % 12;
  const nextTermYear =
    SOLAR_TERMS[nextIdx].month <= SOLAR_TERMS[monthIndex].month
      ? currentTermYear + 1
      : currentTermYear;
  const nextTermInfo = getSolarTermDate(nextTermYear, nextIdx);
  const nextTermDate = new Date(nextTermYear, nextTermInfo.month - 1, nextTermInfo.day);

  // 일수 차이 계산
  let daysDiff: number;
  if (isForward) {
    // 순행: 생일 → 다음 절기
    daysDiff = daysBetween(birthDate, nextTermDate);
  } else {
    // 역행: 현재 절기 → 생일
    daysDiff = daysBetween(currentTermDate, birthDate);
  }

  // 3일 = 1년 환산 (반올림), 범위 1~10세
  const startAge = Math.round(daysDiff / 3);
  return Math.max(1, Math.min(10, startAge));
}

/** 두 날짜 사이의 일수 */
function daysBetween(d1: Date, d2: Date): number {
  const msPerDay = 86400000;
  return Math.round((d2.getTime() - d1.getTime()) / msPerDay);
}

/**
 * 대운 간지 계산
 *
 * 월주에서 한 칸씩 이동 (순행: 앞으로, 역행: 뒤로)
 * 첫 대운(index=0)은 월주의 바로 다음/이전 간지
 */
function calculateDaewunPillar(
  monthStemIndex: number,
  monthBranchIndex: number,
  index: number,
  isForward: boolean,
): Pillar {
  const dir = isForward ? 1 : -1;
  const step = index + 1; // 월주에서 한 칸 이동부터 시작

  const newStemIndex = ((monthStemIndex + dir * step) % 10 + 10) % 10;
  const newBranchIndex = ((monthBranchIndex + dir * step) % 12 + 12) % 12;

  return {
    heavenlyStem: HEAVENLY_STEMS[newStemIndex],
    earthlyBranch: EARTHLY_BRANCHES[newBranchIndex],
  };
}

/** YYYY-MM-DD 형식 날짜 문자열 생성 */
function buildDateString(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// ===== 세운 계산 =====

function calculateSewun(birth: BirthDateTime, targetYear: number): Sewun[] {
  const sewun: Sewun[] = [];

  // 전후 5년 계산 (총 11년)
  for (let year = targetYear - 5; year <= targetYear + 5; year++) {
    // 입춘 이후 날짜(7월)로 호출하여 해당 연도의 연주 보장
    const pillar = getYearPillar(year, 7, 1);
    const age = year - birth.year;

    sewun.push({ year, pillar, age });
  }

  return sewun;
}

// ===== 유틸리티 =====

function findCurrentDaewun(daewun: Daewun[], currentYear: number): Daewun | null {
  return (
    daewun.find(
      (d) => currentYear >= d.year && currentYear < d.year + d.duration,
    ) || null
  );
}

// ===== 관계 분석 =====

function analyzeDaewunRelationships(daewun: Daewun, pillars: SajuPillars) {
  const dayMaster = pillars.day.heavenlyStem;
  const relationships: string[] = [];
  const pillarRelationships: GanjiRelationship[] = [];

  // 대운 천간과 일간의 관계
  const dwStem = daewun.pillar.heavenlyStem;
  const stemKey = `${dayMaster.hanja}${dwStem.hanja}`;
  if (HEAVENLY_STEM_COMBINATIONS[stemKey]) {
    relationships.push(
      `대운 천간 ${dwStem.hanja}은 일간 ${dayMaster.hanja}과 합(${HEAVENLY_STEM_COMBINATIONS[stemKey]}) 관계`,
    );
  }

  // 대운 천간과 명식 천간들 관계
  const yearStem = pillars.year.heavenlyStem;
  const monthStem = pillars.month.heavenlyStem;
  const dayStem = pillars.day.heavenlyStem;
  const hourStem = pillars.hour?.heavenlyStem;

  [yearStem, monthStem, dayStem, hourStem].forEach((stem) => {
    if (!stem) return;
    const key = `${dwStem.hanja}${stem.hanja}`;
    if (HEAVENLY_STEM_COMBINATIONS[key]) {
      pillarRelationships.push({
        type: '합',
        source: `대운 천간 ${dwStem.hanja}`,
        target: `명식 천간 ${stem.hanja}`,
        description: `대운 천간 ${dwStem.hanja}(${dwStem.element})과 명식 천간 ${stem.hanja}(${stem.element})은 ${HEAVENLY_STEM_COMBINATIONS[key]}으로 합합니다. 천간합(天干合)은 두 오행이 서로 융합하여 좋은 기운을 만드는 관계입니다. 사업에서 협력을 얻거나, 인간관계에서 조화를 이룰 수 있는 긍정적인 영향을 줍니다.`,
        severity: 'medium',
      });
    }
  });

  // 대운 지지와 명식 지지들 관계
  const dwBranch = daewun.pillar.earthlyBranch;
  const yearBranch = pillars.year.earthlyBranch;
  const monthBranch = pillars.month.earthlyBranch;
  const dayBranch = pillars.day.earthlyBranch;
  const hourBranch = pillars.hour?.earthlyBranch;

  [yearBranch, monthBranch, dayBranch, hourBranch].forEach((branch) => {
    if (!branch) return;

    const comboKey = `${dwBranch.hanja}${branch.hanja}`;

    // 충 관계 확인
    if (EARTHLY_BRANCH_CLASHES[comboKey]) {
      relationships.push(
        `대운 지지 ${dwBranch.hanja}은 명식 ${branch.hanja}과 충 관계`,
      );
      pillarRelationships.push({
        type: '충',
        source: `대운 지지 ${dwBranch.hanja}`,
        target: `명식 지지 ${branch.hanja}`,
        description: `${dwBranch.hanja}(${dwBranch.element})과 ${branch.hanja}(${branch.element})은 충 관계입니다. 서로 상극하여 충돌이 발생하므로, 이 기간 동안에는 갈등이나 우황을 삼가고 조심하는 것이 좋습니다. 건강, 관계, 사업 등에서 문제가 발생할 수 있으므로 신중을 기하는 시기입니다.`,
        severity: 'strong',
      });
    }

    // 합 관계 확인
    if (EARTHLY_BRANCH_COMBINATIONS[comboKey]) {
      const transformedElement = EARTHLY_BRANCH_COMBINATIONS[comboKey];

      let description = `${dwBranch.hanja}(${dwBranch.element})과 ${branch.hanja}(${branch.element})은 합합니다. `;

      const isTransformation = [
        '寅亥', '亥寅', '卯戌', '戌卯', '辰酉', '酉辰',
        '巳申', '申巳', '午未', '未午',
      ].includes(comboKey);

      if (isTransformation) {
        description += `합(合)하여 ${transformedElement}으로 변화(化)합니다. 지지합화(地支合化)는 사주에서 매우 중요한 현상으로, 두 지지가 합하여 새로운 오행을 만들어냅니다. `;
        description += `${transformedElement}의 에너지가 강하게 작용하므로, ${transformedElement}과 관련된 일이나 활동에 유리합니다. `;
      } else {
        description += `두 지지가 융합하여 서로 돕는 관계이므로, 인간관계나 사업에서 협력을 얻을 수 있는 길한 시기입니다. `;
      }
      description += `특히 ${transformedElement}과 관련된 일이나 활동에 유리합니다.`;

      pillarRelationships.push({
        type: '합',
        source: `대운 지지 ${dwBranch.hanja}`,
        target: `명식 지지 ${branch.hanja}`,
        description,
        severity: 'medium',
      });
    }

    // 형 관계 확인
    if (EARTHLY_BRANCH_PUNISHMENTS[comboKey]) {
      pillarRelationships.push({
        type: '형',
        source: `대운 지지 ${dwBranch.hanja}`,
        target: `명식 지지 ${branch.hanja}`,
        description: `${dwBranch.hanja}(${dwBranch.element})과 ${branch.hanja}(${branch.element})은 형 관계입니다. 형살(刑殺)이 발생하여 작은 불만이나 장애가 발생할 수 있습니다. 내면적으로는 스트레스를 받을 수 있으므로 마음의 안정을 위해 여가를 돌보거나 휴식을 취하는 것이 좋습니다.`,
        severity: 'weak',
      });
    }

    // 해 관계 확인
    if (EARTHLY_BRANCH_HARMS[comboKey]) {
      pillarRelationships.push({
        type: '해',
        source: `대운 지지 ${dwBranch.hanja}`,
        target: `명식 지지 ${branch.hanja}`,
        description: `${dwBranch.hanja}(${dwBranch.element})과 ${branch.hanja}(${branch.element})은 해 관계입니다. 서로 해치(害)하여 장애가 발생할 수 있으므로, 사업이나 투자에 조심하고 신중히 결단해야 합니다.`,
        severity: 'weak',
      });
    }

    // 파 관계 확인
    if (EARTHLY_BRANCH_BREAKS[comboKey]) {
      pillarRelationships.push({
        type: '파',
        source: `대운 지지 ${dwBranch.hanja}`,
        target: `명식 지지 ${branch.hanja}`,
        description: `${dwBranch.hanja}(${dwBranch.element})과 ${branch.hanja}(${branch.element})은 파 관계입니다. 파신(破神)이 작동하여 기존의 것을 깨뜨릴 수 있는 시기입니다. 인간관계가 끊어지거나 사업에서 실패할 위험이 있으므로, 새로운 일을 시작할 때에는 신중한 준비가 필요합니다.`,
        severity: 'medium',
      });
    }
  });

  daewun.relationships = {
    withDayMaster: relationships,
    withPillars: pillarRelationships,
  };

  daewun.interpretation = generateDetailedDaewunInterpretation(daewun, dayMaster);
}

// ===== 해석 생성 =====

function generateDetailedDaewunInterpretation(
  daewun: Daewun,
  dayMaster: { hanja: string; element: string; yinYang: string },
): string {
  const dwStem = daewun.pillar.heavenlyStem;
  const dwBranch = daewun.pillar.earthlyBranch;
  const direction = daewun.direction === 'forward' ? '순방향(→)' : '역방향(←)';

  let interpretation = `현재 대운은 ${dwStem.hanja}${dwBranch.hanja} (${dwStem.element}${dwBranch.element})이며, `;
  interpretation += `대운 방향은 ${direction}입니다.\n\n`;

  // 대운 천간 해석
  interpretation += `[대운 천간 ${dwStem.hanja}]\n`;
  interpretation += `${dwStem.element}의 에너지를 가지고 있습니다. `;
  interpretation += `${dwStem.yinYang}한 성질로 `;
  if (dwStem.element === dayMaster.element) {
    interpretation += `일간과 같은 오행이므로 자기 강화 효과가 있습니다.\n`;
  } else {
    interpretation += `일간과 다른 오행입니다.\n`;
  }

  // 대운 지지 해석
  interpretation += `\n[대운 지지 ${dwBranch.hanja}]\n`;
  interpretation += `${dwBranch.element}의 환경을 제공합니다. `;
  interpretation += `지지에는 ${dwBranch.hiddenStems.map((h) => h.hanja).join(', ')}이 포함되어 있습니다.\n`;

  // 관계 해석
  if (daewun.relationships && daewun.relationships.withDayMaster.length > 0) {
    interpretation += `\n[일간과의 관계]\n`;
    daewun.relationships.withDayMaster.forEach((rel) => {
      interpretation += `- ${rel}\n`;
    });
  }

  if (daewun.relationships && daewun.relationships.withPillars.length > 0) {
    interpretation += `\n[명식과의 관계]\n`;
    const relationshipsByType = daewun.relationships.withPillars.reduce(
      (acc, rel) => {
        if (!acc[rel.type]) acc[rel.type] = [];
        acc[rel.type].push(rel);
        return acc;
      },
      {} as Record<RelationshipType, GanjiRelationship[]>,
    );

    Object.entries(relationshipsByType).forEach(([type, rels]) => {
      interpretation += `\n${type}:\n`;
      rels.forEach((rel) => {
        interpretation += `- ${rel.description}\n`;
      });
    });
  }

  // 기간 해석
  if (daewun.startDate && daewun.endDate) {
    interpretation += `\n[기간]\n`;
    interpretation += `${daewun.startDate} ~ ${daewun.endDate} `;
    interpretation += `(${daewun.age}세 ~ ${daewun.age + 10}세)\n`;
  }

  return interpretation;
}

function generateFortuneInterpretation(
  currentDaewun: Daewun | null,
  sewun: Sewun[],
  currentYear: number,
): string {
  if (!currentDaewun) {
    return '현재 대운 정보를 확인할 수 없습니다.';
  }

  const daewunElement = currentDaewun.pillar.heavenlyStem.element;
  const daewunBranch = currentDaewun.pillar.earthlyBranch.element;

  let interpretation = `현재 ${currentDaewun.age}세부터 ${currentDaewun.age + 10}세까지 `;
  interpretation += `${daewunElement}${daewunBranch} 대운을 보냅니다.\n\n`;

  interpretation += `대운의 성질: `;
  interpretation += `${daewunElement}의 에너지와 ${daewunBranch}의 환경이 조화를 이룹니다. `;
  interpretation += `이 시기는 ${daewunElement}과 관련된 활동에 유리합니다.\n\n`;

  const currentSewun = sewun.find((s) => s.year === currentYear);
  if (currentSewun) {
    interpretation += `${currentYear}년(${currentSewun.age}세) 세운: `;
    interpretation += `${currentSewun.pillar.heavenlyStem.hanja}${currentSewun.pillar.earthlyBranch.hanja}\n`;
  }

  if (currentDaewun.interpretation) {
    interpretation += `\n${currentDaewun.interpretation}`;
  }

  return interpretation;
}
