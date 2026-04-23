# Julian Day Number — 일주 계산 참고

## 개요

일주(日柱) 계산은 율리우스일 번호(Julian Day Number, JDN)를 기반으로 합니다.
그레고리력 날짜를 절대 일수로 변환한 후 60갑자 사이클에 매핑합니다.

## JDN 계산 공식

```typescript
function gregorianToJDN(year: number, month: number, day: number): number {
  // 그레고리력 → 율리우스일 번호 변환
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;

  return day + Math.floor((153 * m + 2) / 5) + 365 * y
    + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}
```

## 일주 산출

```typescript
function getDayPillarIndex(jdn: number): number {
  // JDN에서 60갑자 인덱스 산출
  // 기준: JDN 0 (기원전 4713년 1월 1일) = 甲寅 (인덱스 50)
  // 실제로는 (JDN + offset) % 60 으로 계산
  // offset은 검증된 기준일을 통해 역산
  return (jdn + 49) % 60; // offset은 실제 검증 필요
}
```

### 검증 방법
1. 알려진 날짜의 일주를 구함
2. 해당 날짜의 JDN을 계산
3. offset을 역산: `offset = (knownIndex - jdn) % 60`

### 검증 기준일 예시
- 2024년 1월 1일 = 甲辰年 甲子月 甲子日 (실제 검증 필요)
- 여러 기준일로 교차 검증 필수

## 60갑자 인덱스 → 천간·지지

```typescript
function getGapja(index: number): { stem: number; branch: number } {
  return {
    stem: index % 10,   // 천간 인덱스 (0=甲, 1=乙, ..., 9=癸)
    branch: index % 12, // 지지 인덱스 (0=子, 1=丑, ..., 11=亥)
  };
}
```

## 주의사항

1. **그레고리력 전환**: 1582년 10월 15일 이전은 율리우스력이 사용되었으나, MVP 범위(1900~2100)에서는 영향 없음
2. **시간대**: JDN은 날짜 기준이므로 시간대 영향 없음 (자시 처리는 별도)
3. **자시 보정**: 23:00 이후는 다음날 JDN을 사용 (solar-boundary.md 참고)
