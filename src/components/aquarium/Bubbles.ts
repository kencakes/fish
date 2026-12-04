import { createElement } from "../../utils/dom";
import { randomBetween } from "../../utils/random";

export function Bubbles(
  amount: number = 18
): HTMLDivElement {
  const container = createElement(
    "div",
    "ambient-bubbles"
  );

  container.setAttribute("aria-hidden", "true");

  for (let i = 0; i < amount; i++) {
    const bubble = createElement(
      "span",
      "ambient-bubble"
    );

    const size = randomBetween(5, 24);

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    bubble.style.left =
      `${randomBetween(0, 100)}%`;

    bubble.style.animationDuration =
      `${randomBetween(5, 12)}s`;

    bubble.style.animationDelay =
      `${randomBetween(-12, 0)}s`;

    container.append(bubble);
  }

  return container;
}