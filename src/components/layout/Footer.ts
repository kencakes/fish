import { createElement } from "../../utils/dom";

import "./layout.css";

export function Footer(): HTMLElement {
  const footer = createElement(
    "footer",
    "page-footer"
  );

  footer.append(
    createElement(
      "div",
      "footer-heart",
      "♡"
    ),

    createElement(
      "p",
      "footer-message",
      "Made with love, for the love of my life."
    ),

    createElement(
      "p",
      "footer-caption",
      "My favourite fish, today and always."
    )
  );

  return footer;
}