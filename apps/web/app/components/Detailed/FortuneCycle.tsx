import type { FortuneCycle, DaewunDirection } from '@saju-app/shared-types';

interface FortuneCycleProps {
  fortuneCycle: FortuneCycle;
}

function getRelationshipIcon(type: string): string {
  const icons: Record<string, string> = {
    '합': '🔗',
    '충': '⚔️',
    '형': '⚠️',
    '해': '💔',
    '파': '💥',
  };
  return icons[type] || '•';
}

function getRelationshipColor(type: string): string {
  const colors: Record<string, string> = {
    '합': 'text-blue-600 bg-blue-50',
    '충': 'text-red-600 bg-red-50',
    '형': 'text-orange-600 bg-orange-50',
    '해': 'text-yellow-600 bg-yellow-50',
    '파': 'text-purple-600 bg-purple-50',
  };
  return colors[type] || 'text-stone-600 bg-stone-50';
}

function calculateProgress(currentDaewun: any): number {
  if (!currentDaewun) return 0;
  if (!currentDaewun.startDate || !currentDaewun.endDate) return 0;

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDay = new Date().getDate();

  const [startYear, startMonth, startDay] = currentDaewun.startDate.split('-').map(Number);
  const [endYear, endMonth, endDay] = currentDaewun.endDate.split('-').map(Number);

  if (!startYear || !endYear || !startMonth || !endMonth || !startDay || !endDay) return 0;

  // 디버깅 로그
  console.log('calculateProgress:', { startYear, startMonth, startDay, endYear, endMonth, endDay, currentYear, currentMonth, currentDay });

  const totalDays = (new Date(endYear, endMonth - 1, endDay).getTime() - new Date(startYear, startMonth - 1, startDay).getTime()) / (1000 * 60 * 60 * 24);
  const elapsedDays = (new Date(currentYear, currentMonth - 1, currentDay).getTime() - new Date(startYear, startMonth - 1, startDay).getTime()) / (1000 * 60 * 60 * 24);

  console.log('calculateProgress days:', { totalDays, elapsedDays, progress: (elapsedDays / totalDays) * 100 });

  return Math.min(Math.max((elapsedDays / totalDays) * 100, 0), 100);
}

