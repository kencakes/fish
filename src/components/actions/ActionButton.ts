import type { FishAction } from "../../types/actions";

import { fishActions } from "../../game/actions";
import { createElement } from "../../utils/dom";

interface ActionButtonProps {
  action: FishAction;
  icon: string;
  label: string;
}

export function ActionButton({
  action,
  icon,
  label,
}: ActionButtonProps): HTMLButtonElement {
  const button = createElement(
    "button",
    "action-button"
  );

  button.type = "button";
  button.dataset.action = action;

  const iconElement = createElement(
    "span",
    "action-icon",
    icon
  );

  iconElement.setAttribute("aria-hidden", "true");

  const labelElement = createElement(
    "span",
    "action-label",
    label
  );

  button.append(
    iconElement,
    labelElement
  );

  button.addEventListener("click", () => {
    fishActions[action]();
  });

  return button;
}