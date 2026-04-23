// 천간 합 (天干合)
export const STEM_COMBINATIONS = [
  { stems: ['甲', '己'], result: '土', description: '甲己合化土 - 중정합(中正合)' },
  { stems: ['乙', '庚'], result: 'Metal', description: '乙庚合化金 - 인의합(仁義合)' },
  { stems: ['丙', '辛'], result: 'Water', description: '丙辛合化水 - 위지합(威智合)' },
  { stems: ['丁', '壬'], result: 'Wood', description: '丁壬合化木 - 정음합(正淫合)' },
  { stems: ['戊', '癸'], result: 'Fire', description: '戊癸合化火 - 염노합(炎老合)' }
];

// 지지 삼합 (地支三合)
export const BRANCH_TRIPLE_COMBINATIONS = [
  { branches: ['申', '子', '辰'], result: 'Water', description: '申子辰三合水局' },
  { branches: ['寅', '午', '戌'], result: 'Fire', description: '寅午戌三合火局' },
  { branches: ['巳', '酉', '丑'], result: 'Metal', description: '巳酉丑三合金局' },
  { branches: ['亥', '卯', '未'], result: 'Wood', description: '亥卯未三合木局' }
];

// 지지 육합 (地支六合)
export const BRANCH_SIX_COMBINATIONS = [
  { branches: ['子', '丑'], result: 'Earth', description: '子丑合化土' },
  { branches: ['寅', '亥'], result: 'Wood', description: '寅亥合化木' },
  { branches: ['卯', '戌'], result: 'Fire', description: '卯戌合化火' },
  { branches: ['辰', '酉'], result: 'Metal', description: '辰酉合金' },
  { branches: ['巳', '申'], result: 'Water', description: '巳申合化水' },
  { branches: ['午', '未'], result: 'Earth', description: '午未合化土' }
];

// 지지 충 (地支沖)
export const BRANCH_CLASHES = [
  { branches: ['子', '午'], description: '子午沖 - 수화상쟁(水火相爭)' },
  { branches: ['丑', '未'], description: '丑未沖 - 토상충(土相沖)' },
  { branches: ['寅', '申'], description: '寅申沖 - 금목상쟁(金木相爭)' },
  { branches: ['卯', '酉'], description: '卯酉沖 - 금목상충(金木相沖)' },
  { branches: ['辰', '戌'], description: '辰戌沖 - 토상충(土相沖)' },
  { branches: ['巳', '亥'], description: '巳亥沖 - 수화상충(水火相沖)' }
];

// 지지 형 (地支刑)
export const BRANCH_PUNISHMENTS = [
  { branches: ['寅', '巳', '申'], description: '寅巳申三刑 - 무례지형(無禮之刑)' },
  { branches: ['丑', '戌', '未'], description: '丑戌未三형 - 무신지형(無信之刑)' },
  { branches: ['子', '卯'], description: '자卯상형(相刑) - 무의지형(無義之刑)' },
  { branches: ['辰', '辰'], description: '진진자형(自刑) - 무혈지형(無血之刑)' },
  { branches: ['午', '午'], description: '오오자형(自刑)' },
  { branches: ['酉', '酉'], description: '유유자형(自刑)' },
  { branches: ['亥', '亥'], description: '해해자형(自刑)' }
];

// 지지 해 (地支害)
export const BRANCH_HARMS = [
  { branches: ['子', '未'], description: '子未相害' },
  { branches: ['丑', '午'], description: '丑午相害' },
  { branches: ['寅', '巳'], description: '寅巳相害' },
  { branches: ['卯', '辰'], description: '卯辰相害' },
  { branches: ['申', '亥'], description: '申亥相害' },
  { branches: ['酉', '戌'], description: '酉戌相害' }
];

// 지지 파 (地支破)
export const BRANCH_BREAKS = [
  { branches: ['子', '酉'], description: '子酉相破' },
  { branches: ['丑', '辰'], description: '丑辰相破' },
  { branches: ['寅', '亥'], description: '寅亥相破' },
  { branches: ['卯', '午'], description: '卯午相破' },
  { branches: ['巳', '申'], description: '巳申相破' },
  { branches: ['未', '戌'], description: '未戌相破' }
];
