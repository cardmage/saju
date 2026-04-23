import type { MonthFate } from '@saju-app/shared-types';

interface MonthFateProps {
  monthFate: MonthFate;
}

export function MonthFate({ monthFate }: MonthFateProps) {
  const seasonColors: Record<string, string> = {
    '봄': 'bg-green-100 text-green-800',
    '여름': 'bg-red-100 text-red-800',
    '가을': 'bg-orange-100 text-orange-800',
    '겨울': 'bg-blue-100 text-blue-800'
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        월령 기반 해석
      </h3>

      {/* 월주 정보 */}
      <div className="text-center p-4 bg-stone-50 rounded-lg">
        <div className="text-sm text-stone-600 mb-1">월주</div>
        <div className="text-2xl font-serif text-stone-800">
          {monthFate.monthPillar.heavenlyStem.hanja}{monthFate.monthPillar.earthlyBranch.hanja}
        </div>
        <div className="text-sm text-stone-600 mt-1">
          {monthFate.monthPillar.heavenlyStem.hangul}{monthFate.monthPillar.earthlyBranch.hangul}
        </div>
      </div>

      {/* 계절 */}
      <div className="text-center">
        <span className={`inline-block px-4 py-2 rounded-full ${seasonColors[monthFate.season]}`}>
          {monthFate.season}의 기운
        </span>
      </div>

      {/* 특성 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">성격적 특성</h4>
        <ul className="space-y-2">
          {monthFate.characteristics.map((char, idx) => (
            <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
              <span className="text-blue-500 mt-0.5">•</span>
              {char}
            </li>
          ))}
        </ul>
      </div>

      {/* 조언 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-2">생활 조언</h4>
        <ul className="space-y-2">
          {monthFate.advice.map((advice, idx) => (
            <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              {advice}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
