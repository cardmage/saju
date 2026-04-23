import type { GanjiRelationships } from '@saju-app/shared-types';
import { RELATIONSHIP_DETAILED } from '@saju-app/engine';

interface RelationshipsChartDetailedProps {
  relationships: GanjiRelationships;
}

export function RelationshipsChartDetailed({ relationships }: RelationshipsChartDetailedProps) {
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

  const allRelations = [
    ...relationships.stemStem.map(r => ({ ...r, category: '천간-천간' })),
    ...relationships.branchBranch.map(r => ({ ...r, category: '지지-지지' }))
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-serif font-bold text-center text-stone-800">
        간지 관계 상세 분석
      </h3>

      {allRelations.length === 0 && (
        <p className="text-center text-stone-500 py-4">
          특별한 간지 관계가 없습니다. 사주가 안정적이고 조화롭습니다.
        </p>
      )}

      {allRelations.length > 0 && (
        <div className="space-y-6">
          {allRelations.map((rel, idx) => {
            const detailed = RELATIONSHIP_DETAILED[rel.type];
            return (
              <div key={idx} className="bg-stone-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-2 rounded-lg text-sm font-bold ${getTypeColor(rel.type)}`}>
                    {detailed.name}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-stone-800">
                      {rel.category}: {rel.source} ↔ {rel.target}
                    </div>
                    <div className="text-xs text-stone-500">{detailed.meaning}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white rounded p-3">
                    <h5 className="font-bold text-stone-700 mb-2">설명</h5>
                    <p className="text-sm text-stone-600 leading-relaxed">{detailed.explanation}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded p-3">
                      <h5 className="font-bold text-green-700 mb-2">긍정적 영향</h5>
                      <p className="text-sm text-stone-700">{detailed.positive}</p>
                    </div>

                    <div className="bg-red-50 rounded p-3">
                      <h5 className="font-bold text-red-700 mb-2">주의할 점</h5>
                      <p className="text-sm text-stone-700">{detailed.negative}</p>
                    </div>
                  </div>

                  {detailed.resolution && (
                    <div className="bg-blue-50 rounded p-3">
                      <h5 className="font-bold text-blue-700 mb-2">💡 해소 방법</h5>
                      <p className="text-sm text-stone-700">{detailed.resolution}</p>
                    </div>
                  )}

                  {detailed.examples && (
                    <div className="bg-yellow-50 rounded p-3">
                      <h5 className="font-bold text-yellow-700 mb-2">📖 관계 예시</h5>
                      <ul className="space-y-2">
                        {Object.entries(detailed.examples).map(([key, value], i) => (
                          <li key={i} className="text-sm text-stone-700">
                            <span className="font-medium">{key}:</span> {value}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 참고: 간지 관계 개요 */}
      <div className="bg-stone-100 rounded-lg p-4">
        <h4 className="font-bold text-stone-800 mb-3">간지 관계 참고</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(RELATIONSHIP_DETAILED).map(([key, value]) => (
            <div key={key} className="bg-white rounded p-3">
              <div className={`inline-block px-2 py-1 rounded text-xs mb-1 ${getTypeColor(key)}`}>
                {value.name}
              </div>
              <p className="text-xs text-stone-600">{value.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
