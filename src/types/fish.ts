import type { OutfitId } from "./outfit";

export interface FishState {
  cleanliness: number;
  fullness: number;

  kisses: number;
  cuddles: number;
  pats: number;

  washes: number;
  feedings: number;
  bedtimes: number;
  compliments: number;
  adorations: number;
  scans: number;

  discoveredReasons: number[];
  currentReason: number | null;
  reasonsRevealed: number;

  oceanSearches: number;

  isSleeping: boolean;

  currentMessage: string;
  currentLoveNote: string;

  currentOutfit: OutfitId | null;
  wornOutfits: OutfitId[];

  fishComparisons: number;
  comparedFish: string[];
}

export interface PermanentStat {
  icon: string;
  label: string;
  value: string;
}

export interface PermanentStatCategory {
  title: string;
  stats: PermanentStat[];
}
