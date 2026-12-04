import { createElement } from "../../utils/dom";

import "./love.css";

export function Plaque(): HTMLElement {
  const plaque = createElement(
    "section",
    "dedication-plaque"
  );

  plaque.innerHTML = `
    <span class="plaque-heart">♡</span>

    <div class="plaque-heading">
      Dedicated to the love of my life
    </div>

    <p class="plaque-message">
      Of all the oceans, all the seas, and all
      the fish in the world, somehow I found you.
      And you're the most beautiful thing I
      could ever have caught.
    </p>

    <p class="plaque-signature">
      In every ocean, in every lifetime,
      I'd choose you.
    </p>
  `;

  return plaque;
}