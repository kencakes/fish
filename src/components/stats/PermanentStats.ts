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
      "Permanent, unconditional and non-negotiable."
    )
  );

  permanentStats.forEach((category) => {
    const group = createElement(
      "div",
      "permanent-stat-category"
    );

    const heading = createElement(
      "h3",
      "permanent-stat-category-title",
      category.title
    );

    const statsList = createElement(
      "dl",
      "permanent-stats-list"
    );

    category.stats.forEach((stat) => {
      const row = createElement(
        "div",
        "permanent-stat"
      );

      const label = createElement(
        "dt",
        "permanent-stat-label"
      );

      const icon = createElement(
        "span",
        "permanent-stat-icon",
        stat.icon
      );

      icon.setAttribute("aria-hidden", "true");

      const text = createElement(
        "span",
        "permanent-stat-text",
        stat.label
      );

      const value = createElement(
        "dd",
        "permanent-stat-value",
        stat.value
      );

      label.append(icon, text);

      row.append(label, value);

      statsList.append(row);
    });

    group.append(
      heading,
      statsList
    );

    section.append(group);
  });

  // Final romantic verdict.

  const verdict = createElement(
    "div",
    "permanent-stat-verdict"
  );

  verdict.append(
    createElement(
      "div",
      "permanent-stat-verdict-icon",
      "♡"
    ),

    createElement(
      "h3",
      "permanent-stat-verdict-title",
      "Final verdict: Incomparable"
    ),

    createElement(
      "p",
      "permanent-stat-verdict-message",
      "You never have to compete for your place in my heart. There was never another fish I wanted more than you."
    )
  );

  section.append(
    verdict,

    createElement(
      "p",
      "certificate-footer",
      "These statistics cannot decrease, expire or be revoked. ♡"
    )
  );

  return section;
}