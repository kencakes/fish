import type { FishState } from "./fish";

export type AchievementCategory =
  | "Affection"
  | "Care"
  | "Beauty and fashion"
  | "Milestones of love";

export interface Achievement {
  id: string;
  icon: string;
  name: string;
  description: string;

  category: AchievementCategory;

  target: number;

  getProgress: (
    state: Readonly<FishState>
  ) => number;
}

export interface AchievementProgress {
  achievement: Achievement;
  progress: number;
  percentage: number;
  unlocked: boolean;
}