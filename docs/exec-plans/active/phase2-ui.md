# Phase 2: 웹 UI 구현 — 실행 계획

## 개요

Phase 2는 Next.js 웹 앱(`apps/web`)을 구현하여 Phase 1의 계산 엔진 결과를 사용자에게 보여줍니다.

## 사전 조건

- [ ] Phase 1 계산 엔진 완료
- [ ] `packages/saju-engine` 배포 가능 상태

## 작업 항목

### 2.1 Next.js 앱 설정
- [ ] App Router 구조 설정
- [ ] Tailwind CSS 설정
- [ ] Noto Serif KR, Noto Sans KR 폰트 로드
- [ ] 공통 레이아웃 (`layout.tsx`)

### 2.2 입력 폼
- [ ] `BirthDateForm` 컴포넌트
- [ ] 년도/월/일/시간 Select 컴포넌트
- [ ] 클라이언트 사이드 입력 검증
- [ ] 시간 "모름" 옵션
- [ ] Server Action 연결

### 2.3 명식표 컴포넌트
- [ ] `MyeongsikTable` — 전체 명식표
- [ ] `Pillar` — 개별 기둥
- [ ] `HeavenlyStem` — 천간 표시 (한자+한글+오행색)
- [ ] `EarthlyBranch` — 지지 표시
- [ ] 일간 강조 스타일
- [ ] 반응형 레이아웃 (Desktop 4열 / Mobile 2×2)

### 2.4 오행 시각화
- [ ] `FiveElementChart` — 오행 분포 차트
- [ ] `FiveElementBar` — 개별 오행 막대
- [ ] 색상 코딩 적용

### 2.5 결과 페이지
- [ ] 명식표 + 해석 표시
- [ ] URL 파라미터 기반 결과 공유
- [ ] "다시하기" 네비게이션

### 2.6 접근성
- [ ] 한자 aria-label 설정
- [ ] 키보드 탐색
- [ ] 색 대비 검증

## 완료 기준

- [ ] 생년월일시 입력 → 명식표 결과 표시 플로우 완성
- [ ] Mobile/Desktop 반응형 동작
- [ ] Lighthouse 접근성 90+
- [ ] LCP < 2초
