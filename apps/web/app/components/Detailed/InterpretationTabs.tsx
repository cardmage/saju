'use client';

import { useState } from 'react';
import type {
  DetailedInterpretation,
  FiveElementDistribution,
  InterpretationStyle,
} from '@saju-app/shared-types';
import { TenGodsTable } from './TenGodsTable';
import { RelationshipsChart } from './RelationshipsChart';
import { DayMasterStrength } from './DayMasterStrength';
import { YongShen } from './YongShen';
import { MonthFate } from './MonthFate';
import { FortuneCycle } from './FortuneCycle';
import { Gyeokguk } from './Gyeokguk';
import { FiveElementAnalysis } from './FiveElementAnalysis';

interface InterpretationTabsProps {
  detailed: DetailedInterpretation;
  fiveElements: FiveElementDistribution;
  dayMasterElement: string;
}

export function InterpretationTabs({ detailed, fiveElements, dayMasterElement }: InterpretationTabsProps) {
  const [style, setStyle] = useState<InterpretationStyle>('korean');

  return (
    <div className="space-y-6">
      {/* 스타일 선택 탭 */}
      <div className="flex justify-center">
        <div className="inline-flex bg-stone-100 rounded-lg p-1">
          <button
            onClick={() => setStyle('korean')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              style === 'korean'
                ? 'bg-white text-stone-800 shadow-sm'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            한국 명리학
          </button>
          <button
            onClick={() => setStyle('chinese')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              style === 'chinese'
                ? 'bg-white text-stone-800 shadow-sm'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            중국 팔자
          </button>
        </div>
      </div>

      {/* 스타일 설명 */}
      <div className="text-center text-xs text-stone-400">
        {style === 'korean'
          ? '십신(十神)과 용신(用神)을 중심으로 해석합니다'
          : '격국(格局)과 오행(五行) 생극제화를 중심으로 해석합니다'}
      </div>

      {/* 공통 섹션 — 간지 관계 */}
      <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
        <RelationshipsChart relationships={detailed.relationships} />
      </div>

      {/* 공통 섹션 — 일간 강약 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <DayMasterStrength strength={detailed.dayMasterStrength} />
      </div>

      {/* 스타일별 강조 섹션 */}
      {style === 'korean' ? (
        <>
          {/* 한국식: 십신 + 용신 */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
            <TenGodsTable tenGods={detailed.tenGods} />
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <YongShen yongShen={detailed.yongShen} />
          </div>
        </>
      ) : (
        <>
          {/* 중국식: 오행 생극 + 격국 + 월령 */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
            <FiveElementAnalysis
              distribution={fiveElements}
              dayMasterElement={dayMasterElement as any}
            />
          </div>
          {detailed.gyeokguk && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <Gyeokguk gyeokguk={detailed.gyeokguk} />
            </div>
          )}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <MonthFate monthFate={detailed.monthFate} />
          </div>
        </>
      )}

      {/* 공통 — 대운/세운 */}
      <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
        <FortuneCycle fortuneCycle={detailed.fortuneCycle} />
      </div>
    </div>
  );
}
