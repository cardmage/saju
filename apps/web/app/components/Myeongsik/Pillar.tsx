import type { Pillar, FiveElement } from '@saju-app/shared-types';

const ELEMENT_COLOR: Record<FiveElement, string> = {
  '목': 'text-element-wood',
  '화': 'text-element-fire',
  '토': 'text-element-earth',
  '금': 'text-element-metal',
  '수': 'text-element-water',
};

interface PillarProps {
  pillar: Pillar;
  label: string;
  isDayMaster?: boolean;
}

export function Pillar({ pillar, label, isDayMaster = false }: PillarProps) {
  const stemColor = ELEMENT_COLOR[pillar.heavenlyStem.element];
  const branchColor = ELEMENT_COLOR[pillar.earthlyBranch.element];

  return (
    <div className={`flex flex-col items-center min-w-[80px] ${isDayMaster ? 'bg-stone-100' : ''}`}>
      <span className="text-xs text-stone-500 mb-1">{label}</span>
      <div className="w-full">
        {/* 천간 */}
        <div className={`text-3xl font-serif ${stemColor} ${isDayMaster ? 'font-bold' : ''}`}>
          {isDayMaster && <span className="text-stone-400 mr-1">★</span>}
          {pillar.heavenlyStem.hanja}
        </div>
        <div className="text-sm text-stone-500 text-center mb-1">
          ({pillar.heavenlyStem.hangul})
        </div>
        {/* 구분선 */}
        <div className="border-t border-stone-300 my-1" />
        {/* 지지 */}
        <div className={`text-3xl font-serif ${branchColor}`}>
          {pillar.earthlyBranch.hanja}
        </div>
        <div className="text-sm text-stone-500 text-center">
          ({pillar.earthlyBranch.hangul})
        </div>
      </div>
    </div>
  );
}
