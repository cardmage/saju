# Phase 1: 계산 엔진 구현 — 실행 계획

## 개요

Phase 1은 사주 계산 엔진(`packages/saju-engine`)을 구현합니다.
모든 로직은 순수 TypeScript 함수로 작성하며, 100% 테스트 커버리지를 목표로 합니다.

## 사전 조건

- [x] 하네스 문서화 완료
- [ ] 모노레포 초기 설정

## 작업 항목

### 1.1 모노레포 초기 설정
- [ ] `pnpm-workspace.yaml` 작성
- [ ] `turbo.json` 설정
- [ ] `packages/saju-engine/package.json` 설정
- [ ] `packages/shared-types/package.json` 설정
- [ ] `apps/web/` Next.js 초기화
- [ ] TypeScript 설정 (`tsconfig.json`)
- [ ] Vitest 설정

### 1.2 상수 및 타입 정의
- [ ] 천간(天干) 10개 상수 정의
- [ ] 지지(地支) 12개 상수 정의
- [ ] 오행(五行) 타입 정의
- [ ] 60갑자 테이블 생성
- [ ] 월간 산출 테이블
- [ ] 시간 산출 테이블
- [ ] 절기 데이터 (1900~2100년)

### 1.3 핵심 계산 함수
- [ ] `gregorianToJDN()` — 그레고리력 → 율리우스일 번호
- [ ] `getDayPillar()` — 일주 계산 (JDN 기반)
- [ ] `getYearPillar()` — 연주 계산 (입춘 경계 처리)
- [ ] `getMonthPillar()` — 월주 계산 (절기 기준)
- [ ] `getHourPillar()` — 시주 계산 (일간 기준)
- [ ] `calculateSaju()` — 메인 통합 함수

### 1.4 분석 함수
- [ ] `analyzeFiveElements()` — 오행 분포 분석
- [ ] `interpretBasic()` — 기본 해석 생성

### 1.5 테스트
- [ ] JDN 변환 테스트 (기준일 검증)
- [ ] 일주 계산 테스트 (10+ 검증 케이스)
- [ ] 연주 계산 테스트 (입춘 경계 5+ 케이스)
- [ ] 월주 계산 테스트 (절기 경계 12+ 케이스)
- [ ] 시주 계산 테스트 (자시 경계 5+ 케이스)
- [ ] 오행 분석 테스트
- [ ] 통합 테스트 (유명인 사주 검증)

## 완료 기준

- [ ] 모든 테스트 통과
- [ ] 100% 라인 커버리지
- [ ] ESLint / TypeScript 에러 0
- [ ] 기존 검증된 사주 10개 이상 일치 확인
