import type { FiveElement } from '@saju-app/shared-types';

export const FIVE_ELEMENTS: FiveElement[] = ['목', '화', '토', '금', '수'];

/** 오행 → 한자 */
export const ELEMENT_HANJA: Record<FiveElement, string> = {
  '목': '木',
  '화': '火',
  '토': '土',
  '금': '金',
  '수': '水',
};

/** 오행 색상 */
export const ELEMENT_COLORS: Record<FiveElement, string> = {
  '목': '#22C55E',
  '화': '#EF4444',
  '토': '#A16207',
  '금': '#94A3B8',
  '수': '#3B82F6',
};

/** 오행 → 짝수 인덱스(양) 천간 */
export const ELEMENT_TO_STEM: Record<FiveElement, number[]> = {
  '목': [0, 1],   // 甲, 乙
  '화': [2, 3],   // 丙, 丁
  '토': [4, 5],   // 戊, 己
  '금': [6, 7],   // 庚, 辛
  '수': [8, 9],   // 壬, 癸
};
