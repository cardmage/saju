import { NextRequest, NextResponse } from 'next/server';
import { generateDetailedInterpretation } from '../../lib/llm.js';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sajuData } = body;

    if (!sajuData) {
      return NextResponse.json(
        { error: '사주 데이터가 필요합니다.' },
        { status: 400 }
      );
    }

    const interpretation = await generateDetailedInterpretation({ sajuData });

    return NextResponse.json({ interpretation });
  } catch (error) {
    console.error('Interpret API error:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
