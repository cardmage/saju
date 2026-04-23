// ===== 오행 (五行, Five Elements) =====

export type FiveElement = '목' | '화' | '토' | '금' | '수';

export type YinYang = '양' | '음';

// ===== 대운 방향 =====

export type DaewunDirection = 'forward' | 'backward';

// ===== 천간 (天干, Heavenly Stems) =====

export interface HeavenlyStem {
  index: number;       // 0~9
  hanja: string;       // 甲乙丙丁戊己庚辛壬癸
  hangul: string;      // 갑을병정무기경신임계
  element: FiveElement;
  yinYang: YinYang;
}

// ===== 지지 (地支, Earthly Branches) =====

export interface EarthlyBranch {
  index: number;       // 0~11
  hanja: string;       // 子丑寅卯辰巳午未申酉戌亥
  hangul: string;      // 자축인묘진사오미신유술해
  element: FiveElement;
  yinYang: YinYang;
  hiddenStems: HeavenlyStem[];
}

// ===== 기둥 (柱, Pillar) =====

export interface Pillar {
  heavenlyStem: HeavenlyStem;
  earthlyBranch: EarthlyBranch;
}

// ===== 사주 결과 =====

export interface SajuPillars {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}

export interface FiveElementDistribution {
  목: number;
  화: number;
  토: number;
  금: number;
  수: number;
}

export interface DayMasterInfo {
  character: string;
  hangul: string;
  element: FiveElement;
  yinYang: YinYang;
  description: string;
}

export interface ElementBalance {
  strong: FiveElement[];
  weak: FiveElement[];
  missing: FiveElement[];
}

export interface BasicInterpretation {
  dayMaster: DayMasterInfo;
  elementBalance: ElementBalance;
}

import type {
  TenGod,
  TenGodInfo,
  RelationshipType,
  GanjiRelationship,
  GanjiRelationships,
  DayMasterStrength,
  DayMasterStrengthAnalysis,
  YongShen,
  YongShenAnalysis,
  MonthFate,
  Daewun,
  Sewun,
  FortuneCycle,
  DetailedInterpretation,
  Gyeokguk,
  ElementLine,
  InterpretationStyle,
} from './detailed-interpretation.js';

export interface SajuResult {
  pillars: SajuPillars;
  fiveElements: FiveElementDistribution;
  interpretation: BasicInterpretation;
  detailedInterpretation?: DetailedInterpretation;
}

// ===== 입력 =====

export type Gender = 'male' | 'female';

export interface BirthDateTime {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  gender?: Gender;
}

// ===== 상세 해석 타입 재내보내기 =====
export type {
  TenGod,
  TenGodInfo,
  RelationshipType,
  GanjiRelationship,
  GanjiRelationships,
  DayMasterStrength,
  DayMasterStrengthAnalysis,
  YongShen,
  YongShenAnalysis,
  MonthFate,
  Daewun,
  Sewun,
  FortuneCycle,
  DetailedInterpretation,
  Gyeokguk,
  ElementLine,
  InterpretationStyle,
} from './detailed-interpretation.js';
