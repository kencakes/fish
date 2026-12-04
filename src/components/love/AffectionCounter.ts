import { subscribe } from "../../game/state";
import { createElement } from "../../utils/dom";

import "./love.css";

export function AffectionCounter(): HTMLElement {
  const container = createElement(
    "section",
    "affection-counter"
  );

  const kisses = createElement(
    "span",
    "affection-item"
  );

  const cuddles = createElement(
    "span",
    "affection-item"
  );

  const pats = createElement(
    "span",
    "affection-item"
  );

  container.append(
    kisses,
    cuddles,
    pats
  );

  subscribe((state) => {
    kisses.textContent =
      `💋 ${state.kisses} ${state.kisses === 1 ? "kiss" : "kisses"}`;

    cuddles.textContent =
      `💗 ${state.cuddles} ${state.cuddles === 1 ? "cuddle" : "cuddles"}`;

    pats.textContent =
      `🖐️ ${state.pats} ${state.pats === 1 ? "head pat" : "head pats"}`;
  });

  return container;
}