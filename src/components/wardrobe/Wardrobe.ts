import { outfits } from "../../data/outfits";

import {
  equipOutfit,
  removeOutfit,
} from "../../game/wardrobe";

import { subscribe } from "../../game/state";

import { createElement } from "../../utils/dom";

import "./wardrobe.css";

export function Wardrobe(): HTMLElement {
  const section = createElement(
    "section",
    "wardrobe-section"
  );

  section.innerHTML = `
    <div class="eyebrow">
      Only the finest fashion
    </div>

    <h2 class="wardrobe-title">
      His little wardrobe
    </h2>

    <p class="wardrobe-subtitle">
      Dress up the most beautiful fish in the sea.
    </p>

    <div class="wardrobe-grid"></div>

    <p class="wardrobe-message"></p>

    <button class="wardrobe-remove" type="button">
      Remove accessories
    </button>

    <p class="wardrobe-counter"></p>
  `;

  const grid = section.querySelector<HTMLElement>(
    ".wardrobe-grid"
  )!;

  const message = section.querySelector<HTMLElement>(
    ".wardrobe-message"
  )!;

  const counter = section.querySelector<HTMLElement>(
    ".wardrobe-counter"
  )!;

  const removeButton = section.querySelector<HTMLButtonElement>(
    ".wardrobe-remove"
  )!;

  const buttons = outfits.map((outfit) => {
    const button = createElement(
      "button",
      "outfit-button"
    );

    button.type = "button";
    button.dataset.outfit = outfit.id;

    button.append(
      createElement(
        "span",
        "outfit-icon",
        outfit.icon
      ),

      createElement(
        "span",
        "outfit-name",
        outfit.name
      ),

      createElement(
        "span",
        "outfit-description",
        outfit.description
      )
    );

    button.addEventListener("click", () => {
      equipOutfit(outfit.id);
    });

    grid.append(button);

    return button;
  });

  removeButton.addEventListener("click", removeOutfit);

  subscribe((state) => {
    buttons.forEach((button) => {
      const selected =
        button.dataset.outfit === state.currentOutfit;

      button.classList.toggle(
        "outfit-button--selected",
        selected
      );

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });

    const currentOutfit = outfits.find(
      (outfit) => outfit.id === state.currentOutfit
    );

    message.textContent = currentOutfit
      ? currentOutfit.message
      : "Naturally handsome. No accessories needed.";

    counter.textContent =
      `${state.wornOutfits.length} of ${outfits.length} outfits worn`;

    removeButton.disabled = !currentOutfit;
  });

  return section;
}