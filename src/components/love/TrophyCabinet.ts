import {
  trophies,
  type Trophy,
} from "../../data/trophies";

import { createElement } from "../../utils/dom";

import { playEffect } from "../../game/effects";
import { updateState } from "../../game/state";

import "./trophies.css";

export function TrophyCabinet(): HTMLElement {
  const section = createElement(
    "section",
    "trophy-cabinet"
  );

  section.innerHTML = `
    <div class="trophy-cabinet-crown">
      ♔
    </div>

    <div class="eyebrow">
      The Royal Hall of Fish Excellence
    </div>

    <h2 class="trophy-cabinet-title">
      His hall of fame
    </h2>

    <p class="trophy-cabinet-subtitle">
      A collection of honours for the most
      extraordinary boy.
    </p>

    <div class="trophy-display">
      <div class="trophy-grid"></div>
    </div>

    <div class="trophy-details" aria-live="polite">

      <div class="trophy-details-icon"></div>

      <div class="trophy-details-rank"></div>

      <h3 class="trophy-details-name"></h3>

      <p class="trophy-details-message"></p>

      <div class="trophy-details-divider"></div>

      <p class="trophy-details-validity">
        Awarded with love · Valid for eternity
      </p>

    </div>

    <p class="trophy-cabinet-counter"></p>

    <div class="trophy-cabinet-track">
      <div class="trophy-cabinet-fill"></div>
    </div>

    <p class="trophy-cabinet-footer">
      You don't have to earn these awards,
      sweetheart. They're already yours.
    </p>
  `;

  const grid =
    section.querySelector<HTMLElement>(
      ".trophy-grid"
    )!;

  const details =
    section.querySelector<HTMLElement>(
      ".trophy-details"
    )!;

  const detailsIcon =
    section.querySelector<HTMLElement>(
      ".trophy-details-icon"
    )!;

  const detailsRank =
    section.querySelector<HTMLElement>(
      ".trophy-details-rank"
    )!;

  const detailsName =
    section.querySelector<HTMLElement>(
      ".trophy-details-name"
    )!;

  const detailsMessage =
    section.querySelector<HTMLElement>(
      ".trophy-details-message"
    )!;

  const counter =
    section.querySelector<HTMLElement>(
      ".trophy-cabinet-counter"
    )!;

  const buttons: HTMLButtonElement[] = [];

  let animationTimeout: number | undefined;

  function selectTrophy(
    trophy: Trophy,
    animate: boolean = true
  ): void {
    detailsIcon.textContent = trophy.icon;
    detailsRank.textContent = trophy.rank;
    detailsName.textContent = trophy.name;
    detailsMessage.textContent = trophy.message;

    buttons.forEach((button) => {
      const selected =
        button.dataset.trophy === trophy.id;

      button.classList.toggle(
        "trophy-button--selected",
        selected
      );

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });

    if (animate) {
      window.clearTimeout(animationTimeout);

      details.classList.remove(
        "trophy-details--revealed"
      );

      void details.offsetWidth;

      details.classList.add(
        "trophy-details--revealed"
      );

      updateState({
        currentMessage:
          `Officially awarded: ${trophy.name}! ♡`,
      });

      playEffect("sparkles");

      animationTimeout = window.setTimeout(() => {
        details.classList.remove(
          "trophy-details--revealed"
        );
      }, 600);
    }
  }

  trophies.forEach((trophy) => {
    const button = createElement(
      "button",
      "trophy-button"
    );

    button.type = "button";
    button.dataset.trophy = trophy.id;

    button.setAttribute(
      "aria-pressed",
      "false"
    );

    const icon = createElement(
      "span",
      "trophy-icon",
      trophy.icon
    );

    icon.setAttribute("aria-hidden", "true");

    const pedestal = createElement(
      "div",
      "trophy-pedestal"
    );

    pedestal.innerHTML = `
      <div class="trophy-pedestal-top"></div>

      <div class="trophy-pedestal-base">
        <span class="trophy-pedestal-plaque">
          ♡
        </span>
      </div>
    `;

    pedestal.setAttribute(
      "aria-hidden",
      "true"
    );

    const name = createElement(
      "span",
      "trophy-name",
      trophy.name
    );

    const awarded = createElement(
      "span",
      "trophy-awarded",
      "✓ Awarded"
    );

    button.append(
      icon,
      pedestal,
      name,
      awarded
    );

    button.addEventListener("click", () => {
      selectTrophy(trophy);
    });

    buttons.push(button);

    grid.append(button);
  });

  counter.textContent =
    `${trophies.length} / ${trophies.length} permanent honours awarded`;

  // Display the first trophy by default,
  // without triggering particle effects.

  const firstTrophy = trophies[0];

  if (firstTrophy) {
    selectTrophy(firstTrophy, false);
  }

  return section;
}