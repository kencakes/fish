import type { EffectType } from "../../types/actions";

import { subscribeToEffects } from "../../game/effects";
import { createElement } from "../../utils/dom";
import { randomBetween } from "../../utils/random";

const particles: Record<EffectType, string[]> = {
  hearts: ["💗", "💕", "🤗", "💖"],
  bubbles: ["🫧", "🫧", "○"],
  sparkles: ["✨", "✧", "✦"],
  kisses: ["💋", "💗"],
  food: ["🍆", "🥖", "🍨"],
  pets: ["🤍", "♡", "🩷", "✧"],
  sleep: ["💤", "🌙", "✧"],
  sunshine: ["☀️", "✨"],
};

export function ParticleEffects(): HTMLDivElement {
  const container = createElement(
    "div",
    "particle-effects"
  );

  container.setAttribute("aria-hidden", "true");

  subscribeToEffects((effect) => {
    const symbols = particles[effect];

    if (!symbols) {
      console.warn("Unknown particle effect:", effect);
      return;
    }

    const amount = effect === "bubbles" ? 25 : 12;

    for (let i = 0; i < amount; i++) {
      const particle = createElement(
        "span",
        `particle particle--${effect}`,
        symbols[i % symbols.length]!
      );

      particle.style.left =
        `${randomBetween(10, 90)}%`;

      particle.style.top =
        `${randomBetween(30, 85)}%`;

      particle.style.fontSize =
        `${randomBetween(18, 38)}px`;

      particle.style.animationDelay =
        `${randomBetween(0, 0.6)}s`;

      if (effect === "pets") {
        particle.style.left =
          `${randomBetween(25, 65)}%`;

        particle.style.top =
          `${randomBetween(30, 60)}%`;

        particle.style.fontSize =
          `${randomBetween(14, 26)}px`;
      }

      container.appendChild(particle);

      window.setTimeout(() => {
        particle.remove();
      }, 3000);
    }
  });

  return container;
}