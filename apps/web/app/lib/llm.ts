'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set');
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const MODEL = 'gemini-1.5-flash';

interface GenerateInterpretationInput {
  sajuData: {
    pillars: any;
    fiveElements: any;
    dayMaster: any;
    relationships: any;
  };
  style?: 'korean' | 'chinese';
}

export async function generateDetailedInterpretation(
  input: GenerateInterpretationInput
): Promise<string> {
  if (!genAI) {
    return 'LLM API가 설정되지 않았습니다.';
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODEL });

    const prompt = `다음 사주 데이터를 바탕으로 상세하고 개인화된 해석을 작성해주세요.

생년월일시:
${JSON.stringify(input.sajuData, null, 2)}

${input.style === 'chinese' ? `해석 방식: 중국 팔자명리학 (격국/오행 중심)
- 격국(格局)의 의미와 사주 구조 분석
- 오행(五行)의 생극제화(生剋制化) 관계 중심 해석
- 월령(月令)의 득실과 오행 균형 분석
- 대운의 오행 흐름과 생극 변화 중심` : `해석 방식: 한국 명리학 (십신/용신 중심)
- 십신(十神) 관계와 그 의미 중심 해석
- 용신(用神)과 희신(喜神) 기반 조언
- 일간 강약과 십신 배치의 의미
- 대운의 십신 변화와 운세 흐름`}

요구사항:
1. 전체적인 사주 특징 요약
2. 성격적 특성과 장단점
3. 인간관계 운 (친구, 연인, 동료 등)
4. 직업/사업 운
5. 건강 운
6. 현재 시기 조언
7. 향후 3년 대운 전망

답변 형식:
- 한국어로 작성
- 각 항목별로 구분
- 구체적이고 실용적인 조언 포함
- 500~800자 정도의 적절한 길이`;

    const result = await model.generateContent(prompt);
    return result.response.text() || '해석 생성에 실패했습니다.';
  } catch (error) {
    console.error('Gemini API error:', error);
    return `해석 생성 중 오류가 발생했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`;
  }
}

export async function chatWithSaju(
  question: string,
  sajuData: {
    pillars: any;
    fiveElements: any;
    dayMaster: any;
  }
): Promise<string> {
  if (!genAI) {
    return 'LLM API가 설정되지 않았습니다.';
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODEL });

    const prompt = `당신은 사주팔자 전문가입니다. 사용자의 질문에 사주 데이터를 바탕으로 답변해주세요.

사주 데이터:
${JSON.stringify(sajuData, null, 2)}

사용자 질문: ${question}

답변 요구사항:
1. 사주 이론에 근거하여 답변
2. 가능한 한 구체적인 예시 포함
3. 긍정적이고 실용적인 조언 위주
4. 300~500자 정도의 적절한 길이`;

    const result = await model.generateContent(prompt);
    return result.response.text() || '답변 생성에 실패했습니다.';
  } catch (error) {
    console.error('Gemini API error:', error);
    return `답변 생성 중 오류가 발생했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`;
  }
}
