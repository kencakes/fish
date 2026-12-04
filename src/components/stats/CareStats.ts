import { StatBar } from "./StatBar";

import { subscribe } from "../../game/state";
import { createElement } from "../../utils/dom";

import "./stats.css";

export function CareStats(): HTMLElement {
  const section = createElement(
    "section",
    "care-stats"
  );

  const cleanliness = StatBar({
    label: "Cleanliness",
    icon: "🫧",
    value: 75,
    color: "#83c6d5",
  });

  const fullness = StatBar({
    label: "Full tummy",
    icon: "🍓",
    value: 70,
    color: "#accb98",
  });

  section.append(
    cleanliness.element,
    fullness.element
  );

  subscribe((state) => {
    cleanliness.setValue(state.cleanliness);
    fullness.setValue(state.fullness);
  });

  return section;
}