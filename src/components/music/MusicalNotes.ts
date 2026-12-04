import {
  subscribeToRadio,
} from "../../game/radio";

import "./radio.css";

export function MusicalNotes(): HTMLElement {
  const container =
    document.createElement("div");

  container.className =
    "aquarium-musical-notes";

  container.setAttribute(
    "aria-hidden",
    "true"
  );

  const label =
    document.createElement("span");

  label.className =
    "aquarium-radio-label";

  label.textContent =
    "♫ Handsome Fish FM";

  label.hidden = true;

  container.append(label);

  const symbols = [
    "♪",
    "♫",
    "♬",
    "♩",
    "♡",
  ];

  let interval: number | undefined;

  function createNote(): void {
    if (document.hidden) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const note =
      document.createElement("span");

    note.className =
      "aquarium-music-note";

    note.textContent =
      symbols[
        Math.floor(
          Math.random() * symbols.length
        )
      ]!;

    note.style.left =
      `${15 + Math.random() * 70}%`;

    note.style.top =
      `${45 + Math.random() * 25}%`;

    note.style.fontSize =
      `${18 + Math.random() * 16}px`;

    note.style.setProperty(
      "--note-drift",
      `${-35 + Math.random() * 70}px`
    );

    container.append(note);

    window.setTimeout(() => {
      note.remove();
    }, 3500);
  }

  function stopNotes(): void {
    window.clearInterval(interval);

    interval = undefined;

    label.hidden = true;

    container.querySelectorAll(
      ".aquarium-music-note"
    ).forEach((note) => {
      note.remove();
    });
  }

  subscribeToRadio((state) => {
    if (state.isPlaying) {
      label.hidden = false;

      if (interval === undefined) {
        createNote();

        interval = window.setInterval(
          createNote,
          700
        );
      }
    } else {
      stopNotes();
    }
  });

  return container;
}