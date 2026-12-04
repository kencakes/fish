import fishImage from "../../assets/images/fish.png";

import { competitors } from "../../data/competitors";

import type {
  Competitor,
} from "../../types/competitor";

import {
  completeComparison,
  hasComparedEveryFish,
  type ComparisonResult,
} from "../../game/comparison";

import {
  getState,
  subscribe,
} from "../../game/state";

import {
  getCompetitorImage,
} from "../../utils/competitorImages";

import { createElement } from "../../utils/dom";

import "./comparison.css";

export function FishComparison(): HTMLElement {
  const section = createElement(
    "section",
    "fish-comparison"
  );

  section.innerHTML = `
    <div class="eyebrow">
      The Royal Ocean Championship
    </div>

    <h2 class="comparison-title">
      The Complete Package
    </h2>

    <p class="comparison-subtitle">
      There may be plenty of fish in the sea.
      But there is only one of you.
    </p>

    <div class="comparison-arena">

      <div class="comparison-character champion-card">

        <div class="comparison-character-icon">
          👑
        </div>

        <div class="comparison-character-label">
          Reigning champion
        </div>

        <div class="comparison-portrait champion-portrait">

          <span class="comparison-sparkle sparkle-a">
            ✧
          </span>

          <img
            class="comparison-champion-image"
            alt="My handsome boyfriend fish"
          />

          <span class="comparison-sparkle sparkle-b">
            ✦
          </span>

        </div>

        <h3 class="comparison-character-name">
          My handsome boy
        </h3>

        <p class="comparison-rarity">
          Legendary rarity
        </p>

        <div class="comparison-rating">
          ∞ / 10
        </div>

        <div class="comparison-specialty">
          All 20 qualities included
        </div>

      </div>

      <div class="comparison-versus">
        VS
      </div>

      <div class="comparison-character challenger-card">

        <div class="comparison-character-icon challenger-icon">
        </div>

        <div class="comparison-character-label">
          The challenger
        </div>

        <div class="comparison-portrait challenger-portrait">

          <img
            class="comparison-challenger-image"
            alt=""
            hidden
          />

          <div class="challenger-fallback">

            <span class="challenger-fallback-fish">
              🐟
            </span>

            <span class="challenger-fallback-accessory">
            </span>

          </div>

        </div>

        <h3 class="comparison-character-name challenger-name">
        </h3>

        <p class="comparison-rarity">
          Specialist rarity
        </p>

        <div class="comparison-rating challenger-rating">
        </div>

        <div class="comparison-specialty challenger-specialty">
        </div>

      </div>

    </div>

    <p class="challenger-description"></p>

    <h3 class="challenger-selection-title">
      Choose a challenger
    </h3>

    <div class="challenger-grid"></div>

    <button
      class="comparison-start-button"
      type="button"
    >
      ⚔️ Compare these two fish
    </button>

    <div class="comparison-analysis" hidden>

      <div class="comparison-analysis-icon">
        🔎
      </div>

      <p class="comparison-analysis-status">
        Analysing both fish...
      </p>

      <div class="comparison-analysis-track">

        <div class="comparison-analysis-fill">
        </div>

      </div>

    </div>

    <div class="comparison-results" hidden>

      <h3 class="comparison-results-title">
        The results are in...
      </h3>

      <div class="comparison-legend">

        <span>
          <i class="legend-dot legend-gold"></i>
          My boyfriend
        </span>

        <span>
          <i class="legend-dot legend-blue"></i>
          Other fish
        </span>

      </div>

      <div class="comparison-statistics"></div>

      <button
        class="comparison-expand-button"
        type="button"
        aria-expanded="false"
      >
        View all 20 statistics
      </button>

    </div>

    <div class="comparison-winner" hidden>

      <div class="comparison-winner-confetti"></div>

      <div class="comparison-winner-icon">
        🏆
      </div>

      <div class="comparison-winner-eyebrow">
        Winner of every category
      </div>

      <h3 class="comparison-winner-name">
        My beloved boyfriend
      </h3>

      <div class="comparison-final-score">
        20 — 0
      </div>

      <p class="comparison-winner-caption">
        The complete package
      </p>

      <div class="comparison-winner-divider"></div>

      <p class="comparison-verdict"></p>

      <p class="comparison-winner-question">
        Why would I ever want another fish
        when I already have my dream fish?
      </p>

      <p class="comparison-competition-status">
        Competition status: nonexistent.
      </p>

    </div>

    <button
      class="comparison-next-button"
      type="button"
      hidden
    >
      Choose another challenger
    </button>

    <div class="comparison-progress-heading">

      <span>Challengers compared</span>

      <strong class="comparison-counter"></strong>

    </div>

    <div class="comparison-progress-track">
      <div class="comparison-progress-fill"></div>
    </div>

    <p class="comparison-total-counter"></p>

    <div class="comparison-final-dedication" hidden>

      <div class="dedication-icon">
        💌
      </div>

      <div class="eyebrow">
        Twenty challengers. One choice.
      </div>

      <h3>
        Everything I could ever want
      </h3>

      <p>
        My handsome boy. My gym bro.
        My gamer. My genius. My gentleman.
        My music lover. My romantic boy.
        My sexy boy. My sweetheart.
        My future husband.
      </p>

      <div class="comparison-winner-divider"></div>

      <p>
        You possess so many qualities that
        I absolutely adore. But even if another
        man possessed every single one of them,
        I would still choose you.
      </p>

      <p>
        Because I didn't fall in love with a
        collection of qualities. I fell in love
        with you. Your face, your mind, your
        heart, your personality, your little
        habits, your imperfections and everything
        that makes you who you are.
      </p>

      <strong>
        I don't want another version of you.
        I want you.
      </strong>

      <div class="dedication-heart">
        ♡
      </div>

      <p class="dedication-signature">
        My best fish. My favourite boy. Always.
      </p>

    </div>

    <p class="comparison-footer">
      Scientifically questionable.
      Romantically indisputable.
      Certified by your extremely biased,
      extremely in-love girlfriend.
    </p>
  `;

  // Helper for selecting elements.

  function find<T extends HTMLElement>(
    selector: string
  ): T {
    return section.querySelector<T>(selector)!;
  }

  const championImage =
    find<HTMLImageElement>(
      ".comparison-champion-image"
    );

  championImage.src = fishImage;

  championImage.draggable = false;

  const challengerImage =
    find<HTMLImageElement>(
      ".comparison-challenger-image"
    );

  const fallback =
    find(".challenger-fallback");

  const fallbackAccessory =
    find(".challenger-fallback-accessory");

  const challengerIcon =
    find(".challenger-icon");

  const challengerName =
    find(".challenger-name");

  const challengerRating =
    find(".challenger-rating");

  const challengerSpecialty =
    find(".challenger-specialty");

  const description =
    find(".challenger-description");

  const grid =
    find(".challenger-grid");

  const startButton =
    find<HTMLButtonElement>(
      ".comparison-start-button"
    );

  const analysis =
    find(".comparison-analysis");

  const analysisStatus =
    find(".comparison-analysis-status");

  const analysisFill =
    find(".comparison-analysis-fill");

  const results =
    find(".comparison-results");

  const statistics =
    find(".comparison-statistics");

  const expandButton =
    find<HTMLButtonElement>(
      ".comparison-expand-button"
    );

  const winner =
    find(".comparison-winner");

  const verdict =
    find(".comparison-verdict");

  const nextButton =
    find<HTMLButtonElement>(
      ".comparison-next-button"
    );

  const counter =
    find(".comparison-counter");

  const totalCounter =
    find(".comparison-total-counter");

  const progress =
    find(".comparison-progress-fill");

  const dedication =
    find(".comparison-final-dedication");

  const confetti =
    find(".comparison-winner-confetti");

  const buttons: HTMLButtonElement[] = [];

  let selected = competitors[0]!;

  let currentResult:
    ComparisonResult | undefined;

  let expanded = false;

  let comparing = false;

  // Update the currently selected challenger.

  function selectCompetitor(
    competitor: Competitor
  ): void {
    if (comparing) return;

    selected = competitor;

    currentResult = undefined;
    expanded = false;

    results.hidden = true;
    winner.hidden = true;
    nextButton.hidden = true;
    analysis.hidden = true;

    confetti.replaceChildren();

    challengerIcon.textContent =
      competitor.icon;

    challengerName.textContent =
      competitor.name;

    challengerRating.textContent =
      `${competitor.score.toFixed(1)} / 10`;

    challengerSpecialty.textContent =
      `Speciality: ${competitor.specialty}`;

    description.textContent =
      competitor.description;

    fallbackAccessory.textContent =
      competitor.icon;

    const image =
      getCompetitorImage(competitor.id);

    if (image) {
      challengerImage.src = image;
      challengerImage.alt = competitor.name;

      challengerImage.hidden = false;
      fallback.hidden = true;
    } else {
      challengerImage.removeAttribute("src");

      challengerImage.hidden = true;
      fallback.hidden = false;
    }

    buttons.forEach((button) => {
      const active =
        button.dataset.competitor ===
        competitor.id;

      button.classList.toggle(
        "challenger-button--selected",
        active
      );

      button.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    startButton.textContent =
      "⚔️ Compare these two fish";
  }

  // Create all 20 selectable challengers.

  competitors.forEach((competitor) => {
    const button = createElement(
      "button",
      "challenger-button"
    );

    button.type = "button";

    button.dataset.competitor =
      competitor.id;

    button.setAttribute(
      "aria-pressed",
      "false"
    );

    const icon = createElement(
      "span",
      "challenger-button-icon",
      competitor.icon
    );

    icon.setAttribute(
      "aria-hidden",
      "true"
    );

    const label = createElement(
      "span",
      "challenger-button-name",
      competitor.name.replace(/ Fish$/, "")
    );

    const check = createElement(
      "span",
      "challenger-compared-check",
      "✓"
    );

    check.hidden = true;

    check.setAttribute(
      "aria-label",
      "Previously compared"
    );

    button.append(
      icon,
      label,
      check
    );

    button.addEventListener("click", () => {
      selectCompetitor(competitor);
    });

    buttons.push(button);

    grid.append(button);
  });

  // Render the comparison statistics.

  function renderStatistics(): void {
    if (!currentResult) return;

    statistics.replaceChildren();

    const allStats = currentResult.stats;

    const specialtyStat = allStats.find(
      (stat) => stat.label === selected.trait
    );

    const remaining = allStats.filter(
      (stat) => stat !== specialtyStat
    );

    const orderedStats = specialtyStat
      ? [specialtyStat, ...remaining]
      : allStats;

    const visibleStats = expanded
      ? orderedStats
      : orderedStats.slice(0, 5);

    visibleStats.forEach((stat, index) => {
      const row = createElement(
        "div",
        "comparison-stat"
      );

      row.style.animationDelay =
        `${index * 40}ms`;

      const heading = createElement(
        "div",
        "comparison-stat-heading"
      );

      const label = createElement(
        "span",
        "comparison-stat-label",
        `${stat.icon} ${stat.label}`
      );

      const status = createElement(
        "span",
        "comparison-stat-status",
        "You win ♡"
      );

      heading.append(label, status);

      // Boyfriend's golden progress bar.

      const championRow = createElement(
        "div",
        "comparison-bar-row"
      );

      const championTrack = createElement(
        "div",
        "comparison-bar-track"
      );

      const championFill = createElement(
        "div",
        "comparison-bar-fill comparison-bar-fill--gold"
      );

      championFill.style.setProperty(
        "--bar-width",
        "100%"
      );

      const championValue = createElement(
        "span",
        "comparison-bar-value champion-value",
        "∞"
      );

      championTrack.append(championFill);

      championRow.append(
        championTrack,
        championValue
      );

      // Challenger's turquoise progress bar.

      const rivalRow = createElement(
        "div",
        "comparison-bar-row"
      );

      const rivalTrack = createElement(
        "div",
        "comparison-bar-track comparison-bar-track--blue"
      );

      const rivalFill = createElement(
        "div",
        "comparison-bar-fill comparison-bar-fill--blue"
      );

      rivalFill.style.setProperty(
        "--bar-width",
        `${stat.competitorScore * 10}%`
      );

      const rivalValue = createElement(
        "span",
        "comparison-bar-value rival-value",
        stat.competitorScore.toFixed(1)
      );

      rivalTrack.append(rivalFill);

      rivalRow.append(
        rivalTrack,
        rivalValue
      );

      row.append(
        heading,
        championRow,
        rivalRow
      );

      statistics.append(row);
    });

    expandButton.textContent = expanded
      ? "Show fewer statistics"
      : `View all ${competitors.length} statistics`;

    expandButton.setAttribute(
      "aria-expanded",
      String(expanded)
    );
  }

  expandButton.addEventListener("click", () => {
    expanded = !expanded;
    renderStatistics();
  });

  // Golden confetti within the winner card.

  function celebrate(): void {
    confetti.replaceChildren();

    const symbols = [
      "✦",
      "✧",
      "♡",
      "✨",
      "💗",
    ];

    for (let i = 0; i < 24; i++) {
      const particle = createElement(
        "span",
        "comparison-confetti-piece",
        symbols[i % symbols.length]!
      );

      particle.style.left =
        `${Math.random() * 100}%`;

      particle.style.animationDelay =
        `${Math.random() * 0.6}s`;

      particle.style.fontSize =
        `${12 + Math.random() * 14}px`;

      confetti.append(particle);
    }

    window.setTimeout(() => {
      confetti.replaceChildren();
    }, 3000);
  }

  // Animated comparison sequence.

  startButton.addEventListener("click", () => {
    if (comparing) return;

    comparing = true;

    startButton.disabled = true;

    buttons.forEach((button) => {
      button.disabled = true;
    });

    results.hidden = true;
    winner.hidden = true;
    nextButton.hidden = true;

    analysis.hidden = false;
    analysisFill.style.width = "0%";

    startButton.textContent =
      "Analysing both fish...";

    const stages = [
      "Examining handsomeness...",
      "Analysing intelligence...",
      "Measuring emotional depth...",
      "Evaluating husband material...",
      "Checking compatibility...",
      "Calculating irreplaceability...",
      "Confirming the winner...",
    ];

    let index = 0;

    analysisStatus.textContent = stages[0]!;

    const interval = window.setInterval(() => {
      if (index < stages.length) {
        analysisStatus.textContent =
          stages[index]!;

        index++;

        analysisFill.style.width =
          `${(index / stages.length) * 100}%`;

        return;
      }

      window.clearInterval(interval);

      currentResult =
        completeComparison(selected.id);

      analysis.hidden = true;

      comparing = false;

      startButton.disabled = false;

      buttons.forEach((button) => {
        button.disabled = false;
      });

      startButton.textContent =
        "♡ Compare again";

      if (!currentResult) return;

      expanded = false;

      results.hidden = false;

      renderStatistics();

      winner.hidden = false;

      verdict.textContent =
        currentResult.verdict;

      nextButton.hidden = false;

      winner.classList.remove(
        "comparison-winner--revealed"
      );

      void winner.offsetWidth;

      winner.classList.add(
        "comparison-winner--revealed"
      );

      celebrate();
    }, 350);
  });

  // Select another challenger.

  nextButton.addEventListener("click", () => {
    const state = getState();

    const next = competitors.find(
      (fish) =>
        !state.comparedFish.includes(fish.id)
    );

    if (next) {
      selectCompetitor(next);
    } else {
      const currentIndex =
        competitors.indexOf(selected);

      const nextIndex =
        (currentIndex + 1) %
        competitors.length;

      selectCompetitor(
        competitors[nextIndex]!
      );
    }
  });

  // Restore saved comparison progress.

  subscribe((state) => {
    const count = competitors.filter(
      (fish) =>
        state.comparedFish.includes(fish.id)
    ).length;

    counter.textContent =
      `${count}/${competitors.length}`;

    totalCounter.textContent =
      `Total comparisons completed: ${state.fishComparisons}`;

    progress.style.width =
      `${(count / competitors.length) * 100}%`;

    buttons.forEach((button) => {
      const check =
        button.querySelector<HTMLElement>(
          ".challenger-compared-check"
        );

      if (!check) return;

      check.hidden =
        !state.comparedFish.includes(
          button.dataset.competitor ?? ""
        );
    });

    dedication.hidden =
      !hasComparedEveryFish();
  });

  selectCompetitor(selected);

  return section;
}