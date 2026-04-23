import type { Pillar, TenGodInfo, FiveElement, HeavenlyStem } from '@saju-app/shared-types';
import { TEN_GODS, TEN_GOD_DESCRIPTIONS, TEN_GOD_FAVORABLE, TEN_GOD_HANJA } from '../constants/ten-gods.js';

export function calculateTenGod(
  stem: HeavenlyStem,
  dayMasterElement: FiveElement,
): TenGodInfo {
  const stemElement = stem.element;
  const tenGodName = TEN_GODS[dayMasterElement][stemElement];

  return {
    name: tenGodName,
    hanja: TEN_GOD_HANJA[tenGodName],
    description: TEN_GOD_DESCRIPTIONS[tenGodName],
    favorable: TEN_GOD_FAVORABLE[tenGodName]
  };
}

export function calculateAllTenGods(
  pillars: Pillar[],
  dayMasterElement: FiveElement,
): TenGodInfo[] {
  return pillars.map(pillar => calculateTenGod(pillar.heavenlyStem, dayMasterElement));
}
