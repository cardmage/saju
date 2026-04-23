'use client';

import { useState } from 'react';
import { calculateSajuAction } from '../../actions';

export function BirthDateForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);

    const year = Number(formData.get('year'));
    const month = Number(formData.get('month'));
    const day = Number(formData.get('day'));
    const hour = formData.get('hour') ? Number(formData.get('hour')) : undefined;
    const gender = formData.get('gender') as 'male' | 'female' | undefined;

    try {
      const result = await calculateSajuAction({ year, month, day, hour, gender });
      if (result.success && result.result) {
        // URL 파라미터로 결과 페이지로 이동
        const params = new URLSearchParams();
        params.set('y', year.toString());
        params.set('m', month.toString());
        params.set('d', day.toString());
        if (hour !== undefined) params.set('h', hour.toString());
        if (gender !== undefined) params.set('g', gender);

        window.location.href = `/result?${params.toString()}`;
      } else {
        setError(result.error || '계산 중 오류가 발생했습니다.');
      }
    } catch {
      setError('네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  }

  // 연도 옵션 (1900~현재)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => 1900 + i).reverse();
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  // 일 옵션 (1~31)
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // 시간 옵션 (12시진)
  const hours = [
    { value: '', label: '시간 모름' },
    { value: '23', label: '23:00~00:59 (자시)' },
    { value: '1', label: '01:00~02:59 (축시)' },
    { value: '3', label: '03:00~04:59 (인시)' },
    { value: '5', label: '05:00~06:59 (묘시)' },
    { value: '7', label: '07:00~08:59 (진시)' },
    { value: '9', label: '09:00~10:59 (사시)' },
    { value: '11', label: '11:00~12:59 (오시)' },
    { value: '13', label: '13:00~14:59 (미시)' },
    { value: '15', label: '15:00~16:59 (신시)' },
    { value: '17', label: '17:00~18:59 (유시)' },
    { value: '19', label: '19:00~20:59 (술시)' },
    { value: '21', label: '21:00~22:59 (해시)' },
  ];

  return (
    <div className="max-w-md mx-auto">
      <form action={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            생년월일 <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            <select
              name="year"
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500"
            >
              <option value="">년</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}년
                </option>
              ))}
            </select>
            <select
              name="month"
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500"
            >
              <option value="">월</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}월
                </option>
              ))}
            </select>
            <select
              name="day"
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500"
            >
              <option value="">일</option>
              {days.map((d) => (
                <option key={d} value={d}>
                  {d}일
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            성별 <span className="text-red-500">*</span>
          </label>
          <select
            name="gender"
            required
            className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500"
          >
            <option value="">선택</option>
            <option value="male">남자</option>
            <option value="female">여자</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            태어난 시간
          </label>
          <select
            name="hour"
            className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500"
          >
            {hours.map((h) => (
              <option key={h.value} value={h.value}>
                {h.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-stone-500 mt-1">
            정확한 시간을 모르면 비워두세요
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-stone-800 text-white py-3 px-6 rounded-lg font-medium hover:bg-stone-700 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '계산 중...' : '사주 보기'}
        </button>

        <p className="text-xs text-stone-500 text-center">
          ※ 태어난 시간은 양력(그레고리력) 기준입니다.
          <br />
          시간을 모르면 시간을 비워두세요.
        </p>
      </form>
    </div>
  );
}
