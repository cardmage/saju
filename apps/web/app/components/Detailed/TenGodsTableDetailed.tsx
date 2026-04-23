import type { TenGodInfo } from '@saju-app/shared-types';
import { TEN_GOD_DETAILED } from '@saju-app/engine';

interface TenGodsTableDetailedProps {
  tenGods: TenGodInfo[];
}

export function TenGodsTableDetailed({ tenGods }: TenGodsTableDetailedProps) {
  const pillarNames = ['년주', '월주', '일주', '시주'];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        십신 (十神) 상세 분석
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-300">
              <th className="py-2 text-left">기둥</th>
              <th className="py-2 text-left">십신</th>
              <th className="py-2 text-left">길흉</th>
            </tr>
          </thead>
          <tbody>
            {tenGods.map((tenGod, idx) => (
              <tr key={idx} className="border-b border-stone-200">
                <td className="py-2 font-medium">{pillarNames[idx]}</td>
                <td className="py-2">
                  <div className="space-y-2">
                    <div>
                      <span className="font-serif text-lg">{tenGod.hanja}</span>
                      <span className="ml-2">({tenGod.name})</span>
                    </div>
                    <div className="text-stone-600 text-xs">{TEN_GOD_DETAILED[tenGod.name]?.meaning || ''}</div>
                  </div>
                </td>
                <td className="py-2">
                  <div className={`inline-block px-2 py-1 rounded text-xs ${
                    tenGod.favorable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {TEN_GOD_DETAILED[tenGod.name]?.fortune || ''}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 각 십신 상세 설명 */}
      <div className="space-y-4 mt-6">
        {tenGods.map((tenGod, idx) => {
          const detailed = TEN_GOD_DETAILED[tenGod.name];
          if (!detailed) return null;

          return (
            <div key={idx} className="bg-stone-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl font-serif">{detailed.name.charAt(0)}</span>
                <div>
                  <h4 className="font-bold text-stone-800">{detailed.name}</h4>
                  <div className="text-xs text-stone-500">{detailed.meaning}</div>
                </div>
                <span className={`ml-auto px-2 py-1 rounded text-xs ${
                  tenGod.favorable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {detailed.fortune}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h5 className="font-bold text-stone-700 mb-1">설명</h5>
                  <p className="text-sm text-stone-600 leading-relaxed">{detailed.explanation}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-green-700 mb-1">긍정적 영향</h5>
                    <ul className="space-y-1">
                      {detailed.favorable.map((item, i) => (
                        <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                          <span className="text-green-500">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-red-700 mb-1">주의할 점</h5>
                    <ul className="space-y-1">
                      {detailed.unfavorable.map((item, i) => (
                        <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                          <span className="text-red-500">⚠</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <h5 className="font-bold text-blue-700 mb-1">📋 생활 조언</h5>
                  <p className="text-sm text-stone-700">{detailed.lifeAdvice}</p>
                </div>

                <div className="bg-white rounded p-3">
                  <h5 className="font-bold text-purple-700 mb-1">💼 직업 조언</h5>
                  <p className="text-sm text-stone-700">{detailed.careerAdvice}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
