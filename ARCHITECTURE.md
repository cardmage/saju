# Architecture — 사주 앱 시스템 아키텍처

## 기술 스택

| 영역 | 기술 | 버전 |
|---|---|---|
| 프레임워크 | Next.js (App Router) | 15.x |
| 언어 | TypeScript (strict) | 5.x |
| 스타일링 | Tailwind CSS | 4.x |
| 패키지 매니저 | pnpm (workspace) | 9.x |
| 테스트 | Vitest | 최신 |
| 빌드 | Turborepo | 최신 |
| 배포 | Vercel | - |

## 모노레포 구조

```
saju-app/
├── packages/
│   ├── saju-engine/          # 순수 계산 엔진 (프레임워크 무관)
│   │   ├── src/
│   │   │   ├── constants/    # 천간, 지지, 오행 상수
│   │   │   ├── calc/         # 핵심 계산 함수
│   │   │   ├── analyze/      # 오행 분석, 기본 해석
│   │   │   └── index.ts      # 공개 API
│   │   ├── tests/            # 단위 테스트
│   │   └── package.json
│   └── shared-types/         # 공유 TypeScript 타입
│       ├── src/
│       │   ├── saju.ts       # 사주 관련 타입
│       │   ├── input.ts      # 입력 타입
│       │   └── output.ts     # 출력 타입
│       └── package.json
├── apps/
│   └── web/                  # Next.js 웹 앱
│       ├── app/
│       │   ├── page.tsx      # 메인 페이지 (입력 폼)
│       │   ├── result/       # 결과 페이지
│       │   └── layout.tsx
│       ├── components/
│       │   ├── Myeongsik/    # 명식표 컴포넌트
│       │   ├── Input/        # 입력 관련 컴포넌트
│       │   └── Visualize/    # 오행 시각화
│       └── package.json
├── docs/                     # 하네스 엔지니어링 문서
├── turbo.json                # Turborepo 설정
├── pnpm-workspace.yaml
└── package.json
```

## 데이터 흐름

```
[사용자 입력]
    │
    ▼
생년월일시 (Solar Date + Time)
    │
    ▼
┌─────────────────────────────────┐
│      saju-engine (순수 함수)      │
│                                  │
│  Date → 년주 → 월주 → 일주 → 시주 │
│         ↓                        │
│    사주팔자 (4천간 + 4지지)        │
│         ↓                        │
│    오행 분포 분석                  │
│         ↓                        │
│    기본 해석 텍스트                │
└─────────────────────────────────┘
    │
    ▼
[명식표 UI 렌더링]
    │
    ├── 네 기둥 (년·월·일·시) 세로 배열
    ├── 천간 (상단), 지지 (하단)
    ├── 한자 + 한글 병기
    └── 오행 색상 코딩
```

## 핵심 계산 로직 개요

### 년주 (年柱)
- 기준: 입춘(立春) — 매년 2월 4일 경
- 입춘 이전出生 → 전년 간지
- 60갑자 사이클: (year - 4) % 60

### 월주 (月柱)
- 기준: 12 절기(節氣) 시작일
- 월지: 인월(寅月)부터 시작 (입춘 = 정월)
- 월간: 일간 오행 + 월지 기준 공식

### 일주 (日柱)
- 기준: 율리우스일 번호(Julian Day Number) 기반
- (JDN + 49) % 60 → 60갑자 인덱스

### 시주 (時柱)
- 기준: 12시진 (2시간 단위)
- 자시(子時): 23:00 ~ 01:00
- 시간: 일간 기준 공식

## 상태 관리

MVP에서는 서버 사이드 계산을 기본으로 합니다:

```
Client (입력) → Server Action (계산) → Client (렌더링)
```

- 복잡한 상태 관리 라이브러리 불필요
- URL 상태로 결과 공유 가능 (옵션)
- Client State: 입력 폼 상태만 관리

## 배포 아키텍처

```
Vercel
├── Edge Functions (필요시)
├── Serverless Functions (계산 API)
└── Static Assets (프론트엔드)
```

계산 엔진이 순수 함수이므로 Edge Runtime에서도 실행 가능합니다.
