import type { Pillar, MonthFate, SajuPillars } from '@saju-app/shared-types';
import { MONTH_BRANCH_CHARACTERISTICS } from '../constants/month-fate.js';

export function analyzeMonthFate(pillars: SajuPillars): MonthFate {
  const monthPillar = pillars.month;
  const monthBranch = monthPillar.earthlyBranch.hanja;
  const monthElement = monthPillar.earthlyBranch.element;

  const fateData = MONTH_BRANCH_CHARACTERISTICS[monthBranch];

  return {
    monthPillar,
    season: fateData.season,
    characteristics: fateData.characteristics,
    advice: fateData.advice
  };
}
