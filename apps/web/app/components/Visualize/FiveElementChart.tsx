import type { FiveElementDistribution } from '@saju-app/shared-types';

interface FiveElementChartProps {
  distribution: FiveElementDistribution;
}

const ELEMENTS: FiveElementDistribution = {
  목: 0,
  화: 0,
  토: 0,
  금: 0,
  수: 0,
};

const ELEMENT_CONFIG: Record<keyof FiveElementDistribution, {
  label: string;
  color: string;
  name: string;
}> = {
  목: { label: '목', color: 'bg-element-wood', name: 'Wood' },
  화: { label: '화', color: 'bg-element-fire', name: 'Fire' },
  토: { label: '토', color: 'bg-element-earth', name: 'Earth' },
  금: { label: '금', color: 'bg-element-metal', name: 'Metal' },
  수: { label: '수', color: 'bg-element-water', name: 'Water' },
};

export function FiveElementChart({ distribution }: FiveElementChartProps) {
  const total = Object.values(distribution).reduce((sum, v) => sum + v, 0);
  const maxCount = Math.max(...Object.values(distribution), 1);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        오행 분포 (총 {total}개)
      </h3>

      <div className="space-y-3">
        {(Object.keys(distribution) as Array<keyof FiveElementDistribution>).map((element) => {
          const count = distribution[element];
          const config = ELEMENT_CONFIG[element];
          const percentage = total > 0 ? (count / total) * 100 : 0;
          const barWidth = (count / maxCount) * 100;

          return (
            <div key={element} className="flex items-center gap-3">
              <span className="w-8 text-sm font-medium text-stone-700">{config.label}</span>
              <div className="flex-1 h-6 bg-stone-100 rounded overflow-hidden">
                <div
                  className={`h-full ${config.color} transition-all duration-500`}
                  style={{ width: `${barWidth}%` }}
                >
                  <span className="block text-center text-xs text-white leading-6">
                    {count}
                  </span>
                </div>
              </div>
              <span className="w-12 text-xs text-stone-500 text-right">
                {percentage.toFixed(0)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
