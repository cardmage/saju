# Engine API — saju-engine 공개 API 설계

## 개요

`saju-engine`은 순수 TypeScript 함수로 구성된 사주 계산 라이브러리입니다.
프레임워크에 의존하지 않으며, 동일한 입력에 대해 항상 동일한 결과를 반환합니다.

## 입력 타입

```typescript
interface BirthDateTime {
  year: number;     // 양력 년도 (1900~2100)
  month: number;    // 월 (1~12)
  day: number;      // 일 (1~31)
  hour?: number;    // 시 (0~23, 선택사항)
  minute?: number;  // 분 (0~59, 선택사항)
}
```

- `hour`가 없으면 시주를 계산하지 않음
- `minute`은 자시(23시) 경계 판단에만 사용

## 출력 타입

```typescript
interface SajuResult {
  // 사주팔자 (四柱八字)
  pillars: {
    year: Pillar;    // 년주 (年柱)
    month: Pillar;   // 월주 (月柱)
    day: Pillar;     // 일주 (日柱)
    hour: Pillar | null; // 시주 (時柱) — hour 미입력시 null
  };

  // 오행 분포
  fiveElements: FiveElementDistribution;

  // 기본 해석
  interpretation: BasicInterpretation;
}

interface Pillar {
  heavenlyStem: HeavenlyStem;   // 천간 (天干)
  earthlyBranch: EarthlyBranch; // 지지 (地支)
}

interface HeavenlyStem {
  index: number;       // 0~9 (甲=0, 乙=1, ..., 癸=9)
  hanja: string;       // '甲' | '乙' | ... | '癸'
  hangul: string;      // '갑' | '을' | ... | '계'
  element: FiveElement; // 소속 오행
  yinYang: '양' | '음';  // 음양
}

interface EarthlyBranch {
  index: number;       // 0~11 (子=0, 丑=1, ..., 亥=11)
  hanja: string;       // '子' | '丑' | ... | '亥'
  hangul: string;      // '자' | '축' | ... | '해'
  element: FiveElement; // 소속 오행
  yinYang: '양' | '음';  // 음양
  hiddenStems: HeavenlyStem[]; // 장간 (藏干)
}

type FiveElement = '목' | '화' | '토' | '금' | '수';

interface FiveElementDistribution {
  목: number;  // 목(木) 개수
  화: number;  // 화(火) 개수
  토: number;  // 토(土) 개수
  금: number;  // 금(金) 개수
  수: number;  // 수(水) 개수
}

interface BasicInterpretation {
  dayMaster: {
    character: string;    // 일간 한자
    hangul: string;       // 일간 한글
    element: FiveElement; // 일간 오행
    description: string;  // 일간 기본 성향 설명
  };
  elementBalance: {
    strong: FiveElement[];  // 강한 오행
    weak: FiveElement[];    // 약한 오행
    missing: FiveElement[]; // 없는 오행
  };
}
```

## 공개 함수

```typescript
// 메인 함수
function calculateSaju(birth: BirthDateTime): SajuResult;

// 개별 계산 함수 (테스트/디버깅용)
function getYearPillar(year: number, month: number, day: number): Pillar;
function getMonthPillar(year: number, month: number, day: number): Pillar;
function getDayPillar(year: number, month: number, day: number): Pillar;
function getHourPillar(dayStem: HeavenlyStem, hour: number): Pillar;
function analyzeFiveElements(pillars: SajuResult['pillars']): FiveElementDistribution;
function interpretBasic(result: SajuResult): BasicInterpretation;
```

## 에러 처리

```typescript
// 입력 검증 에러
class SajuValidationError extends Error {
  field: keyof BirthDateTime;
  value: number;
  message: string;
}

// 범위 초과 에러
class SajuRangeError extends Error {
  message: string; // "지원 범위: 1900~2100년"
}
```

## 사용 예시

```typescript
import { calculateSaju } from '@saju-app/engine';

const result = calculateSaju({
  year: 1990,
  month: 3,
  day: 15,
  hour: 14,
});

console.log(result.pillars.year.heavenlyStem.hanja);  // '庚'
console.log(result.pillars.year.heavenlyStem.hangul);  // '경'
console.log(result.pillars.day.earthlyBranch.hanja);   // '寅'
console.log(result.fiveElements); // { 목: 2, 화: 1, 토: 1, 금: 2, 수: 0 }
```
