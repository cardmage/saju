import { describe, it, expect } from 'vitest';
import { calculateSaju } from '../src/index.js';

function printSaju(label: string, result: ReturnType<typeof calculateSaju>) {
  const p = result.pillars;
  const fe = result.fiveElements;
  const interp = result.interpretation;

  console.log(`\n${'='.repeat(50)}`);
  console.log(`  ${label}`);
  console.log('='.repeat(50));

  // 사주팔자
  const h = (pillar: any) => `${pillar.heavenlyStem.hanja}${pillar.earthlyBranch.hanja} (${pillar.heavenlyStem.hangul}${pillar.earthlyBranch.hangul})`;
  console.log(`\n  년주: ${h(p.year)}    월주: ${h(p.month)}`);
  console.log(`  일주: ${h(p.day)}    시주: ${p.hour ? h(p.hour) : '-- 시간모름 --'}`);

  // 명식표
  const hs = (pillar: any, highlight = false) => highlight ? `★${pillar.heavenlyStem.hanja}` : ` ${pillar.heavenlyStem.hanja} `;
  const hg = (pillar: any) => `(${pillar.heavenlyStem.hangul})`;
  const bs = (pillar: any) => ` ${pillar.earthlyBranch.hanja} `;
  const bg = (pillar: any) => `(${pillar.earthlyBranch.hangul})`;

  const hourP = p.hour;

  console.log('\n  ┌─────┬─────┬─────┬─────┐');
  console.log('  │ 년주│ 월주│ 일주│ 시주│');
  console.log('  ├─────┼─────┼─────┼─────┤');
  console.log(`  │${hs(p.year)} │${hs(p.month)} │${hs(p.day, true)}│${hourP ? hs(hourP) + '│' : ' -- │'} 천간`);
  console.log(`  │${hg(p.year)} │${hg(p.month)} │${hg(p.day)} │${hourP ? hg(hourP) + '│' : '    │'}`);
  console.log('  ├─────┼─────┼─────┼─────┤');
  console.log(`  │${bs(p.year)} │${bs(p.month)} │${bs(p.day)} │${hourP ? bs(hourP) + '│' : ' -- │'} 지지`);
  console.log(`  │${bg(p.year)} │${bg(p.month)} │${bg(p.day)} │${hourP ? bg(hourP) + '│' : '    │'}`);
  console.log('  └─────┴─────┴─────┴─────┘');

  // 오행
  const total = fe.목 + fe.화 + fe.토 + fe.금 + fe.수;
  console.log(`\n  오행 분포 (총 ${total}개):`);
  const bar = (n: number) => n > 0 ? '█'.repeat(n * 4) : '░';
  console.log(`    목(木) ${bar(fe.목)} ${fe.목}`);
  console.log(`    화(火) ${bar(fe.화)} ${fe.화}`);
  console.log(`    토(土) ${bar(fe.토)} ${fe.토}`);
  console.log(`    금(金) ${bar(fe.금)} ${fe.금}`);
  console.log(`    수(水) ${bar(fe.수)} ${fe.수}`);

  // 해석
  const dm = interp.dayMaster;
  console.log(`\n  일간: ${dm.character}(${dm.hangul}) — ${dm.element}(${dm.yinYang})`);
  console.log(`  ${dm.description}`);

  const bal = interp.elementBalance;
  if (bal.strong.length) console.log(`  강한 오행: ${bal.strong.join(', ')}`);
  if (bal.weak.length) console.log(`  약한 오행: ${bal.weak.join(', ')}`);
  if (bal.missing.length) console.log(`  없는 오행: ${bal.missing.join(', ')}`);
  console.log('='.repeat(50));
}

describe('1985-12-05 사주', () => {
  it('시간 없이 3주만', () => {
    const result = calculateSaju({ year: 1985, month: 12, day: 5 });
    printSaju('1985년 12월 5일 (시간 모름)', result);

    expect(result.pillars.hour).toBeNull();
    expect(result.fiveElements.목 + result.fiveElements.화 + result.fiveElements.토 + result.fiveElements.금 + result.fiveElements.수).toBe(6);
  });

  it('오전 10시 (사시)', () => {
    const result = calculateSaju({ year: 1985, month: 12, day: 5, hour: 10 });
    printSaju('1985년 12월 5일 오전 10시', result);

    expect(result.pillars.hour).not.toBeNull();
    // 사시(巳時) = 09~11시
    expect(result.pillars.hour!.earthlyBranch.hanja).toBe('巳');
    expect(result.fiveElements.목 + result.fiveElements.화 + result.fiveElements.토 + result.fiveElements.금 + result.fiveElements.수).toBe(8);
  });

  it('오후 14시 (미시)', () => {
    const result = calculateSaju({ year: 1985, month: 12, day: 5, hour: 14 });
    printSaju('1985년 12월 5일 오후 2시', result);

    expect(result.pillars.hour).not.toBeNull();
    expect(result.pillars.hour!.earthlyBranch.hanja).toBe('未');
  });
});
