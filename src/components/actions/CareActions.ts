import { ActionButton } from "./ActionButton";

import { createElement } from "../../utils/dom";
import { subscribe } from "../../game/state";

import "./actions.css";

export function CareActions(): HTMLElement {
  const section = createElement(
    "section",
    "care-actions"
  );

  const sleepButton = ActionButton({
    action: "sleep",
    icon: "🌙",
    label: "Tuck him in",
  });

  section.append(
    ActionButton({
      action: "kiss",
      icon: "💋",
      label: "Kiss him",
    }),

    ActionButton({
      action: "wash",
      icon: "🫧",
      label: "Wash him",
    }),

    ActionButton({
      action: "feed",
      icon: "🍓",
      label: "Feed him",
    }),

    ActionButton({
      action: "cuddle",
      icon: "💗",
      label: "Cuddle him",
    }),

    ActionButton({
      action: "adore",
      icon: "💌",
      label: "Adore him",
    }),

    sleepButton,

    ActionButton({
      action: "pet",
      icon: "🖐️",
      label: "Pet him",
    }),

    ActionButton({
      action: "compliment",
      icon: "✨",
      label: "Compliment",
    })
  );

  subscribe((state) => {
    const label = sleepButton.querySelector(
      ".action-label"
    );

    const icon = sleepButton.querySelector(
      ".action-icon"
    );

    if (label) {
      label.textContent = state.isSleeping
        ? "Wake him up"
        : "Tuck him in";
    }

    if (icon) {
      icon.textContent = state.isSleeping
        ? "☀️"
        : "🌙";
    }
  });

  return section;
}