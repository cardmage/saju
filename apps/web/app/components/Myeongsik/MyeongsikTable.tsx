import type { SajuPillars } from '@saju-app/shared-types';
import { Pillar } from './Pillar';

interface MyeongsikTableProps {
  pillars: SajuPillars;
}

export function MyeongsikTable({ pillars }: MyeongsikTableProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        명식표 (命式表)
      </h3>

      {/* Desktop: 4열 가로 배치 */}
      <div className="hidden md:grid md:grid-cols-4 md:gap-4 md:justify-items-center">
        {pillars.hour ? (
          <Pillar pillar={pillars.hour} label="시주(時柱)" />
        ) : (
          <div className="flex flex-col items-center min-w-[80px] opacity-50">
            <span className="text-xs text-stone-500 mb-1">시주(時柱)</span>
            <div className="text-3xl font-serif text-stone-300">--</div>
            <div className="text-sm text-stone-400 text-center mb-1">(시간모름)</div>
            <div className="border-t border-stone-300 my-1 w-full" />
            <div className="text-3xl font-serif text-stone-300">--</div>
          </div>
        )}
        <Pillar pillar={pillars.day} label="일주(日柱)" isDayMaster />
        <Pillar pillar={pillars.month} label="월주(月柱)" />
        <Pillar pillar={pillars.year} label="년주(年柱)" />
      </div>

      {/* Mobile: 2x2 그리드 */}
      <div className="grid grid-cols-2 gap-4 justify-items-center md:hidden">
        {pillars.hour ? (
          <Pillar pillar={pillars.hour} label="시주" />
        ) : (
          <div className="flex flex-col items-center min-w-[80px] opacity-50">
            <span className="text-xs text-stone-500 mb-1">시주</span>
            <div className="text-3xl font-serif text-stone-300">--</div>
            <div className="text-sm text-stone-400 text-center mb-1">(모름)</div>
            <div className="border-t border-stone-300 my-1 w-full" />
            <div className="text-3xl font-serif text-stone-300">--</div>
          </div>
        )}
        <Pillar pillar={pillars.day} label="일주" isDayMaster />
        <Pillar pillar={pillars.month} label="월주" />
        <Pillar pillar={pillars.year} label="년주" />
      </div>

      <p className="text-xs text-stone-500 text-center">
        ★ 표시는 일간(日干)입니다.
      </p>
    </div>
  );
}
