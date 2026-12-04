import { permanentStats } from "../../data/permanentStats";
import { createElement } from "../../utils/dom";

import "./stats.css";

export function PermanentStats(): HTMLElement {
  const section = createElement(
    "section",
    "permanent-stats"
  );

  section.append(
    createElement(
      "div",
      "certificate-crown",
      "♔"
    ),

    createElement(
      "div",
      "eyebrow",
      "OFFICIALLY CERTIFIED"
    ),

    createElement(
      "h2",
      "certificate-title",
      "A once-in-a-lifetime catch"
    ),

    createElement(
      "p",
      "certificate-subtitle",
      "Permanent fish statistics"
    )
  );

  const statsList = createElement(
    "dl",
    "permanent-stats-list"
  );

  permanentStats.forEach((stat) => {
    const row = createElement(
      "div",
      "permanent-stat"
    );

    const label = createElement(
      "dt",
      "permanent-stat-label",
      `${stat.icon} ${stat.label}`
    );

    const value = createElement(
      "dd",
      "permanent-stat-value",
      stat.value
    );

    row.append(label, value);
    statsList.append(row);
  });

  section.append(
    statsList,

    createElement(
      "p",
      "certificate-footer",
      "These statistics are permanent and non-negotiable."
    )
  );

  return section;
}