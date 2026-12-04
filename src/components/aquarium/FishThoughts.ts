import {
  fishThoughts,
  type FishThoughtCategory,
} from "../../data/fishThoughts";

import {
  getState,
  subscribe,
} from "../../game/state";

import {
  subscribeToEffects,
} from "../../game/effects";

import { createElement } from "../../utils/dom";

import "./thoughts.css";

export function FishThoughts(): HTMLElement {
  const container = createElement(
    "div",
    "fish-thoughts"
  );

  container.innerHTML = `
    <div class="fish-thought-bubble" hidden>

      <span class="fish-thought-eyebrow">
        A LITTLE FISH THOUGHT
      </span>

      <p class="fish-thought-text"></p>

      <span
        class="fish-thought-heart"
        aria-hidden="true"
      >
        ♡
      </span>

    </div>

    <button
      class="fish-thought-button"
      type="button"
      aria-label="What's he thinking?"
      title="What's he thinking?"
    >
      💭
    </button>
  `;

  const bubble =
    container.querySelector<HTMLElement>(
      ".fish-thought-bubble"
    )!;

  const text =
    container.querySelector<HTMLElement>(
      ".fish-thought-text"
    )!;

  const button =
    container.querySelector<HTMLButtonElement>(
      ".fish-thought-button"
    )!;

  let lastThought = "";

  let hideTimeout: number | undefined;
  let nextThoughtTimeout: number | undefined;

  let previousState = getState();

  const idleCategories: FishThoughtCategory[] = [
    "idle",
    "gym",
    "gaming",
    "music",
    "intelligent",
    "romantic",
  ];

  function randomItem<T>(
    items: readonly T[]
  ): T {
    return items[
      Math.floor(Math.random() * items.length)
    ]!;
  }

  function showThought(
    category: FishThoughtCategory
  ): void {
    window.clearTimeout(hideTimeout);

    const available = fishThoughts[category].filter(
      (thought) => thought !== lastThought
    );

    const thought = randomItem(
      available.length > 0
        ? available
        : fishThoughts[category]
    );

    lastThought = thought;

    text.textContent = thought;

    bubble.hidden = false;

    bubble.classList.remove(
      "fish-thought-bubble--visible"
    );

    void bubble.offsetWidth;

    bubble.classList.add(
      "fish-thought-bubble--visible"
    );

    // Keep each thought visible for six seconds.

    hideTimeout = window.setTimeout(() => {
      bubble.hidden = true;

      bubble.classList.remove(
        "fish-thought-bubble--visible"
      );
    }, 6000);
  }

  function showRandomThought(): void {
    const state = getState();

    if (state.isSleeping) {
      showThought("sleeping");

      return;
    }

    showThought(
      randomItem(idleCategories)
    );
  }

  function scheduleNextThought(): void {
    window.clearTimeout(nextThoughtTimeout);

    // Random interval between 25 and 50 seconds.

    const delay =
      25000 + Math.random() * 25000;

    nextThoughtTimeout = window.setTimeout(() => {
      if (!document.hidden && bubble.hidden) {
        showRandomThought();
      }

      scheduleNextThought();
    }, delay);
  }

  button.addEventListener("click", () => {
    showRandomThought();

    scheduleNextThought();
  });

  // React to existing aquarium particle effects.

  subscribeToEffects((effect) => {
    if (getState().isSleeping) {
      return;
    }

    switch (effect) {
      case "kisses":
        showThought("kisses");
        break;

      case "food":
        showThought("food");
        break;

      case "bubbles":
        showThought("bubbles");
        break;

      case "pets":
        showThought("pets");
        break;

      case "sparkles":
        showThought("sparkles");
        break;

      default:
        return;
    }

    scheduleNextThought();
  });

  // React to specific changes in the game state.

  subscribe((state) => {
    if (
      state.isSleeping &&
      !previousState.isSleeping
    ) {
      showThought("sleeping");
    }

    else if (
      !state.isSleeping &&
      previousState.isSleeping
    ) {
      showThought("waking");
    }

    else if (!state.isSleeping) {
      if (state.cuddles > previousState.cuddles) {
        showThought("cuddles");
      }

      else if (
        state.compliments >
        previousState.compliments
      ) {
        showThought("compliments");
      }

      else if (
        state.adorations >
        previousState.adorations
      ) {
        showThought("romantic");
      }
    }

    previousState = state;
  });

  // First automatic thought after opening the website.

  window.setTimeout(() => {
    if (bubble.hidden && !document.hidden) {
      showRandomThought();
    }
  }, 8000);

  scheduleNextThought();

  return container;
}