import type { EarthlyBranch, FiveElement, YinYang } from '@saju-app/shared-types';
import { getStem } from './stems.js';

export const EARTHLY_BRANCHES: EarthlyBranch[] = [
  { index: 0,  hanja: '子', hangul: '자', element: '수', yinYang: '양', hiddenStems: [getStem(9)] },
  { index: 1,  hanja: '丑', hangul: '축', element: '토', yinYang: '음', hiddenStems: [getStem(5), getStem(9), getStem(7)] },
  { index: 2,  hanja: '寅', hangul: '인', element: '목', yinYang: '양', hiddenStems: [getStem(0), getStem(2), getStem(4)] },
  { index: 3,  hanja: '卯', hangul: '묘', element: '목', yinYang: '음', hiddenStems: [getStem(1)] },
  { index: 4,  hanja: '辰', hangul: '진', element: '토', yinYang: '양', hiddenStems: [getStem(4), getStem(1), getStem(9)] },
  { index: 5,  hanja: '巳', hangul: '사', element: '화', yinYang: '양', hiddenStems: [getStem(2), getStem(6), getStem(4)] },
  { index: 6,  hanja: '午', hangul: '오', element: '화', yinYang: '음', hiddenStems: [getStem(3), getStem(5)] },
  { index: 7,  hanja: '未', hangul: '미', element: '토', yinYang: '음', hiddenStems: [getStem(5), getStem(3), getStem(1)] },
  { index: 8,  hanja: '申', hangul: '신', element: '금', yinYang: '양', hiddenStems: [getStem(6), getStem(8), getStem(4)] },
  { index: 9,  hanja: '酉', hangul: '유', element: '금', yinYang: '음', hiddenStems: [getStem(7)] },
  { index: 10, hanja: '戌', hangul: '술', element: '토', yinYang: '양', hiddenStems: [getStem(4), getStem(7), getStem(3)] },
  { index: 11, hanja: '亥', hangul: '해', element: '수', yinYang: '음', hiddenStems: [getStem(8), getStem(0)] },
];

export function getBranch(index: number): EarthlyBranch {
  return EARTHLY_BRANCHES[((index % 12) + 12) % 12];
}

export function getBranchElement(index: number): FiveElement {
  return getBranch(index).element;
}

/** 시간(0~23) → 시지 인덱스 (子=0) */
export function hourToBranchIndex(hour: number): number {
  return Math.floor(((hour + 1) % 24) / 2);
}
