import { redirect } from 'next/navigation';
import { calculateSaju } from '@saju-app/engine';
import type { BirthDateTime } from '@saju-app/shared-types';
import { MyeongsikTable } from '../components/Myeongsik/MyeongsikTable';
import { FiveElementChart } from '../components/Visualize/FiveElementChart';
import { TenGodsTable } from '../components/Detailed/TenGodsTable';
import { RelationshipsChart } from '../components/Detailed/RelationshipsChart';
import { DayMasterStrength } from '../components/Detailed/DayMasterStrength';
import { YongShen } from '../components/Detailed/YongShen';
import { MonthFate } from '../components/Detailed/MonthFate';
import { FortuneCycle } from '../components/Detailed/FortuneCycle';
import { ShareButton } from '../components/ShareButton';
import { ChatBot } from '../components/ChatBot';
import { CopyButton } from '../components/Result/CopyButton';
import { useState } from 'react';

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ y?: string; m?: string; d?: string; h?: string; g?: string }>;
}) {
  // URL 파라미터 파싱 (Next.js 15: searchParams는 Promise)
  const params = await searchParams;
  const year = params.y ? Number(params.y) : undefined;
  const month = params.m ? Number(params.m) : undefined;
  const day = params.d ? Number(params.d) : undefined;
  const hour = params.h ? Number(params.h) : undefined;
  const gender = params.g as 'male' | 'female' | undefined;

  // 필수 파라미터 검증
  if (!year || !month || !day) {
    redirect('/');
  }

  // 사주 계산
  let sajuResult;
  try {
    const birth: BirthDateTime = { year, month, day, hour, gender };
    sajuResult = calculateSaju(birth);
  } catch {
    redirect('/');
  }

  const { pillars, fiveElements, interpretation, detailedInterpretation } = sajuResult;
  const dayMaster = interpretation.dayMaster;
  const elementBalance = interpretation.elementBalance;

  return (
    <div className="space-y-8">
      {/* 헤더 */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-serif font-bold text-stone-800">
          당신의 사주팔자
        </h2>
        <p className="text-stone-600">
          {year}년 {month}월 {day}일
          {hour !== undefined && ` ${hour}시`}
          {hour === undefined && ' (시간 모름)'}
        </p>
      </div>

      {/* 명식표 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <MyeongsikTable pillars={pillars} />
      </div>

      {/* 복사 버튼 */}
      <div className="flex justify-center">
        <CopyButton
          year={year}
          month={month}
          day={day}
          hour={hour}
          pillars={pillars}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 오행 분포 */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <FiveElementChart distribution={fiveElements} />
        </div>

        {/* 기본 해석 */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-serif font-bold text-center text-stone-800 mb-4">
            기본 해석
          </h3>

          {/* 일간 */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-stone-700 mb-2">일간 (日干)</h4>
              <div className="text-lg font-serif text-stone-800 mb-1">
                {dayMaster.character}({dayMaster.hangul}) — {dayMaster.element}({dayMaster.yinYang})
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                {dayMaster.description}
              </p>
            </div>

            {/* 오행 과부족 */}
            <div>
              <h4 className="font-bold text-stone-700 mb-2">오행 과부족</h4>
              <div className="space-y-1 text-sm">
                {elementBalance.strong.length > 0 && (
                  <div>
                    <span className="text-stone-500">강한:</span>{' '}
                    <span className="font-medium">{elementBalance.strong.join(', ')}</span>
                  </div>
                )}
                {elementBalance.weak.length > 0 && (
                  <div>
                    <span className="text-stone-500">약한:</span>{' '}
                    <span className="font-medium">{elementBalance.weak.join(', ')}</span>
                  </div>
                )}
                {elementBalance.missing.length > 0 && (
                  <div>
                    <span className="text-red-600">없는:</span>{' '}
                    <span className="font-medium text-red-600">{elementBalance.missing.join(', ')}</span>
                  </div>
                )}
                {elementBalance.missing.length === 0 && (
                  <div className="text-green-600 font-medium">
                    모든 오행이 균형 있습니다.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 상세 해석 섹션 */}
      {detailedInterpretation && (
        <div className="space-y-6">
          <h2 className="text-2xl font-serif font-bold text-center text-stone-800">
            상세 해석
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* 십신 분석 */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
              <TenGodsTable tenGods={detailedInterpretation.tenGods} />
            </div>

            {/* 간지 관계 */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
              <RelationshipsChart relationships={detailedInterpretation.relationships} />
            </div>

            {/* 일간 강약 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <DayMasterStrength strength={detailedInterpretation.dayMasterStrength} />
            </div>

            {/* 용신 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <YongShen yongShen={detailedInterpretation.yongShen} />
            </div>

            {/* 월령 해석 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <MonthFate monthFate={detailedInterpretation.monthFate} />
            </div>

            {/* 대운/세운 */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
              <FortuneCycle fortuneCycle={detailedInterpretation.fortuneCycle} />
            </div>
          </div>
        </div>
      )}

      {/* 버튼들 */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="/"
          className="inline-block bg-stone-800 text-white py-3 px-6 rounded-lg font-medium hover:bg-stone-700 transition-colors text-center"
        >
          다시하기
        </a>
        <ShareButton />
      </div>

      {/* 챗봇 */}
      <ChatBot sajuData={{ pillars, fiveElements, dayMaster }} />
    </div>
  );
}
