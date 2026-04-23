import type { HeavenlyStem, FiveElement, YinYang } from '@saju-app/shared-types';

export const HEAVENLY_STEMS: HeavenlyStem[] = [
  { index: 0, hanja: '甲', hangul: '갑', element: '목', yinYang: '양' },
  { index: 1, hanja: '乙', hangul: '을', element: '목', yinYang: '음' },
  { index: 2, hanja: '丙', hangul: '병', element: '화', yinYang: '양' },
  { index: 3, hanja: '丁', hangul: '정', element: '화', yinYang: '음' },
  { index: 4, hanja: '戊', hangul: '무', element: '토', yinYang: '양' },
  { index: 5, hanja: '己', hangul: '기', element: '토', yinYang: '음' },
  { index: 6, hanja: '庚', hangul: '경', element: '금', yinYang: '양' },
  { index: 7, hanja: '辛', hangul: '신', element: '금', yinYang: '음' },
  { index: 8, hanja: '壬', hangul: '임', element: '수', yinYang: '양' },
  { index: 9, hanja: '癸', hangul: '계', element: '수', yinYang: '음' },
];

export function getStem(index: number): HeavenlyStem {
  return HEAVENLY_STEMS[((index % 10) + 10) % 10];
}

export function getStemElement(index: number): FiveElement {
  return getStem(index).element;
}

export function getStemYinYang(index: number): YinYang {
  return getStem(index).yinYang;
}
