import type { DayMasterStrengthAnalysis } from '@saju-app/shared-types';

interface DayMasterStrengthProps {
  strength: DayMasterStrengthAnalysis;
}

export function DayMasterStrength({ strength }: DayMasterStrengthProps) {
  const getStrengthColor = (str: string) => {
    const colors: Record<string, string> = {
      '매우강': 'bg-red-100 text-red-800',
      '강': 'bg-orange-100 text-orange-800',
      '중간': 'bg-green-100 text-green-800',
      '약': 'bg-blue-100 text-blue-800',
      '매우약': 'bg-purple-100 text-purple-800'
    };
    return colors[str] || 'bg-gray-100 text-gray-800';
  };

  const getStrengthBarWidth = (score: number) => {
    // score는 -10 ~ 10, 0% ~ 100%로 변환
    return Math.min(Math.max((score + 10) * 5, 0), 100);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        일간 강약 분석
      </h3>

      {/* 강약 단계 표시 */}
      <div className="text-center">
        <div className="inline-block px-4 py-2 rounded-lg mb-2">
          <span className={`text-lg font-bold ${getStrengthColor(strength.strength)}`}>
            {strength.strength}
          </span>
          <div className="text-sm text-stone-600 mt-1">
            점수: {strength.score}
          </div>
        </div>

        {/* 시각적 막대 */}
        <div className="w-full h-4 bg-stone-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-red-500 transition-all duration-500"
            style={{ width: `${getStrengthBarWidth(strength.score)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-stone-500 mt-1">
          <span>매우약</span>
          <span>중간</span>
          <span>매우강</span>
        </div>
      </div>

      {/* 해석 */}
      <div className="p-4 bg-stone-50 rounded-lg">
        <p className="text-sm text-stone-700 leading-relaxed">
          {strength.interpretation}
        </p>
      </div>

      {/* 요인 분석 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-bold text-green-700 mb-2">지지 요인</h4>
          <ul className="space-y-1">
            {strength.factors.supporting.map((factor, idx) => (
              <li key={idx} className="text-sm text-stone-600 flex items-center gap-2">
                <span className="text-green-500">✓</span>
                {factor}
              </li>
            ))}
            {strength.factors.supporting.length === 0 && (
              <li className="text-sm text-stone-400">없음</li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-red-700 mb-2">억압 요인</h4>
          <ul className="space-y-1">
            {strength.factors.opposing.map((factor, idx) => (
              <li key={idx} className="text-sm text-stone-600 flex items-center gap-2">
                <span className="text-red-500">✗</span>
                {factor}
              </li>
            ))}
            {strength.factors.opposing.length === 0 && (
              <li className="text-sm text-stone-400">없음</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
