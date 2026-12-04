import {
  loveDictionary,
} from "../../data/loveDictionary";

import { createElement } from "../../utils/dom";

import "./dictionary.css";

export function LoveDictionary(): HTMLElement {
  const section = createElement(
    "section",
    "love-dictionary"
  );

  section.innerHTML = `
    <div class="dictionary-inner">

      <div class="dictionary-cover-icon">
        📖
      </div>

      <div class="dictionary-eyebrow">
        The Personal Edition · Volume I
      </div>

      <h2 class="dictionary-title">
        A Dictionary of You
      </h2>

      <p class="dictionary-subtitle">
        Beautiful words, redefined by my favourite man.
      </p>

      <div class="dictionary-ornament">
        ───── ❦ ─────
      </div>

      <div class="dictionary-search-container">

        <span class="dictionary-search-icon">
          🔎
        </span>

        <input
          class="dictionary-search"
          type="search"
          placeholder="Find a beautiful word..."
          aria-label="Search dictionary"
          autocomplete="off"
        />

      </div>

      <div class="dictionary-alphabet"></div>

      <div class="dictionary-index"></div>

      <p class="dictionary-empty" hidden>
        This word hasn't been written into
        my dictionary yet.
      </p>

      <div class="dictionary-book">

        <div class="dictionary-page">

          <div class="dictionary-page-header">

            <h3 class="dictionary-word"></h3>

            <span class="dictionary-page-ornament">
              ❦
            </span>

          </div>

          <p
            class="dictionary-pronunciation"
            hidden
          ></p>

          <p class="dictionary-word-type"></p>

          <div class="dictionary-page-divider"></div>

          <ol class="dictionary-definitions"></ol>

          <div class="dictionary-see-also">

            <span class="dictionary-see-also-label">
              See also:
            </span>

            <div class="dictionary-related-words"></div>

          </div>

          <div class="dictionary-page-footer">

            <div class="dictionary-page-heart">
              ─── ♡ ───
            </div>

            <span class="dictionary-page-number"></span>

          </div>

        </div>

      </div>

      <div class="dictionary-navigation">

        <button
          class="dictionary-previous"
          type="button"
        >
          ‹ Previous
        </button>

        <span class="dictionary-page-counter"></span>

        <button
          class="dictionary-next"
          type="button"
        >
          Next ›
        </button>

      </div>

      <button
        class="dictionary-random"
        type="button"
      >
        ❦ Discover a random word
      </button>

      <p class="dictionary-footer">
        Written by a girl who is hopelessly
        fond of one particular fish.
      </p>

      <p class="dictionary-edition">
        First edition · Dedicated entirely to you
      </p>

    </div>
  `;

  function find<T extends HTMLElement>(
    selector: string
  ): T {
    return section.querySelector<T>(selector)!;
  }

  const search =
    find<HTMLInputElement>(
      ".dictionary-search"
    );

  const alphabet =
    find(".dictionary-alphabet");

  const index =
    find(".dictionary-index");

  const empty =
    find(".dictionary-empty");

  const page =
    find(".dictionary-page");

  const word =
    find(".dictionary-word");

  const pronunciation =
    find(".dictionary-pronunciation");

  const wordType =
    find(".dictionary-word-type");

  const definitions =
    find(".dictionary-definitions");

  const relatedWords =
    find(".dictionary-related-words");

  const pageNumber =
    find(".dictionary-page-number");

  const pageCounter =
    find(".dictionary-page-counter");

  const previousButton =
    find<HTMLButtonElement>(
      ".dictionary-previous"
    );

  const nextButton =
    find<HTMLButtonElement>(
      ".dictionary-next"
    );

  const randomButton =
    find<HTMLButtonElement>(
      ".dictionary-random"
    );

  let currentIndex = Math.max(
    0,
    loveDictionary.findIndex(
      (entry) => entry.word === "Handsome"
    )
  );

  let activeLetter = "All";

  let animationTimeout: number | undefined;

  const letters = [
    "All",
    ...new Set(
      loveDictionary.map(
        (entry) => entry.word[0]!.toUpperCase()
      )
    ),
  ];

  // Create the alphabetical navigation.

  function renderAlphabet(): void {
    alphabet.replaceChildren();

    letters.forEach((letter) => {
      const button = createElement(
        "button",
        "dictionary-letter",
        letter
      );

      button.type = "button";

      button.classList.toggle(
        "dictionary-letter--active",
        letter === activeLetter
      );

      button.setAttribute(
        "aria-pressed",
        String(letter === activeLetter)
      );

      button.addEventListener("click", () => {
        activeLetter = letter;

        renderAlphabet();
        renderIndex();
      });

      alphabet.append(button);
    });
  }

  // Render the searchable dictionary index.

  function renderIndex(): void {
    index.replaceChildren();

    const query =
      search.value.trim().toLowerCase();

    const matches = loveDictionary
      .map((entry, entryIndex) => ({
        entry,
        entryIndex,
      }))
      .filter(({ entry }) => {
        const matchesLetter =
          activeLetter === "All" ||
          entry.word
            .toUpperCase()
            .startsWith(activeLetter);

        const matchesQuery =
          entry.word
            .toLowerCase()
            .includes(query);

        return matchesLetter && matchesQuery;
      });

    empty.hidden = matches.length > 0;

    matches.forEach(({ entry, entryIndex }) => {
      const button = createElement(
        "button",
        "dictionary-index-word",
        entry.word
      );

      button.type = "button";

      button.classList.toggle(
        "dictionary-index-word--active",
        entryIndex === currentIndex
      );

      button.setAttribute(
        "aria-pressed",
        String(entryIndex === currentIndex)
      );

      button.addEventListener("click", () => {
        openPage(entryIndex);
      });

      index.append(button);
    });
  }

  // Display a dictionary page.

  function openPage(
    newIndex: number,
    animate: boolean = true,
    direction: "forward" | "backward" = "forward"
  ): void {
    currentIndex =
      (newIndex + loveDictionary.length) %
      loveDictionary.length;

    const entry =
      loveDictionary[currentIndex]!;

    word.textContent =
      entry.word.toLowerCase();

    wordType.textContent =
      entry.type;

    pronunciation.textContent =
      entry.pronunciation ?? "";

    pronunciation.hidden =
      !entry.pronunciation;

    definitions.replaceChildren();

    entry.definitions.forEach((definition) => {
      const item = createElement(
        "li",
        "dictionary-definition",
        definition
      );

      definitions.append(item);
    });

    relatedWords.replaceChildren();

    entry.seeAlso.forEach((related) => {
      const relatedIndex =
        loveDictionary.findIndex(
          (item) =>
            item.word.toLowerCase() ===
            related.toLowerCase()
        );

      if (relatedIndex === -1) {
        relatedWords.append(
          createElement(
            "span",
            "dictionary-related-text",
            related
          )
        );

        return;
      }

      const button = createElement(
        "button",
        "dictionary-related-word",
        related
      );

      button.type = "button";

      button.addEventListener("click", () => {
        search.value = "";

        activeLetter = "All";

        renderAlphabet();

        openPage(relatedIndex);
      });

      relatedWords.append(button);
    });

    pageNumber.textContent =
      `Page ${String(currentIndex + 1).padStart(3, "0")}`;

    pageCounter.textContent =
      `${currentIndex + 1} / ${loveDictionary.length}`;

    renderIndex();

    if (animate) {
      window.clearTimeout(animationTimeout);

      page.classList.remove(
        "dictionary-page--forward",
        "dictionary-page--backward"
      );

      void page.offsetWidth;

      page.classList.add(
        direction === "forward"
          ? "dictionary-page--forward"
          : "dictionary-page--backward"
      );

      animationTimeout = window.setTimeout(() => {
        page.classList.remove(
          "dictionary-page--forward",
          "dictionary-page--backward"
        );
      }, 450);
    }
  }

  // Search for words.

  search.addEventListener("input", () => {
    activeLetter = "All";

    renderAlphabet();
    renderIndex();
  });

  // Keyboard shortcut to open the first result.

  search.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    const firstResult =
      index.querySelector<HTMLButtonElement>(
        ".dictionary-index-word"
      );

    firstResult?.click();
  });

  // Previous page.

  previousButton.addEventListener("click", () => {
    search.value = "";
    activeLetter = "All";

    renderAlphabet();

    openPage(
      currentIndex - 1,
      true,
      "backward"
    );
  });

  // Next page.

  nextButton.addEventListener("click", () => {
    search.value = "";
    activeLetter = "All";

    renderAlphabet();

    openPage(currentIndex + 1);
  });

  // Choose a random word, excluding
  // the currently displayed word.

  randomButton.addEventListener("click", () => {
    const available = loveDictionary
      .map((_, i) => i)
      .filter((i) => i !== currentIndex);

    const randomIndex = available[
      Math.floor(
        Math.random() * available.length
      )
    ];

    if (randomIndex === undefined) return;

    search.value = "";
    activeLetter = "All";

    renderAlphabet();

    openPage(randomIndex);
  });

  renderAlphabet();

  // Open "Handsome" by default.

  openPage(currentIndex, false);

  return section;
}