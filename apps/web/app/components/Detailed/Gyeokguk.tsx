import type { Gyeokguk as GyeokgukType } from '@saju-app/shared-types';

interface GyeokgukProps {
  gyeokguk: GyeokgukType;
}

export function Gyeokguk({ gyeokguk }: GyeokgukProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        격국 (格局)
      </h3>

      {/* 격국 이름 */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border-2 border-amber-300 rounded-lg">
          <span className="text-2xl font-serif font-bold text-amber-800">
            {gyeokguk.name}
          </span>
          <span className="text-lg font-serif text-amber-600">
            ({gyeokguk.hanja})
          </span>
        </div>
        <div className="mt-2 text-sm text-stone-500">
          월지 본기 오행: {gyeokguk.element} / 근거 십신: {gyeokguk.tenGod}
        </div>
      </div>

      {/* 설명 */}
      <div className="p-3 bg-stone-50 rounded-lg">
        <p className="text-sm text-stone-700 leading-relaxed">
          {gyeokguk.description}
        </p>
      </div>

      {/* 성격 특성 */}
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

      {/* 조언 */}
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
    </div>
  );
}
