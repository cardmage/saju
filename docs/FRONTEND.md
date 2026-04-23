# Frontend — 프론트엔드 아키텍처

## 기본 구조

Next.js App Router 기반으로 Server Components를 우선 사용합니다.

## 페이지 구성

### `/` — 메인 페이지 (입력)
- Server Component 기본
- 생년월일시 입력 폼 (Client Component)
- 년도: select (1900~현재)
- 월: select (1~12)
- 일: select (1~31, 월별 자동 조정)
- 시간: select (12시진 또는 24시간 → 12시진 변환)
- "사주 보기" 버튼

### `/result` — 결과 페이지
- 명식표 렌더링 (Server Component)
- 오행 분포 차트 (Client Component — Canvas/SVG)
- 기본 해석 텍스트
- 공유하기 기능 (URL 파라미터)

## 컴포넌트 구조

```
components/
├── Myeongsik/
│   ├── MyeongsikTable.tsx      # 명식표 전체
│   ├── Pillar.tsx              # 개별 기둥 (천간+지지)
│   ├── HeavenlyStem.tsx        # 천간 표시
│   ├── EarthlyBranch.tsx       # 지지 표시
│   └── ElementBadge.tsx        # 오행 뱃지
├── Input/
│   ├── BirthDateForm.tsx       # 입력 폼
│   ├── YearSelect.tsx          # 년도 선택
│   ├── MonthSelect.tsx         # 월 선택
│   ├── DaySelect.tsx           # 일 선택
│   └── HourSelect.tsx          # 시간 선택 (12시진)
└── Visualize/
    ├── FiveElementChart.tsx    # 오행 분포 차트
    └── FiveElementBar.tsx      # 오행 막대 그래프
```

## 명식표 레이아웃 (전통 스타일)

```
┌────────┬────────┬────────┬────────┐
│  년 주  │  월 주  │  일 주  │  시 주  │
│ (年柱)  │ (月柱)  │ (日柱)  │ (時柱)  │
├────────┼────────┼────────┼────────┤
│   甲   │   丙   │   ★壬  │   庚   │ ← 천간 (天干)
│  (갑)  │  (병)  │  (임)  │  (경)  │
├────────┼────────┼────────┼────────┤
│   子   │   寅   │   午   │   子   │ ← 지지 (地支)
│  (자)  │  (인)  │  (오)  │  (자)  │
└────────┴────────┴────────┴────────┘
         ↑ 일간 강조 표시
```

## 반응형 전략

- Desktop: 명식표 4열 가로 배치
- Tablet: 명식표 4열 유지, 축소
- Mobile: 명식표 2x2 그리드 또는 세로 스크롤

## 성능 고려

- 계산은 Server Action에서 수행 — Client 번들에 계산 로직 미포함
- 결과 페이지는 URL 파라미터로 캐시 가능
- 정적 한자 폰트 서브셋 로드
- 이미지 최소화 (SVG 아이콘만 사용)
