import { competitors } from "../data/competitors";
import type { Competitor } from "../types/competitor";

import { getState, updateState } from "./state";
import { playEffect } from "./effects";

export interface ComparisonStat {
  icon: string;
  label: string;
  boyfriendScore: string;
  competitorScore: number;
}

export interface ComparisonResult {
  competitor: Competitor;
  stats: ComparisonStat[];
  boyfriendWins: number;
  competitorWins: number;
  verdict: string;
}

export function completeComparison(
  competitorId: string
): ComparisonResult | undefined {
  const competitor = competitors.find(
    (fish) => fish.id === competitorId
  );

  if (!competitor) return;

  const state = getState();

  const comparedFish = [
    ...new Set([
      ...state.comparedFish,
      competitorId,
    ]),
  ];

  const stats: ComparisonStat[] =
    competitors.map((trait, index) => {
      const isSpecialty =
        trait.id === competitor.id;

      const competitorIndex =
        competitors.indexOf(competitor);

      const secondaryScore =
        (35 + ((index * 17 + competitorIndex * 13) % 55)) / 10;

      return {
        icon: trait.icon,
        label: trait.trait,
        boyfriendScore: "∞",
        competitorScore: isSpecialty
          ? competitor.score
          : secondaryScore,
      };
    });

  updateState({
    fishComparisons: state.fishComparisons + 1,
    comparedFish,

    currentMessage:
      `Confirmed: my handsome boy wins again! ♡`,
  });

  playEffect("sparkles");
  playEffect("hearts");

  return {
    competitor,
    stats,
    boyfriendWins: competitors.length,
    competitorWins: 0,
    verdict: competitor.verdict,
  };
}

export function getComparedFish(): Competitor[] {
  const state = getState();

  return competitors.filter(
    (fish) => state.comparedFish.includes(fish.id)
  );
}

export function hasComparedEveryFish(): boolean {
  return competitors.every((fish) =>
    getState().comparedFish.includes(fish.id)
  );
}