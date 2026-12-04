import type { FishState } from "../types/fish";

import type {
  AchievementProgress,
} from "../types/achievement";

import { achievements } from "../data/achievements";

export function getAchievementProgress(
  state: Readonly<FishState>
): AchievementProgress[] {
  return achievements.map((achievement) => {
    const progress = achievement.getProgress(state);

    const percentage = Math.min(
      100,
      (progress / achievement.target) * 100
    );

    return {
      achievement,
      progress,
      percentage,
      unlocked: progress >= achievement.target,
    };
  });
}