import { createElement } from "../../utils/dom";

import { subscribe } from "../../game/state";

import { getAchievementProgress } from "../../game/achievements";

import type {
  AchievementCategory,
  AchievementProgress,
} from "../../types/achievement";

import "./achievements.css";

const categories: AchievementCategory[] = [
  "Affection",
  "Care",
  "Beauty and fashion",
  "Milestones of love",
];

function AchievementCard(
  item: AchievementProgress
): HTMLElement {
  const { achievement, progress, percentage, unlocked } =
    item;

  const card = createElement(
    "div",
    "achievement-card"
  );

  card.classList.toggle(
    "achievement-card--unlocked",
    unlocked
  );

  const icon = createElement(
    "div",
    "achievement-icon",
    achievement.icon
  );

  const content = createElement(
    "div",
    "achievement-content"
  );

  const name = createElement(
    "h4",
    "achievement-name",
    achievement.name
  );

  const description = createElement(
    "p",
    "achievement-description",
    achievement.description
  );

  const track = createElement(
    "div",
    "achievement-track"
  );

  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-label", achievement.name);
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute(
    "aria-valuemax",
    String(achievement.target)
  );
  track.setAttribute(
    "aria-valuenow",
    String(Math.min(progress, achievement.target))
  );

  const fill = createElement(
    "div",
    "achievement-fill"
  );

  fill.style.width = `${percentage}%`;

  track.append(fill);

  content.append(
    name,
    description,
    track
  );

  const status = createElement(
    "div",
    "achievement-status",
    unlocked
      ? "✓"
      : `${progress.toLocaleString()}/${achievement.target.toLocaleString()}`
  );

  if (unlocked) {
    status.setAttribute("aria-label", "Unlocked");
  }

  card.append(
    icon,
    content,
    status
  );

  return card;
}

export function Achievements(): HTMLElement {
  const section = createElement(
    "section",
    "achievements-section"
  );

  section.innerHTML = `
    <div class="achievements-trophy">🏆</div>

    <div class="eyebrow">
      Little milestones of love
    </div>

    <h2 class="achievements-title">
      Our romantic achievements
    </h2>

    <p class="achievements-counter"></p>

    <div class="achievements-overall-track">
      <div class="achievements-overall-fill"></div>
    </div>

    <div class="achievements-list"></div>

    <p class="achievements-footer">
      Every little act of love counts.
    </p>
  `;

  const counter = section.querySelector<HTMLElement>(
    ".achievements-counter"
  )!;

  const overallFill = section.querySelector<HTMLElement>(
    ".achievements-overall-fill"
  )!;

  const list = section.querySelector<HTMLElement>(
    ".achievements-list"
  )!;

  subscribe((state) => {
    const items = getAchievementProgress(state);

    const unlocked = items.filter(
      (item) => item.unlocked
    ).length;

    counter.textContent =
      `${unlocked} of ${items.length} achievements unlocked`;

    overallFill.style.width =
      `${(unlocked / items.length) * 100}%`;

    list.replaceChildren();

    categories.forEach((category) => {
      const group = createElement(
        "div",
        "achievement-group"
      );

      group.append(
        createElement(
          "h3",
          "achievement-category",
          category
        )
      );

      items
        .filter(
          (item) =>
            item.achievement.category === category
        )
        .forEach((item) => {
          group.append(
            AchievementCard(item)
          );
        });

      list.append(group);
    });
  });

  return section;
}