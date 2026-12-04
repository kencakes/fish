import fishImage from "../../assets/images/fish.png";

import {
  reflections,
} from "../../data/throughMyEyes";

import { createElement } from "../../utils/dom";

import "./mirror.css";

export function ThroughMyEyes(): HTMLElement {
  const section = createElement(
    "section",
    "through-my-eyes"
  );

  section.innerHTML = `
    <div class="mirror-eyebrow">
      If only you could borrow my eyes
    </div>

    <h2 class="mirror-title">
      Through my eyes
    </h2>

    <p class="mirror-subtitle">
      A little glimpse of the man
      I see when I look at you.
    </p>

    <div class="mirror-display">

      <span class="mirror-sparkle mirror-sparkle--one">
        ✧
      </span>

      <span class="mirror-sparkle mirror-sparkle--two">
        ✦
      </span>

      <span class="mirror-sparkle mirror-sparkle--three">
        ✧
      </span>

      <span class="mirror-sparkle mirror-sparkle--four">
        ✦
      </span>

      <span class="mirror-sparkle mirror-sparkle--five">
        ♡
      </span>

      <div class="mirror-ornament mirror-ornament--top">
        ❦
      </div>

      <div class="mirror-frame">

        <div class="mirror-frame-inner">

          <div class="mirror-glass">

            <div class="mirror-glow"></div>

            <div class="mirror-shine"></div>

            <img
              class="mirror-fish"
              alt="My handsome boyfriend,
              seen through my loving eyes"
            />

            <span class="mirror-reflection-icon">
              🪞
            </span>

            <span class="mirror-glass-heart">
              ♡
            </span>

          </div>

        </div>

      </div>

      <div class="mirror-ornament mirror-ornament--bottom">
        ❦
      </div>

    </div>

    <p class="mirror-caption">
      The most beautiful reflection in my world.
    </p>

    <h3 class="mirror-selection-title">
      What would you like to see?
    </h3>

    <div class="mirror-reflection-grid"></div>

    <div
      class="mirror-letter"
      aria-live="polite"
    >

      <div class="mirror-letter-decoration">
        ❦
      </div>

      <span class="mirror-letter-eyebrow">
        What I see when I look at you
      </span>

      <span class="mirror-letter-icon"></span>

      <h3 class="mirror-letter-title"></h3>

      <p class="mirror-letter-subtitle"></p>

      <div class="mirror-letter-divider"></div>

      <p class="mirror-letter-message"></p>

      <div class="mirror-letter-heart">
        ♡
      </div>

      <p class="mirror-letter-signature">
        With all my love, your girlfriend.
      </p>

    </div>

    <div class="mirror-navigation">

      <button
        class="mirror-previous"
        type="button"
        aria-label="Previous reflection"
      >
        ‹
      </button>

      <span class="mirror-counter"></span>

      <button
        class="mirror-next"
        type="button"
        aria-label="Next reflection"
      >
        ›
      </button>

    </div>

    <button
      class="mirror-random"
      type="button"
    >
      ✧ Show me another reflection
    </button>

    <div class="mirror-final-dedication">

      <span>♡</span>

      <p>
        You don't need to win another competition,
        reach another milestone or become
        someone different.
      </p>

      <strong>
        You are already the man I adore.
      </strong>

    </div>

    <p class="mirror-footer">
      I wish you could see yourself the way
      I see you, even for a moment.
    </p>
  `;

  function find<T extends HTMLElement>(
    selector: string
  ): T {
    return section.querySelector<T>(
      selector
    )!;
  }

  const image =
    find<HTMLImageElement>(
      ".mirror-fish"
    );

  image.src = fishImage;

  image.draggable = false;

  const glass =
    find(".mirror-glass");

  const letter =
    find(".mirror-letter");

  const grid =
    find(".mirror-reflection-grid");

  const reflectionIcon =
    find(".mirror-reflection-icon");

  const letterIcon =
    find(".mirror-letter-icon");

  const letterTitle =
    find(".mirror-letter-title");

  const letterSubtitle =
    find(".mirror-letter-subtitle");

  const letterMessage =
    find(".mirror-letter-message");

  const counter =
    find(".mirror-counter");

  const previousButton =
    find<HTMLButtonElement>(
      ".mirror-previous"
    );

  const nextButton =
    find<HTMLButtonElement>(
      ".mirror-next"
    );

  const randomButton =
    find<HTMLButtonElement>(
      ".mirror-random"
    );

  const buttons: HTMLButtonElement[] = [];

  let currentIndex = Math.max(
    0,
    reflections.findIndex(
      (reflection) =>
        reflection.id === "entirely"
    )
  );

  // Create the reflection selection buttons.

  reflections.forEach((reflection, index) => {
    const button = createElement(
      "button",
      "mirror-reflection-button"
    );

    button.type = "button";

    const icon = createElement(
      "span",
      "mirror-option-icon",
      reflection.icon
    );

    icon.setAttribute(
      "aria-hidden",
      "true"
    );

    const label = createElement(
      "span",
      "mirror-option-label",
      reflection.title
    );

    button.append(
      icon,
      label
    );

    button.addEventListener("click", () => {
      showReflection(index);
    });

    buttons.push(button);

    grid.append(button);
  });

  // Reveal the chosen reflection.

  function showReflection(
    index: number,
    animate: boolean = true
  ): void {
    currentIndex =
      (index + reflections.length) %
      reflections.length;

    const reflection =
      reflections[currentIndex]!;

    reflectionIcon.textContent =
      reflection.icon;

    letterIcon.textContent =
      reflection.icon;

    letterTitle.textContent =
      reflection.title;

    letterSubtitle.textContent =
      reflection.subtitle;

    letterMessage.textContent =
      reflection.message;

    counter.textContent =
      `${currentIndex + 1} / ${reflections.length}`;

    buttons.forEach((button, i) => {
      const active =
        i === currentIndex;

      button.classList.toggle(
        "mirror-reflection-button--active",
        active
      );

      button.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    if (animate) {
      glass.classList.remove(
        "mirror-glass--revealing"
      );

      letter.classList.remove(
        "mirror-letter--revealing"
      );

      void glass.offsetWidth;
      void letter.offsetWidth;

      glass.classList.add(
        "mirror-glass--revealing"
      );

      letter.classList.add(
        "mirror-letter--revealing"
      );
    }
  }

  // Previous reflection.

  previousButton.addEventListener(
    "click",
    () => {
      showReflection(currentIndex - 1);
    }
  );

  // Next reflection.

  nextButton.addEventListener(
    "click",
    () => {
      showReflection(currentIndex + 1);
    }
  );

  // Random reflection, excluding
  // the currently selected one.

  randomButton.addEventListener(
    "click",
    () => {
      if (reflections.length < 2) return;

      const offset =
        1 + Math.floor(
          Math.random() *
          (reflections.length - 1)
        );

      showReflection(
        currentIndex + offset
      );
    }
  );

  // Initially show "You, entirely".

  showReflection(
    currentIndex,
    false
  );

  return section;
}