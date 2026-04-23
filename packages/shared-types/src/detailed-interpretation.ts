import type { FiveElement, Pillar, DaewunDirection } from './index.js';

// ===== 해석 스타일 =====

export type InterpretationStyle = 'korean' | 'chinese';

// ===== 격국 (格局) =====

/** 오행 경로 (압박/보호 라인) */
export interface ElementLine {
  path: string;          // 예: '수→목→토'
  description: string;   // 예: '재성이 관성을 생하고 관성이 일간을 극'
  meaning: string;       // 예: '돈이 권력을 키우고 본인을 압박'
  severity: 'strong' | 'medium' | 'weak';
}

export interface Gyeokguk {
  // 기본 격국
  name: string;           // 예: '정재격'
  hanja: string;          // 예: '正財格'
  tenGod: string;         // 근거 십신
  element: FiveElement;   // 격국의 주 오행

  // 복합 구조 분석
  structureType: string;  // 예: '재관혼잡형 + 인성보좌'
  structureDesc: string;  // 구조 설명

  // 압박/보호 라인
  pressureLines: ElementLine[];
  supportLines: ElementLine[];
  missingImpact: string;  // 결손 오행 영향

  // 동적 해석
  description: string;
  characteristics: string[];
  advice: string[];
}

// ===== 십신 (十神) =====

export type TenGod = '비견' | '겁재' | '식상' | '상관' | '편재' | '정재' | '편관' | '정관' | '편인' | '정인';

export interface TenGodInfo {
  name: TenGod;
  hanja: string;
  description: string;
  favorable: boolean; // 길신(吉神)인지 흉신(凶神)인지
}

export interface PillarTenGods {
  heavenlyStem: TenGodInfo;
  earthlyBranchHidden: TenGodInfo[]; // 장간(藏干)의 십신
}

// ===== 간지 관계 =====

export type RelationshipType = '합' | '충' | '형' | '해' | '파';

export interface GanjiRelationship {
  type: RelationshipType;
  source: string; // 관계의 대상 (예: "년주 천간")
  target: string; // 관계를 받는 대상 (예: "월주 천간")
  description: string;
  severity: 'weak' | 'medium' | 'strong';
}

export interface GanjiRelationships {
  stemStem: GanjiRelationship[]; // 천간-천간
  branchBranch: GanjiRelationship[]; // 지지-지지
  stemBranch: GanjiRelationship[]; // 천간-지지
}

// ===== 일간 강약 =====

export type DayMasterStrength = '매우강' | '강' | '중간' | '약' | '매우약';

export interface DayMasterStrengthAnalysis {
  strength: DayMasterStrength;
  score: number; // -10 ~ 10
  factors: {
    supporting: string[]; // 일간을 돕는 요인
    opposing: string[]; // 일간을 억누르는 요인
  };
  interpretation: string;
}

// ===== 용신 =====

export interface YongShen {
  element: FiveElement;
  reason: string;
  description: string;
}

export interface YongShenAnalysis {
  primary: YongShen | null;
  secondary: YongShen | null;
  interpretation: string;
}

// ===== 월령 해석 =====

export interface MonthFate {
  monthPillar: Pillar;
  season: string; // 춘하추동
  characteristics: string[];
  advice: string[];
}

// ===== 대운/세운 =====

export interface Daewun {
  year: number; // 대운 시작 연도
  age: number; // 대운 시작 나이
  pillar: Pillar;
  duration: number; // 지속 기간 (년)
  startDate?: string; // 대운 시작 날짜 (YYYY-MM-DD)
  endDate?: string; // 대운 종료 날짜 (YYYY-MM-DD)
  direction?: DaewunDirection; // 순방향/역방향
  interpretation?: string; // 대운 상세 해석
  relationships?: {
    withDayMaster: string[]; // 일간과의 관계
    withPillars: GanjiRelationship[]; // 명식과의 관계
  };
}

export interface Sewun {
  year: number; // 서기 연도
  pillar: Pillar;
  age: number; // 그 해 나이
}

export interface FortuneCycle {
  daewun: Daewun[];
  currentDaewun: Daewun | null;
  sewun: Sewun[];
  interpretation: string;
}

// ===== 통합 결과 =====

export interface DetailedInterpretation {
  tenGods: TenGodInfo[];
  relationships: GanjiRelationships;
  dayMasterStrength: DayMasterStrengthAnalysis;
  yongShen: YongShenAnalysis;
  monthFate: MonthFate;
  fortuneCycle: FortuneCycle;
  gyeokguk?: Gyeokguk;
}
