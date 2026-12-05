import { Fish } from "./Fish";
import { Bubbles } from "./Bubbles";
import { ParticleEffects } from "./ParticleEffects";

import { subscribe } from "../../game/state";
import { createElement } from "../../utils/dom";
import { FishThoughts } from "./FishThoughts";
import { MusicalNotes } from "../music/MusicalNotes";

import "./aquarium.css";

export function Aquarium(): HTMLElement {
  const aquarium = createElement(
    "section",
    "aquarium"
  );

  aquarium.setAttribute(
    "aria-label",
    "My boyfriend's aquarium"
  );

  const sunlight = createElement(
    "div",
    "aquarium-sunlight"
  );

  const sand = createElement(
    "div",
    "aquarium-sand"
  );

  const scenery = createElement(
    "div",
    "aquarium-scenery"
  );

  scenery.setAttribute("aria-hidden", "true");

  scenery.innerHTML = `
    <span class="decoration plant plant-left">🌿</span>
    <span class="decoration plant plant-right">🌿</span>

    <span class="decoration coral coral-left">🪸</span>
    <span class="decoration coral coral-right">🪸</span>

    <span class="decoration shell">🐚</span>
    <span class="decoration starfish">⭐</span>
    <span class="decoration pearl"></span>
  `;

  const message = createElement(
    "div",
    "aquarium-message"
  );

  message.setAttribute("aria-live", "polite");

  const moon = createElement(
    "div",
    "aquarium-moon",
    "☾"
  );

  aquarium.append(
    sunlight,
    sand,
    scenery,
    moon,
    Bubbles(),
    Fish(),
    MusicalNotes(),
    FishThoughts(),
    message,
    ParticleEffects()
  );

  subscribe((state) => {
    message.textContent = state.currentMessage;

    aquarium.classList.toggle(
      "aquarium--night",
      state.isSleeping
    );
  });

  return aquarium;
}