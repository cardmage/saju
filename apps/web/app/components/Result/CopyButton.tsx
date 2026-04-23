'use client';

import { useState } from 'react';
import type { SajuPillars } from '@saju-app/shared-types';

interface CopyButtonProps {
  year: number;
  month: number;
  day: number;
  hour?: number;
  pillars: SajuPillars;
}

export function CopyButton({ year, month, day, hour, pillars }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  function generateCopyText(): string {
    const formatPillar = (pillar: any, label: string) => {
      if (!pillar) return `${label}: --`;
      return `${label}: ${pillar.heavenlyStem.hanja}${pillar.earthlyBranch.hanja}`;
    };

    let text = '[사주 기본 정보]\n\n';

    // 생년월일시
    text += '[생년월일시]\n';
    text += `${year}년 ${month}월 ${day}일`;
    if (hour !== undefined) {
      text += ` ${hour}시`;
    } else {
      text += ' (시간 모름)';
    }
    text += '\n\n';

    // 명식
    text += '[명식]\n';
    const order = ['시주', '일주', '월주', '년주'];
    const pillarKeys = ['hour', 'day', 'month', 'year'] as const;
    text += order.map((label, i) => formatPillar(pillars[pillarKeys[i]], label)).join('  ');
    text += '\n\n';

    // 사주 해석 방법
    text += '[사주 해석 방법]\n';
    text += '- 년주: 입춘(立春) 기준 - 매년 2월 4일 경\n';
    text += '- 월주: 12 절기(節氣) 기준 - 인월(寅月)부터 시작\n';
    text += '- 일주: 율리우스일 번호(Julian Day Number) 기반\n';
    text += '- 시주: 12시진 기준 - 자시(子時)는 23:00~01:00\n';
    text += '- 십신: 천간과 일간의 관계 기준\n';
    text += '- 간지 관계: 합(合), 충(沖), 형(刑), 해(害), 파(破) 규칙 기준\n';

    return text;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generateCopyText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('복사 실패:', error);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 bg-stone-800 text-white py-2 px-4 rounded-lg font-medium hover:bg-stone-700 transition-colors text-sm"
      >
        📋 기본 정보 복사
      </button>
      {copied && (
        <span className="text-sm text-green-600">복사되었습니다!</span>
      )}
    </div>
  );
}
