// 월지별 성향
export const MONTH_BRANCH_CHARACTERISTICS: Record<string, {
  season: string;
  characteristics: string[];
  advice: string[];
}> = {
  '寅': {
    season: '봄',
    characteristics: ['새로운 시작의 에너지', '성장과 발전', '활동적이고 진취적'],
    advice: ['새로운 계획을 세우기 좋은 시기', '인간관계를 넓히기']
  },
  '卯': {
    season: '봄',
    characteristics: ['유연하고 적응력 강함', '예술적 감각', '협조적인 성향'],
    advice: ['창의적인 활동 추천', '타인과 협력할 때 유리']
  },
  '辰': {
    season: '봄',
    characteristics: ['실속과 안정', '신중함과 계획성', '지속적인 성장'],
    advice: ['장기적인 계획 세우기', '기초를 다지는 활동']
  },
  '巳': {
    season: '여름',
    characteristics: ['열정과 에너지', '적극적인 태도', '빠른 결단력'],
    advice: ['적극적인 활동 추천', '도전적인 과제 수행']
  },
  '午': {
    season: '여름',
    characteristics: ['밝고 명랑함', '사교적 성향', '리더십'],
    advice: ['사교적인 활동', '팀 프로젝트 리더 역할']
  },
  '未': {
    season: '여름',
    characteristics: ['포용력과 헌신', '봉사하는 마음', '안정적인 성향'],
    advice: ['타인을 돕는 일', '협력과 조화']
  },
  '申': {
    season: '가을',
    characteristics: ['결단력과 의리', '원칙주의', '실행력'],
    advice: ['원칙을 지키는 일', '결정적인 행동']
  },
  '酉': {
    season: '가을',
    characteristics: ['세련됨과 완벽주의', '미적 감각', '분석력'],
    advice: ['미적인 활동', '꼼꼼한 작업']
  },
  '戌': {
    season: '가을',
    characteristics: ['충성심과 책임감', '충실함', '인내심'],
    advice: ['안정적인 추구', '책임 있는 역할']
  },
  '亥': {
    season: '겨울',
    characteristics: ['지혜와 통찰력', '깊은 사고', '직관력'],
    advice: ['지적 활동', '연구와 학습']
  },
  '子': {
    season: '겨울',
    characteristics: ['지혜와 소통력', '유연한 사고', '적응력'],
    advice: ['유연한 태도', '새로운 정보 수집']
  },
  '丑': {
    season: '겨울',
    characteristics: ['끈기와 인내', '신중함', '장기적인 시야'],
    advice: ['장기적인 목표', '꾸준한 노력']
  }
};
