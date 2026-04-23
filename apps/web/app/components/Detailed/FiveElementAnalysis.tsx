import type { FiveElement, FiveElementDistribution } from '@saju-app/shared-types';

interface FiveElementAnalysisProps {
  distribution: FiveElementDistribution;
  dayMasterElement: FiveElement;
}

// 오행 생(相生) 관계: A → B
const GENERATING: { from: FiveElement; to: FiveElement; label: string }[] = [
  { from: '수', to: '목', label: '수생목' },
  { from: '목', to: '화', label: '목생화' },
  { from: '화', to: '토', label: '화생토' },
  { from: '토', to: '금', label: '토생금' },
  { from: '금', to: '수', label: '금생수' },
];

// 오행 극(相剋) 관계: A → B
const CONTROLLING: { from: FiveElement; to: FiveElement; label: string }[] = [
  { from: '목', to: '토', label: '목극토' },
  { from: '화', to: '금', label: '화극금' },
  { from: '토', to: '수', label: '토극수' },
  { from: '금', to: '목', label: '금극목' },
  { from: '수', to: '화', label: '수극화' },
];

const ELEMENT_ICON: Record<FiveElement, string> = {
  '목': '🌳', '화': '🔥', '토': '🏔️', '금': '⚔️', '수': '🌊',
};

function strength(count: number): { label: string; color: string } {
  if (count === 0) return { label: '결', color: 'text-red-500' };
  if (count <= 1) return { label: '약', color: 'text-orange-500' };
  if (count <= 2) return { label: '중', color: 'text-stone-600' };
  if (count <= 3) return { label: '강', color: 'text-blue-600' };
  return { label: '왕', color: 'text-purple-600' };
}

