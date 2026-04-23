import { NextRequest, NextResponse } from 'next/server';
import { chatWithSaju } from '../../lib/llm.js';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, sajuData } = body;

    if (!question || !sajuData) {
      return NextResponse.json(
        { error: '질문과 사주 데이터가 필요합니다.' },
        { status: 400 }
      );
    }

    const answer = await chatWithSaju(question, sajuData);

    return NextResponse.json({ answer });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
