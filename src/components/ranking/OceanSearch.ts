import { createElement } from "../../utils/dom";

import { subscribe } from "../../game/state";
import { completeOceanSearch } from "../../game/ranking";

import { oceanLocations } from "../../data/oceanSearch";

import "./ranking.css";

export function OceanSearch(): HTMLElement {
  const section = createElement(
    "section",
    "ocean-search"
  );

  section.innerHTML = `
    <div class="eyebrow">
      Global ocean search system™
    </div>

    <h2 class="ocean-search-title">
      Is there a better fish?
    </h2>

    <p class="ocean-search-subtitle">
      Searching every ocean for possible competition.
    </p>

    <div class="ocean-radar" aria-hidden="true">
      <span class="radar-fish radar-fish-1">🐟</span>
      <span class="radar-fish radar-fish-2">🐠</span>
      <span class="radar-fish radar-fish-3">🐟</span>
      <span class="radar-fish radar-fish-4">🐡</span>
      <span class="radar-fish radar-fish-5">🐟</span>

      <span class="radar-heart">♡</span>
    </div>

    <div class="ocean-search-screen">
      <h3 class="ocean-search-result">
        Awaiting search
      </h3>

      <p class="ocean-search-status" aria-live="polite">
        Could there possibly be a more handsome,
        lovable fish?
      </p>

      <div class="ocean-search-track">
        <div class="ocean-search-progress"></div>
      </div>

      <div class="ocean-search-log"></div>

      <p class="ocean-search-verdict" hidden></p>
    </div>

    <button
      class="ocean-search-button"
      type="button"
    >
      🌊 Search all seven seas
    </button>

    <p class="ocean-search-counter"></p>
  `;

  const radar =
    section.querySelector<HTMLElement>(
      ".ocean-radar"
    )!;

  const result =
    section.querySelector<HTMLElement>(
      ".ocean-search-result"
    )!;

  const status =
    section.querySelector<HTMLElement>(
      ".ocean-search-status"
    )!;

  const progress =
    section.querySelector<HTMLElement>(
      ".ocean-search-progress"
    )!;

  const log =
    section.querySelector<HTMLElement>(
      ".ocean-search-log"
    )!;

  const verdict =
    section.querySelector<HTMLElement>(
      ".ocean-search-verdict"
    )!;

  const button =
    section.querySelector<HTMLButtonElement>(
      ".ocean-search-button"
    )!;

  const counter =
    section.querySelector<HTMLElement>(
      ".ocean-search-counter"
    )!;

  button.addEventListener("click", () => {
    button.disabled = true;

    button.textContent = "Searching the oceans...";

    radar.classList.add("ocean-radar--active");

    result.textContent = "Searching...";

    status.textContent =
      "Looking for possible competition.";

    progress.style.width = "0%";

    log.replaceChildren();

    verdict.hidden = true;

    let index = 0;

    const interval = window.setInterval(() => {
      if (index < oceanLocations.length) {
        const location = oceanLocations[index]!;

        const entry = createElement(
          "div",
          "ocean-search-entry",
          `✓ ${location}: No better fish found.`
        );

        log.append(entry);

        index++;

        progress.style.width =
          `${(index / oceanLocations.length) * 100}%`;

        return;
      }

      window.clearInterval(interval);

      radar.classList.remove("ocean-radar--active");

      result.textContent = "Zero better fish found";

      status.textContent =
        "Search complete. Your boyfriend remains the undisputed number one.";

      verdict.textContent = completeOceanSearch();

      verdict.hidden = false;

      button.disabled = false;
      button.textContent = "♡ Search again";
    }, 550);
  });

  subscribe((state) => {
    counter.textContent =
      `Completed searches: ${state.oceanSearches}`;
  });

  return section;
}