export function FortuneCycle({ fortuneCycle }: FortuneCycleProps) {
  // 디버깅
  console.log('FortuneCycle data:', fortuneCycle);
  console.log('currentDaewun:', fortuneCycle.currentDaewun);

  const currentProgress = fortuneCycle.currentDaewun ? calculateProgress(fortuneCycle.currentDaewun) : 0;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        대운/세운 분석
      </h3>

      {/* 현재 대운 */}
      {fortuneCycle.currentDaewun && (
        <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🎯</span>
            <h4 className="font-bold text-blue-800">현재 대운</h4>
            {fortuneCycle.currentDaewun.direction && (
              <span className="ml-auto text-sm text-blue-600">
                {fortuneCycle.currentDaewun.direction === 'forward' ? '→ 순방향' : '← 역방향'}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-stone-600">기간:</span>
              <span className="font-bold text-stone-800 text-sm">
                {fortuneCycle.currentDaewun.startDate && (
                  <>{fortuneCycle.currentDaewun.startDate} ~ </>
                )}
                {fortuneCycle.currentDaewun.endDate && (
                  <>{fortuneCycle.currentDaewun.endDate}</>
                )}
                ({fortuneCycle.currentDaewun.age}세 ~ {fortuneCycle.currentDaewun.age + 10}세)
              </span>
            </div>

            {/* 진행률 표시 */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-stone-600">진행률:</span>
              <div className="flex-1 h-2 bg-blue-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all"
                  style={{ width: `${currentProgress}%` }}
                />
              </div>
              <span className="text-sm font-bold text-blue-700">{Math.round(currentProgress)}%</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-stone-600">대운:</span>
              <span className="text-xl font-serif text-stone-800">
                {fortuneCycle.currentDaewun.pillar.heavenlyStem.hanja}
                {fortuneCycle.currentDaewun.pillar.earthlyBranch.hanja}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-stone-600">오행:</span>
              <span className="font-bold text-blue-700">
                {fortuneCycle.currentDaewun.pillar.heavenlyStem.element} / {fortuneCycle.currentDaewun.pillar.earthlyBranch.element}
              </span>
            </div>
          </div>

          {/* 대운 관계 표시 */}
          {fortuneCycle.currentDaewun.relationships && (
            <div className="mt-3 pt-3 border-t border-blue-200">
              {fortuneCycle.currentDaewun.relationships.withDayMaster.length > 0 && (
                <div className="mb-2">
                  <div className="text-xs font-bold text-stone-600 mb-1">일간과의 관계:</div>
                  <div className="flex flex-wrap gap-1">
                    {fortuneCycle.currentDaewun.relationships.withDayMaster.map((rel, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                        {rel}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {fortuneCycle.currentDaewun.relationships.withPillars.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-stone-600 mb-1">명식과의 관계:</div>
                  <div className="flex flex-wrap gap-1">
                    {fortuneCycle.currentDaewun.relationships.withPillars.map((rel, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-1 rounded ${getRelationshipColor(rel.type)}`}
                      >
                        {getRelationshipIcon(rel.type)} {rel.source} ↔ {rel.target}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 다음 대운 미리보기 */}
      {fortuneCycle.currentDaewun && fortuneCycle.daewun.length > 0 && (
        <div className="p-3 bg-stone-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🔮</span>
            <h4 className="font-bold text-stone-700">다음 대운 미리보기</h4>
          </div>
          {(() => {
            const currentIndex = fortuneCycle.daewun.findIndex(d => d.year === fortuneCycle.currentDaewun!.year);
            const nextDaewun = fortuneCycle.daewun[currentIndex + 1];
            if (!nextDaewun) return null;
            return (
              <div className="text-sm text-stone-700">
                {nextDaewun.age}세 ~ {nextDaewun.age + 10}세:
                <span className="ml-2 font-serif text-lg">
                  {nextDaewun.pillar.heavenlyStem.hanja}{nextDaewun.pillar.earthlyBranch.hanja}
                </span>
                <span className="ml-2 text-stone-500">
                  ({nextDaewun.pillar.heavenlyStem.element}/{nextDaewun.pillar.earthlyBranch.element})
                </span>
              </div>
            );
          })()}
        </div>
      )}

      {/* 대운 타임라인 */}
      <div>
        <h4 className="font-bold text-stone-700 mb-3">대운 타임라인</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-300">
                <th className="py-2 text-left">나이</th>
                <th className="py-2 text-left">연도</th>
                <th className="py-2 text-left">기간</th>
                <th className="py-2 text-left">대운</th>
                <th className="py-2 text-left">관계</th>
              </tr>
            </thead>
            <tbody>
              {fortuneCycle.daewun.map((dw, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-stone-200 ${
                    fortuneCycle.currentDaewun?.year === dw.year ? 'bg-blue-50' : ''
                  }`}
                >
                  <td className="py-2">{dw.age}~{dw.age + 10}세</td>
                  <td className="py-2">{dw.year}~{dw.year + 10}년</td>
                  <td className="py-2 text-xs text-stone-600">
                    {dw.startDate && dw.endDate && `${dw.startDate} ~ ${dw.endDate}`}
                  </td>
                  <td className="py-2 font-serif">
                    {dw.pillar.heavenlyStem.hanja}{dw.pillar.earthlyBranch.hanja}
                    <span className="ml-1 text-xs">
                      ({dw.pillar.heavenlyStem.element}/{dw.pillar.earthlyBranch.element})
                    </span>
                  </td>
                  <td className="py-2">
                    {dw.relationships && dw.relationships.withPillars.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {dw.relationships.withPillars.slice(0, 3).map((rel, ridx) => (
                          <span
                            key={ridx}
                            className={`text-xs px-1 rounded ${getRelationshipColor(rel.type)}`}
                          >
                            {getRelationshipIcon(rel.type)}
                          </span>
                        ))}
                        {dw.relationships.withPillars.length > 3 && (
                          <span className="text-xs text-stone-500">+{dw.relationships.withPillars.length - 3}</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-stone-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 세운 (최근 10년) */}
      <div>
        <h4 className="font-bold text-stone-700 mb-3">세운 (최근 10년)</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {fortuneCycle.sewun.map((sw, idx) => {
            const isCurrentYear = sw.year === new Date().getFullYear();
            return (
              <div
                key={idx}
                className={`p-2 text-center rounded ${
                  isCurrentYear ? 'bg-green-100 border-2 border-green-300' : 'bg-stone-50'
                }`}
              >
                <div className="text-xs text-stone-600">{sw.year}년</div>
                <div className="text-sm font-serif text-stone-800">
                  {sw.pillar.heavenlyStem.hanja}{sw.pillar.earthlyBranch.hanja}
                </div>
                <div className="text-xs text-stone-500">{sw.age}세</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 상세 해석 */}
      <div className="p-4 bg-stone-50 rounded-lg">
        <h4 className="font-bold text-stone-800 mb-2">운세 상세 해석</h4>
        <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">
          {fortuneCycle.interpretation}
        </p>
      </div>
    </div>
  );
}
