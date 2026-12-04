export interface FishState {
  cleanliness: number;
  fullness: number;

  kisses: number;
  cuddles: number;
  pats: number;

  isSleeping: boolean;

  currentMessage: string;
  currentLoveNote: string;
}

export interface PermanentStat {
  icon: string;
  label: string;
  value: string;
}