export function FiveElementAnalysis({ distribution, dayMasterElement }: FiveElementAnalysisProps) {
  const elements: FiveElement[] = ['목', '화', '토', '금', '수'];
  const missing = elements.filter(e => distribution[e] === 0);

  // 생극 활성도 판단
  function isActive(from: FiveElement, to: FiveElement): 'strong' | 'weak' | 'broken' {
    if (distribution[from] === 0 || distribution[to] === 0) return 'broken';
    if (distribution[from] >= 2) return 'strong';
    return 'weak';
  }

  // 일간 중심 관계 분석
  const dayMasterStrength = strength(distribution[dayMasterElement]);

  // 일간을 생하는 오행
  const producingElement = elements.find(e => {
    const map: Record<FiveElement, FiveElement> = {
      '목': '수', '화': '목', '토': '화', '금': '토', '수': '금',
    };
    return map[dayMasterElement] === e;
  })!;

  // 일간을 극하는 오행
  const controllingElement = elements.find(e => {
    const map: Record<FiveElement, FiveElement> = {
      '목': '금', '화': '수', '토': '목', '금': '화', '수': '토',
    };
    return map[dayMasterElement] === e;
  })!;

  // 일간이 생하는 오행
  const producedElement = elements.find(e => {
    const map: Record<FiveElement, FiveElement> = {
      '목': '화', '화': '토', '토': '금', '금': '수', '수': '목',
    };
    return map[dayMasterElement] === e;
  })!;

  // 일간이 극하는 오행
  const controlledElement = elements.find(e => {
    const map: Record<FiveElement, FiveElement> = {
      '목': '토', '화': '금', '토': '수', '금': '목', '수': '화',
    };
    return map[dayMasterElement] === e;
  })!;

  return (
    <div className="space-y-5">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        오행 생극제화 (五行生剋制化)
      </h3>

      {/* 오행 세력 현황 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">오행 세력</h4>
        <div className="grid grid-cols-5 gap-2">
          {elements.map(e => {
            const s = strength(distribution[e]);
            const isDayMaster = e === dayMasterElement;
            return (
              <div
                key={e}
                className={`text-center p-2 rounded-lg ${
                  isDayMaster ? 'bg-amber-50 border border-amber-300' :
                  distribution[e] === 0 ? 'bg-red-50' : 'bg-stone-50'
                }`}
              >
                <div className="text-lg">{ELEMENT_ICON[e]}</div>
                <div className="font-serif font-bold text-stone-800">{e}</div>
                <div className={`text-sm font-medium ${s.color}`}>
                  {distribution[e]}개 ({s.label})
                </div>
                {isDayMaster && <div className="text-xs text-amber-600">일간</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* 일간 중심 관계도 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">일간({dayMasterElement}) 중심 관계</h4>
        <div className="space-y-2">
          <Row icon="➡️" label="생(生) me" element={producingElement} count={distribution[producingElement]} desc="나를 도와줌" />
          <Row icon="⬅️" label="생(生) me→" element={producedElement} count={distribution[producedElement]} desc="내 기운이 감" />
          <Row icon="⛔" label="극(剋) me" element={controllingElement} count={distribution[controllingElement]} desc="나를 억누름" />
          <Row icon="💪" label="극(剋) me→" element={controlledElement} count={distribution[controlledElement]} desc="내가 통제함" />
        </div>
      </div>

      {/* 생(相生) 흐름 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">생(相生) 흐름</h4>
        <div className="space-y-1">
          {GENERATING.map(({ from, to, label }) => {
            const status = isActive(from, to);
            return (
              <div key={label} className="flex items-center gap-2 text-sm">
                <span className={`w-16 ${status === 'broken' ? 'text-red-400' : status === 'strong' ? 'text-green-600' : 'text-stone-500'}`}>
                  {label}
                </span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${
                  status === 'broken' ? 'bg-red-100 text-red-600' :
                  status === 'strong' ? 'bg-green-100 text-green-700' :
                  'bg-stone-100 text-stone-500'
                }`}>
                  {status === 'broken' ? '단절' : status === 'strong' ? '활발' : '미약'}
                </span>
                {status === 'broken' && (
                  <span className="text-xs text-red-400">
                    ({distribution[from] === 0 ? `${from} 부족` : `${to} 부족`})
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 극(相剋) 흐름 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">극(相剋) 흐름</h4>
        <div className="space-y-1">
          {CONTROLLING.map(({ from, to, label }) => {
            const status = isActive(from, to);
            return (
              <div key={label} className="flex items-center gap-2 text-sm">
                <span className={`w-16 ${status === 'broken' ? 'text-red-400' : status === 'strong' ? 'text-orange-600' : 'text-stone-500'}`}>
                  {label}
                </span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${
                  status === 'broken' ? 'bg-red-100 text-red-600' :
                  status === 'strong' ? 'bg-orange-100 text-orange-700' :
                  'bg-stone-100 text-stone-500'
                }`}>
                  {status === 'broken' ? '무력' : status === 'strong' ? '강함' : '약함'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 결손 분석 */}
      {missing.length > 0 && (
        <div className="p-3 bg-red-50 rounded-lg">
          <h4 className="font-bold text-red-700 mb-1">결손 오행</h4>
          <p className="text-sm text-red-600">
            {missing.join(', ')} 오행이 명식에 없습니다.
            생극 사슬이 단절되어 해당 방면의 기운을 외부에서 보충해야 합니다.
          </p>
        </div>
      )}

      {/* 종합 판단 */}
      <div className="p-3 bg-stone-50 rounded-lg">
        <h4 className="font-bold text-stone-700 mb-1">종합 판단</h4>
        <p className="text-sm text-stone-600 leading-relaxed">
          일간({dayMasterElement})은 {dayMasterStrength.label}한 상태이며,
          나를 돕는 {producingElement}({distribution[producingElement]}개),
          나를 극하는 {controllingElement}({distribution[controllingElement]}개)의 세력을 비교할 때{' '}
          {distribution[producingElement] > distribution[controllingElement]
            ? '생조(生助)하는 기운이 강해 자립적인 성향입니다.'
            : distribution[controllingElement] > distribution[producingElement]
            ? '극(剋)하는 기운이 강해 외부의 도움이 필요한 시기입니다.'
            : '생과 극이 비슷하여 균형 잡힌 상태입니다.'}
        </p>
      </div>
    </div>
  );
}

function Row({ icon, label, element, count, desc }: {
  icon: string; label: string; element: FiveElement; count: number; desc: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span>{icon}</span>
      <span className="text-stone-500 w-20">{label}</span>
      <span className="font-serif font-bold">{ELEMENT_ICON[element]} {element}</span>
      <span className={`${count === 0 ? 'text-red-500' : 'text-stone-600'}`}>({count}개)</span>
      <span className="text-xs text-stone-400">— {desc}</span>
    </div>
  );
}
