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

요구사항:
1. 전체적인 사주 특징 요약
2. 성격적 특성과 장단점
3. 인간관계 운 (친구, 연인, 동료 등)
4. 직업/사업 운
5. 건강 운
6. 현재 시기 조언 (용신 기반)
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
