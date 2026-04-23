import type { TenGodInfo } from '@saju-app/shared-types';

interface TenGodsTableProps {
  tenGods: TenGodInfo[];
}

export function TenGodsTable({ tenGods }: TenGodsTableProps) {
  const pillarNames = ['년주', '월주', '일주', '시주'];

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        십신 (十神) 분석
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-300">
              <th className="py-2 text-left">기둥</th>
              <th className="py-2 text-left">십신</th>
              <th className="py-2 text-left">설명</th>
              <th className="py-2 text-left">길흉</th>
            </tr>
          </thead>
          <tbody>
            {tenGods.map((tenGod, idx) => (
              <tr key={idx} className="border-b border-stone-200">
                <td className="py-2 font-medium">{pillarNames[idx]}</td>
                <td className="py-2">
                  <span className="font-serif">{tenGod.hanja}</span>
                  <span className="ml-1">({tenGod.name})</span>
                </td>
                <td className="py-2 text-stone-600">{tenGod.description}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded text-xs ${
                    tenGod.favorable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {tenGod.favorable ? '길신' : '흉신'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
