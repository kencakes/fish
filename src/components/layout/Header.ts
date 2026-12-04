import { createElement } from "../../utils/dom";

import "./layout.css";

export function Header(): HTMLElement {
  const header = createElement(
    "header",
    "page-header"
  );

  header.append(
    createElement(
      "div",
      "eyebrow",
      "♡ A LITTLE OCEAN FOR TWO ♡"
    ),

    createElement(
      "h1",
      "page-title",
      "The best fish in the sea"
    ),

    createElement(
      "p",
      "page-subtitle",
      "Out of all the fish in the sea, I'd choose you. Every time."
    )
  );

  return header;
}