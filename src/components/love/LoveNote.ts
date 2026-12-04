import { createElement } from "../../utils/dom";
import { subscribe } from "../../game/state";

import "./love.css";

export function LoveNote(): HTMLElement {
  const section = createElement(
    "section",
    "love-note"
  );

  const heading = createElement(
    "div",
    "eyebrow",
    "♡ A LITTLE LOVE LETTER ♡"
  );

  const message = createElement(
    "p",
    "love-note-message"
  );

  message.setAttribute("aria-live", "polite");

  section.append(heading, message);

  subscribe((state) => {
    message.textContent = state.currentLoveNote;
  });

  return section;
}