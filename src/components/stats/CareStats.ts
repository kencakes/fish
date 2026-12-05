import { subscribe } from "../../game/state";

import "./careStats.css";

export function CareStats(): HTMLElement {
  const section = document.createElement("section");

  section.className = "care-stats";

  section.innerHTML = `
    <div class="care-stat">

      <div class="care-stat-header">

        <span class="care-stat-label">
          🫧 Cleanliness
        </span>

        <strong class="care-stat-value cleanliness-value">
          100%
        </strong>

      </div>

      <div class="care-stat-track">

        <div
          class="care-stat-fill cleanliness-fill"
        ></div>

      </div>

    </div>

    <div class="care-stat">

      <div class="care-stat-header">

        <span class="care-stat-label">
          🍓 Full tummy
        </span>

        <strong class="care-stat-value fullness-value">
          100%
        </strong>

      </div>

      <div class="care-stat-track">

        <div
          class="care-stat-fill fullness-fill"
        ></div>

      </div>

    </div>
  `;

  const cleanlinessValue =
    section.querySelector<HTMLElement>(
      ".cleanliness-value"
    )!;

  const cleanlinessFill =
    section.querySelector<HTMLElement>(
      ".cleanliness-fill"
    )!;

  const fullnessValue =
    section.querySelector<HTMLElement>(
      ".fullness-value"
    )!;

  const fullnessFill =
    section.querySelector<HTMLElement>(
      ".fullness-fill"
    )!;

  subscribe((state) => {
    const cleanliness = Math.max(
      0,
      Math.min(100, state.cleanliness)
    );

    const fullness = Math.max(
      0,
      Math.min(100, state.fullness)
    );

    cleanlinessValue.textContent =
      `${Math.round(cleanliness)}%`;

    cleanlinessFill.style.width =
      `${cleanliness}%`;

    fullnessValue.textContent =
      `${Math.round(fullness)}%`;

    fullnessFill.style.width =
      `${fullness}%`;
  });

  return section;
}