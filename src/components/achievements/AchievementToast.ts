import { createElement } from "../../utils/dom";

import { getState, subscribe } from "../../game/state";

import {
  getAchievementProgress,
} from "../../game/achievements";

import type { Achievement } from "../../types/achievement";

import "./achievements.css";

export function AchievementToast(): HTMLElement {
  const container = createElement(
    "div",
    "achievement-toast-container"
  );

  container.setAttribute("aria-live", "polite");

  const knownAchievements = new Set(
    getAchievementProgress(getState())
      .filter((item) => item.unlocked)
      .map((item) => item.achievement.id)
  );

  function showToast(
    achievement: Achievement
  ): void {
    const toast = createElement(
      "div",
      "achievement-toast"
    );

    const icon = createElement(
      "div",
      "toast-icon",
      achievement.icon
    );

    const content = createElement(
      "div",
      "toast-content"
    );

    content.append(
      createElement(
        "div",
        "toast-eyebrow",
        "Achievement unlocked"
      ),

      createElement(
        "strong",
        "toast-name",
        achievement.name
      ),

      createElement(
        "p",
        "toast-description",
        achievement.description
      )
    );

    toast.append(icon, content);

    container.append(toast);

    window.setTimeout(() => {
      toast.classList.add("achievement-toast--leaving");
    }, 4000);

    window.setTimeout(() => {
      toast.remove();
    }, 4350);
  }

  subscribe((state) => {
    const items = getAchievementProgress(state);

    items.forEach((item) => {
      if (
        item.unlocked &&
        !knownAchievements.has(item.achievement.id)
      ) {
        knownAchievements.add(item.achievement.id);

        showToast(item.achievement);
      }
    });
  });

  return container;
}