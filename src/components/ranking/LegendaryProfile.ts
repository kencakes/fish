import fishImage from "../../assets/images/fish.png";

import {
  competitors,
} from "../../data/competitors";

import { createElement } from "../../utils/dom";

import "./comparison.css";

export function LegendaryProfile(): HTMLElement {
  const section = createElement(
    "section",
    "legendary-profile"
  );

  section.innerHTML = `
    <div class="legendary-profile-crown">
      👑
    </div>

    <div class="eyebrow">
      Legendary character · 1 of 1
    </div>

    <h2 class="legendary-profile-title">
      My dream fish
    </h2>

    <div class="legendary-profile-portrait">

      <span class="comparison-sparkle sparkle-a">
        ✧
      </span>

      <img
        class="legendary-profile-image"
        alt="My legendary boyfriend fish"
      />

      <span class="comparison-sparkle sparkle-b">
        ✦
      </span>

    </div>

    <div class="legendary-profile-grid"></div>

    <div class="legendary-profile-details">

      <div class="legendary-profile-detail">
        <span>Character rarity</span>
        <strong>One in infinity</strong>
      </div>

      <div class="legendary-profile-detail">
        <span>Overall rating</span>
        <strong>Beyond measurable</strong>
      </div>

      <div class="legendary-profile-detail">
        <span>Maximum level</span>
        <strong>Exceeded</strong>
      </div>

      <div class="legendary-profile-detail">
        <span>Replacement available</span>
        <strong>Never</strong>
      </div>

      <div class="legendary-profile-detail">
        <span>My choice</span>
        <strong>Always you</strong>
      </div>

    </div>

    <p class="legendary-profile-dedication">
      My gym bro, my gamer, my genius,
      my gentleman, my handsome boy,
      my sexy boy, my sweetheart
      and my future husband.
      All in one beautiful fish.
    </p>
  `;

  const image =
    section.querySelector<HTMLImageElement>(
      ".legendary-profile-image"
    )!;

  image.src = fishImage;

  image.draggable = false;

  const grid =
    section.querySelector<HTMLElement>(
      ".legendary-profile-grid"
    )!;

  competitors.forEach((trait) => {
    const card = createElement(
      "article",
      "legendary-stat"
    );

    const heading = createElement(
      "div",
      "legendary-stat-heading"
    );

    const icon = createElement(
      "span",
      "legendary-stat-icon",
      trait.icon
    );

    const label = createElement(
      "span",
      "legendary-stat-label",
      trait.trait
    );

    heading.append(icon, label);

    const rating = createElement(
      "div",
      "legendary-stat-rating",
      "∞ / 10"
    );

    const track = createElement(
      "div",
      "legendary-stat-track"
    );

    const fill = createElement(
      "div",
      "legendary-stat-fill"
    );

    track.append(fill);

    const description = createElement(
      "p",
      "legendary-stat-description",
      trait.profileValue
    );

    card.append(
      heading,
      rating,
      track,
      description
    );

    grid.append(card);
  });

  return section;
}