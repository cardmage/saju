import type { Pillar, GanjiRelationship, GanjiRelationships } from '@saju-app/shared-types';
import {
  STEM_COMBINATIONS,
  BRANCH_TRIPLE_COMBINATIONS,
  BRANCH_SIX_COMBINATIONS,
  BRANCH_CLASHES,
  BRANCH_PUNISHMENTS,
  BRANCH_HARMS,
  BRANCH_BREAKS
} from '../constants/relationships.js';

export function analyzeGanjiRelationships(pillars: Pillar[]): GanjiRelationships {
  const stemStem: GanjiRelationship[] = [];
  const branchBranch: GanjiRelationship[] = [];
  const stemBranch: GanjiRelationship[] = [];

  const pillarNames = ['년주', '월주', '일주', '시주'];

  const allStems = pillars.map((p, i) => ({
    stem: p.heavenlyStem.hanja,
    source: `${pillarNames[i]} 천간`
  }));

  const allBranches = pillars.map((p, i) => ({
    branch: p.earthlyBranch.hanja,
    source: `${pillarNames[i]} 지지`
  }));

  // 천간-천간 관계
  for (let i = 0; i < allStems.length; i++) {
    for (let j = i + 1; j < allStems.length; j++) {
      const combo = findStemCombination(allStems[i].stem, allStems[j].stem);
      if (combo) {
        stemStem.push({
          type: '합',
          source: allStems[i].source,
          target: allStems[j].source,
          description: combo.description,
          severity: 'strong'
        });
      }
    }
  }

  // 지지-지지 관계
  for (let i = 0; i < allBranches.length; i++) {
    for (let j = i + 1; j < allBranches.length; j++) {
      // 충
      const clash = findBranchClash(allBranches[i].branch, allBranches[j].branch);
      if (clash) {
        branchBranch.push({
          type: '충',
          source: allBranches[i].source,
          target: allBranches[j].source,
          description: clash.description,
          severity: 'strong'
        });
      }

      // 합 (육합)
      const combo = findBranchSixCombination(allBranches[i].branch, allBranches[j].branch);
      if (combo) {
        branchBranch.push({
          type: '합',
          source: allBranches[i].source,
          target: allBranches[j].source,
          description: combo.description,
          severity: 'strong'
        });
      }

      // 형
      const punishment = findBranchPunishment(allBranches[i].branch, allBranches[j].branch);
      if (punishment) {
        branchBranch.push({
          type: '형',
          source: allBranches[i].source,
          target: allBranches[j].source,
          description: punishment.description,
          severity: 'medium'
        });
      }

      // 해
      const harm = findBranchHarm(allBranches[i].branch, allBranches[j].branch);
      if (harm) {
        branchBranch.push({
          type: '해',
          source: allBranches[i].source,
          target: allBranches[j].source,
          description: harm.description,
          severity: 'weak'
        });
      }

      // 파
      const break_ = findBranchBreak(allBranches[i].branch, allBranches[j].branch);
      if (break_) {
        branchBranch.push({
          type: '파',
          source: allBranches[i].source,
          target: allBranches[j].source,
          description: break_.description,
          severity: 'weak'
        });
      }
    }
  }

  // 삼합 검사
  const tripleCombos = findTripleCombinations(allBranches.map(b => b.branch));
  tripleCombos.forEach(combo => {
    const sources = allBranches
      .filter(b => combo.branches.includes(b.branch))
      .map(b => b.source)
      .join(', ');
    branchBranch.push({
      type: '합',
      source: '삼합',
      target: sources,
      description: combo.description,
      severity: 'strong'
    });
  });

  return { stemStem, branchBranch, stemBranch };
}

function findStemCombination(stem1: string, stem2: string) {
  return STEM_COMBINATIONS.find(c =>
    (c.stems[0] === stem1 && c.stems[1] === stem2) ||
    (c.stems[1] === stem1 && c.stems[0] === stem2)
  );
}

function findBranchClash(branch1: string, branch2: string) {
  return BRANCH_CLASHES.find(c =>
    (c.branches[0] === branch1 && c.branches[1] === branch2) ||
    (c.branches[1] === branch1 && c.branches[0] === branch2)
  );
}

function findBranchSixCombination(branch1: string, branch2: string) {
  return BRANCH_SIX_COMBINATIONS.find(c =>
    (c.branches[0] === branch1 && c.branches[1] === branch2) ||
    (c.branches[1] === branch1 && c.branches[0] === branch2)
  );
}

function findBranchPunishment(branch1: string, branch2: string) {
  for (const punishment of BRANCH_PUNISHMENTS) {
    if (punishment.branches.length === 3) {
      // 삼형
      if (punishment.branches.includes(branch1) && punishment.branches.includes(branch2)) {
        return punishment;
      }
    } else {
      // 이지 상형
      if ((punishment.branches[0] === branch1 && punishment.branches[1] === branch2) ||
          (punishment.branches[1] === branch1 && punishment.branches[0] === branch2)) {
        return punishment;
      }
    }
  }
  return null;
}

function findBranchHarm(branch1: string, branch2: string) {
  return BRANCH_HARMS.find(c =>
    (c.branches[0] === branch1 && c.branches[1] === branch2) ||
    (c.branches[1] === branch1 && c.branches[0] === branch2)
  );
}

function findBranchBreak(branch1: string, branch2: string) {
  return BRANCH_BREAKS.find(c =>
    (c.branches[0] === branch1 && c.branches[1] === branch2) ||
    (c.branches[1] === branch1 && c.branches[0] === branch2)
  );
}

function findTripleCombinations(branches: string[]) {
  const found: typeof BRANCH_TRIPLE_COMBINATIONS = [];

  for (const triple of BRANCH_TRIPLE_COMBINATIONS) {
    if (triple.branches.every(b => branches.includes(b))) {
      found.push(triple);
    }
  }

  return found;
}
