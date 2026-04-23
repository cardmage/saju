import type { GanjiRelationships } from '@saju-app/shared-types';

interface RelationshipsChartProps {
  relationships: GanjiRelationships;
}

export function RelationshipsChart({ relationships }: RelationshipsChartProps) {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      '합': 'bg-blue-100 text-blue-800',
      '충': 'bg-red-100 text-red-800',
      '형': 'bg-orange-100 text-orange-800',
      '해': 'bg-yellow-100 text-yellow-800',
      '파': 'bg-purple-100 text-purple-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        간지 관계 분석
      </h3>

      {relationships.stemStem.length > 0 && (
        <div>
          <h4 className="font-bold text-stone-700 mb-2">천간-천간 관계</h4>
          <div className="space-y-2">
            {relationships.stemStem.map((rel, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 bg-stone-50 rounded">
                <span className={`px-2 py-1 rounded text-xs ${getTypeColor(rel.type)}`}>
                  {rel.type}
                </span>
                <div className="flex-1">
                  <div className="text-sm">{rel.source} ↔ {rel.target}</div>
                  <div className="text-xs text-stone-600">{rel.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {relationships.branchBranch.length > 0 && (
        <div>
          <h4 className="font-bold text-stone-700 mb-2">지지-지지 관계</h4>
          <div className="space-y-2">
            {relationships.branchBranch.map((rel, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 bg-stone-50 rounded">
                <span className={`px-2 py-1 rounded text-xs ${getTypeColor(rel.type)}`}>
                  {rel.type}
                </span>
                <div className="flex-1">
                  <div className="text-sm">{rel.source} ↔ {rel.target}</div>
                  <div className="text-xs text-stone-600">{rel.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {relationships.stemStem.length === 0 &&
       relationships.branchBranch.length === 0 && (
        <p className="text-center text-stone-500 py-4">
          특별한 간지 관계가 없습니다.
        </p>
      )}
    </div>
  );
}
