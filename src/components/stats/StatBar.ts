import { createElement } from "../../utils/dom";

interface StatBarProps {
  label: string;
  icon: string;
  value: number;
  color: string;
}

export function StatBar({
  label,
  icon,
  value,
  color,
}: StatBarProps) {
  const element = createElement(
    "div",
    "stat-bar"
  );

  const heading = createElement(
    "div",
    "stat-bar-heading"
  );

  const name = createElement(
    "span",
    "stat-bar-label",
    `${icon} ${label}`
  );

  const percentage = createElement(
    "strong",
    "stat-bar-value"
  );

  const track = createElement(
    "div",
    "stat-bar-track"
  );

  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-label", label);
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");

  const fill = createElement(
    "div",
    "stat-bar-fill"
  );

  fill.style.backgroundColor = color;

  function setValue(nextValue: number): void {
    const safeValue = Math.max(
      0,
      Math.min(100, nextValue)
    );

    percentage.textContent = `${safeValue}%`;
    fill.style.width = `${safeValue}%`;

    track.setAttribute(
      "aria-valuenow",
      String(safeValue)
    );
  }

  heading.append(name, percentage);
  track.append(fill);
  element.append(heading, track);

  setValue(value);

  return {
    element,
    setValue,
  };
}