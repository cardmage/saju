import type { YongShenAnalysis } from '@saju-app/shared-types';

interface YongShenProps {
  yongShen: YongShenAnalysis;
}

export function YongShen({ yongShen }: YongShenProps) {
  const getElementColor = (element: string) => {
    const colors: Record<string, string> = {
      '목': 'text-green-700',
      '화': 'text-red-700',
      '토': 'text-yellow-700',
      '금': 'text-gray-700',
      '수': 'text-blue-700'
    };
    return colors[element] || 'text-stone-700';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        용신 (用神) 탐색
      </h3>

      {yongShen.primary && (
        <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🎯</span>
            <h4 className="font-bold text-blue-800">주 용신</h4>
          </div>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="font-medium">오행:</span>{' '}
              <span className={`font-bold ${getElementColor(yongShen.primary.element)}`}>
                {yongShen.primary.element}
              </span>
            </div>
            <div className="text-sm text-stone-700">
              <span className="font-medium">이유:</span>{' '}
              {yongShen.primary.reason}
            </div>
            <div className="text-sm text-stone-600">
              {yongShen.primary.description}
            </div>
          </div>
        </div>
      )}

      {yongShen.secondary && (
        <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">⭐</span>
            <h4 className="font-bold text-green-800">보조 용신</h4>
          </div>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="font-medium">오행:</span>{' '}
              <span className={`font-bold ${getElementColor(yongShen.secondary.element)}`}>
                {yongShen.secondary.element}
              </span>
            </div>
            <div className="text-sm text-stone-600">
              {yongShen.secondary.description}
            </div>
          </div>
        </div>
      )}

      <div className="p-4 bg-stone-50 rounded-lg">
        <h4 className="font-bold text-stone-800 mb-2">해석</h4>
        <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">
          {yongShen.interpretation}
        </p>
      </div>

      {/* 용신 활용 팁 */}
      <div className="p-4 bg-yellow-50 rounded-lg">
        <h4 className="font-bold text-yellow-800 mb-2">💡 용신 활용 팁</h4>
        <p className="text-sm text-stone-700">
          용신 오행을 생활에 통합하면 더 좋은 결과를 얻을 수 있습니다.
          색상, 방향, 활동 등 용신 오행과 관련된 것들을 의식적으로 활용해보세요.
        </p>
      </div>
    </div>
  );
}
