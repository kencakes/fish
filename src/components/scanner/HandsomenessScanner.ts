import { createElement } from "../../utils/dom";

import { completeScan } from "../../game/scanner";
import { subscribe } from "../../game/state";

import { scannerMetrics } from "../../data/scannerResults";

import "./scanner.css";

export function HandsomenessScanner(): HTMLElement {
  const section = createElement(
    "section",
    "scanner-section"
  );

  section.innerHTML = `
    <div class="eyebrow">
      Scientifically questionable technology
    </div>

    <h2 class="scanner-title">
      Handsomeness scanner
    </h2>

    <p class="scanner-subtitle">
      Advanced boyfriend beauty detection system™
    </p>

    <div class="scanner-screen">
      <div class="scanner-symbol">✧</div>

      <div class="scanner-result">
        Ready to scan
      </div>

      <p class="scanner-verdict" aria-live="polite">
        Awaiting the world's most handsome subject.
      </p>

      <div class="scanner-track">
        <div class="scanner-progress"></div>
      </div>

      <div class="scanner-metrics" hidden></div>
    </div>

    <button class="scanner-button" type="button">
      ✨ Scan handsomeness
    </button>

    <p class="scanner-counter"></p>
  `;

  const result = section.querySelector<HTMLElement>(
    ".scanner-result"
  )!;

  const verdict = section.querySelector<HTMLElement>(
    ".scanner-verdict"
  )!;

  const progressBar = section.querySelector<HTMLElement>(
    ".scanner-progress"
  )!;

  const metrics = section.querySelector<HTMLElement>(
    ".scanner-metrics"
  )!;

  const button = section.querySelector<HTMLButtonElement>(
    ".scanner-button"
  )!;

  const counter = section.querySelector<HTMLElement>(
    ".scanner-counter"
  )!;

  scannerMetrics.forEach((metric) => {
    const row = createElement("div", "scanner-metric");

    row.append(
      createElement("span", "", metric.label),
      createElement("strong", "", metric.value)
    );

    metrics.append(row);
  });

  button.addEventListener("click", () => {
    button.disabled = true;

    button.textContent = "Analysing handsomeness...";

    result.textContent = "Scanning...";

    verdict.textContent =
      "Checking every handsome little detail.";

    metrics.hidden = true;

    progressBar.style.width = "0%";

    const aquarium = document.querySelector(".aquarium");

    aquarium?.classList.add("aquarium--scanning");

    let progress = 0;

    const interval = window.setInterval(() => {
      progress += 5;

      progressBar.style.width = `${progress}%`;

      if (progress >= 100) {
        window.clearInterval(interval);

        aquarium?.classList.remove(
          "aquarium--scanning"
        );

        result.textContent = "∞% Handsome";

        verdict.textContent = completeScan();

        metrics.hidden = false;

        button.disabled = false;
        button.textContent = "✨ Scan again";
      }
    }, 100);
  });

  subscribe((state) => {
    counter.textContent =
      `Completed scans: ${state.scans}`;
  });

  return section;
}