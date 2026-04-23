import type { Gyeokguk as GyeokgukType } from '@saju-app/shared-types';

interface GyeokgukProps {
  gyeokguk: GyeokgukType;
}

export function Gyeokguk({ gyeokguk }: GyeokgukProps) {
  return (
    <div className="space-y-5">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        격국 분석 (格局分析)
      </h3>

      {/* 기본 격국 + 복합 구조 */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border-2 border-amber-300 rounded-lg">
          <span className="text-2xl font-serif font-bold text-amber-800">
            {gyeokguk.name}
          </span>
          <span className="text-lg font-serif text-amber-600">
            ({gyeokguk.hanja})
          </span>
        </div>
        {gyeokguk.structureType && (
          <div className="inline-block px-3 py-1 bg-stone-100 rounded-full text-sm text-stone-600">
            {gyeokguk.structureType}
          </div>
        )}
        <div className="text-xs text-stone-400">
          월지 본기: {gyeokguk.element} / 근거: {gyeokguk.tenGod}
        </div>
      </div>

      {/* 구조 설명 */}
      <div className="p-3 bg-stone-50 rounded-lg">
        <p className="text-sm text-stone-700 leading-relaxed">
          {gyeokguk.structureDesc || gyeokguk.description}
        </p>
      </div>

      {/* 압박 라인 */}
      {gyeokguk.pressureLines && gyeokguk.pressureLines.length > 0 && (
        <div>
          <h4 className="font-bold text-red-700 mb-2">압박 라인</h4>
          <div className="space-y-3">
            {gyeokguk.pressureLines.map((line, i) => (
              <div key={i} className={`p-3 rounded-lg border ${
                line.severity === 'strong' ? 'bg-red-50 border-red-200' :
                line.severity === 'medium' ? 'bg-orange-50 border-orange-200' :
                'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-serif font-bold text-lg ${
                    line.severity === 'strong' ? 'text-red-700' :
                    line.severity === 'medium' ? 'text-orange-700' :
                    'text-yellow-700'
                  }`}>{line.path}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    line.severity === 'strong' ? 'bg-red-200 text-red-800' :
                    line.severity === 'medium' ? 'bg-orange-200 text-orange-800' :
                    'bg-yellow-200 text-yellow-800'
                  }`}>{line.severity === 'strong' ? '강함' : line.severity === 'medium' ? '보통' : '약함'}</span>
                </div>
                <p className="text-xs text-stone-600">{line.description}</p>
                <p className="text-xs text-stone-500 mt-0.5">{line.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 보호 라인 */}
      {gyeokguk.supportLines && gyeokguk.supportLines.length > 0 && (
        <div>
          <h4 className="font-bold text-blue-700 mb-2">보호 라인</h4>
          <div className="space-y-3">
            {gyeokguk.supportLines.map((line, i) => (
              <div key={i} className={`p-3 rounded-lg border ${
                line.severity === 'strong' ? 'bg-blue-50 border-blue-200' :
                'bg-sky-50 border-sky-200'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-serif font-bold text-lg ${
                    line.severity === 'strong' ? 'text-blue-700' : 'text-sky-700'
                  }`}>{line.path}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    line.severity === 'strong' ? 'bg-blue-200 text-blue-800' :
                    'bg-sky-200 text-sky-800'
                  }`}>{line.severity === 'strong' ? '강함' : line.severity === 'medium' ? '보통' : '약함'}</span>
                </div>
                <p className="text-xs text-stone-600">{line.description}</p>
                <p className="text-xs text-stone-500 mt-0.5">{line.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 결손 오행 영향 */}
      {gyeokguk.missingImpact && (
        <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-bold text-amber-700 mb-1 text-sm">결손 오행 영향</h4>
          <p className="text-xs text-amber-700 leading-relaxed">{gyeokguk.missingImpact}</p>
        </div>
      )}

      {/* 성격 특성 */}
      {gyeokguk.characteristics.length > 0 && (
        <div>
          <h4 className="font-bold text-stone-700 mb-2">성격 특성</h4>
          <ul className="space-y-1">
            {gyeokguk.characteristics.map((c, i) => (
              <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">&#9670;</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 조언 */}
      {gyeokguk.advice.length > 0 && (
        <div>
          <h4 className="font-bold text-stone-700 mb-2">운세 조언</h4>
          <ul className="space-y-1">
            {gyeokguk.advice.map((a, i) => (
              <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">&#9679;</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
