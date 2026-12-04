import { createElement } from "../../utils/dom";

import { subscribe } from "../../game/state";

import {
  revealReason,
  getCollectedReasons,
  getCurrentReason,
} from "../../game/reasons";

import {
  reasonsILoveYou,
} from "../../data/reasonsILoveYou";

import "./reasons.css";

export function ReasonsILoveYou(): HTMLElement {
  const section = createElement(
    "section",
    "love-reasons"
  );

  section.innerHTML = `
    <div class="eyebrow">
      Little treasures from my heart
    </div>

    <h2 class="reasons-title">
      Reasons why you're my favourite fish
    </h2>

    <p class="reasons-subtitle">
      An ocean full of reasons to love you.
    </p>

    <button
      class="reason-shell"
      type="button"
      aria-label="Discover another reason"
    >

      <svg
        viewBox="0 0 340 220"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="reason-glow">
            <stop stop-color="#f8d3e2"/>
            <stop
              offset="1"
              stop-color="#fff2f6"
              stop-opacity="0"
            />
          </radialGradient>

          <linearGradient
            id="reason-shell-gradient"
            x1="0"
            y1="0"
            x2="0.2"
            y2="1"
          >
            <stop stop-color="#ffe7eb"/>
            <stop offset=".5" stop-color="#ecacc6"/>
            <stop offset="1" stop-color="#b9739b"/>
          </linearGradient>

          <radialGradient
            id="reason-pearl"
            cx=".3"
            cy=".2"
          >
            <stop stop-color="#ffffff"/>
            <stop offset=".45" stop-color="#fff6e8"/>
            <stop offset=".8" stop-color="#ecc9da"/>
            <stop offset="1" stop-color="#c397b6"/>
          </radialGradient>
        </defs>

        <ellipse
          cx="170"
          cy="110"
          rx="155"
          ry="110"
          fill="url(#reason-glow)"
        />

        <ellipse
          cx="170"
          cy="190"
          rx="110"
          ry="15"
          fill="#b8799a"
          opacity=".1"
        />

        <path
          d="
            M170 177
            Q90 187 67 138
            Q44 120 62 91
            Q49 59 83 48
            Q94 12 131 26
            Q170 -2 209 26
            Q246 12 257 48
            Q291 59 278 91
            Q296 120 273 138
            Q250 187 170 177Z
          "
          fill="url(#reason-shell-gradient)"
          stroke="#d195b2"
          stroke-width="2"
        />

        <g
          fill="none"
          stroke="#fff1f4"
          stroke-width="3"
          stroke-opacity=".6"
        >
          <path d="M170 171 Q125 90 80 57"/>
          <path d="M170 171 Q115 90 60 96"/>
          <path d="M170 171 Q135 90 100 29"/>
          <path d="M170 171 Q150 90 135 23"/>
          <path d="M170 171 L170 12"/>
          <path d="M170 171 Q185 90 205 23"/>
          <path d="M170 171 Q205 90 240 29"/>
          <path d="M170 171 Q215 90 260 57"/>
          <path d="M170 171 Q225 90 280 96"/>
        </g>

        <ellipse
          cx="170"
          cy="168"
          rx="99"
          ry="30"
          fill="#c684a7"
        />

        <ellipse
          cx="170"
          cy="164"
          rx="87"
          ry="21"
          fill="#f3c7d9"
        />

        <g class="reason-pearl">

          <circle
            cx="170"
            cy="135"
            r="37"
            fill="url(#reason-pearl)"
            stroke="#fff0f8"
            stroke-width="2"
          />

          <ellipse
            cx="157"
            cy="119"
            rx="11"
            ry="6"
            fill="#ffffff"
            opacity=".8"
            transform="rotate(-35 157 119)"
          />

          <text
            x="170"
            y="146"
            font-size="30"
            fill="#b8799a"
            text-anchor="middle"
          >
            ♡
          </text>

        </g>

        <g class="reason-sparkles" fill="#c5a572">
          <text x="38" y="45" font-size="21">✧</text>
          <text x="280" y="35" font-size="19">✧</text>
          <text x="298" y="150" font-size="15">✧</text>
          <text x="50" y="165" font-size="14">✧</text>
          <text x="215" y="75" font-size="12">✧</text>
        </g>

      </svg>

    </button>

    <p class="reason-shell-hint">
      Tap the magical seashell
    </p>

    <div class="reason-message-card">

      <div class="reason-number">
        A little love note
      </div>

      <p class="reason-message" aria-live="polite">
        Every little thing about you is another
        reason to love you.
      </p>

      <span class="reason-message-heart">
        ♡
      </span>

    </div>

    <button
      class="reason-reveal-button"
      type="button"
    >
      💗 Tell me another reason
    </button>

    <div class="reasons-progress-heading">

      <span>Treasures discovered</span>

      <strong class="reasons-counter"></strong>

    </div>

    <div class="reasons-progress-track">
      <div class="reasons-progress-fill"></div>
    </div>

    <button
      class="reason-collection-button"
      type="button"
      aria-expanded="false"
    >
      ♡ View collected reasons
    </button>

    <div class="reason-collection" hidden></div>

    <p class="reasons-completed" hidden>
      🏆 All little treasures discovered!
    </p>

    <p class="reasons-footer">
      There will always be more reasons to love you.
    </p>
  `;

  const shell =
    section.querySelector<HTMLButtonElement>(
      ".reason-shell"
    )!;

  const messageCard =
    section.querySelector<HTMLElement>(
      ".reason-message-card"
    )!;

  const message =
    section.querySelector<HTMLElement>(
      ".reason-message"
    )!;

  const reasonNumber =
    section.querySelector<HTMLElement>(
      ".reason-number"
    )!;

  const revealButton =
    section.querySelector<HTMLButtonElement>(
      ".reason-reveal-button"
    )!;

  const collectionButton =
    section.querySelector<HTMLButtonElement>(
      ".reason-collection-button"
    )!;

  const collection =
    section.querySelector<HTMLElement>(
      ".reason-collection"
    )!;

  const counter =
    section.querySelector<HTMLElement>(
      ".reasons-counter"
    )!;

  const progress =
    section.querySelector<HTMLElement>(
      ".reasons-progress-fill"
    )!;

  const completed =
    section.querySelector<HTMLElement>(
      ".reasons-completed"
    )!;

  let animationTimeout: number | undefined;

  function discover(): void {
    window.clearTimeout(animationTimeout);

    shell.classList.remove(
      "reason-shell--opening"
    );

    messageCard.classList.remove(
      "reason-message-card--revealed"
    );

    void shell.offsetWidth;

    shell.classList.add(
      "reason-shell--opening"
    );

    messageCard.classList.add(
      "reason-message-card--revealed"
    );

    revealReason();

    animationTimeout = window.setTimeout(() => {
      shell.classList.remove(
        "reason-shell--opening"
      );

      messageCard.classList.remove(
        "reason-message-card--revealed"
      );
    }, 800);
  }

  function renderCollection(): void {
    collection.replaceChildren();

    const reasons = getCollectedReasons();

    if (reasons.length === 0) {
      collection.append(
        createElement(
          "p",
          "reason-empty-collection",
          "Your little treasure collection is waiting to be filled."
        )
      );

      return;
    }

    reasons.forEach((reason) => {
      const card = createElement(
        "article",
        "collected-reason"
      );

      card.append(
        createElement(
          "div",
          "collected-reason-number",
          `🐚 Reason #${reason.id}`
        ),

        createElement(
          "p",
          "collected-reason-message",
          reason.text
        )
      );

      collection.append(card);
    });
  }

  shell.addEventListener("click", discover);

  revealButton.addEventListener("click", discover);

  collectionButton.addEventListener("click", () => {
    collection.hidden = !collection.hidden;

    collectionButton.setAttribute(
      "aria-expanded",
      String(!collection.hidden)
    );

    collectionButton.textContent = collection.hidden
      ? "♡ View collected reasons"
      : "Close my collection";

    if (!collection.hidden) {
      renderCollection();
    }
  });

  subscribe(() => {
    const currentReason = getCurrentReason();
    const collected = getCollectedReasons();

    const total = reasonsILoveYou.length;
    const count = collected.length;

    if (currentReason) {
      reasonNumber.textContent =
        `Reason No. ${String(currentReason.id).padStart(3, "0")}`;

      message.textContent =
        currentReason.text;
    }

    counter.textContent =
      `${count}/${total}`;

    progress.style.width =
      `${total > 0 ? (count / total) * 100 : 0}%`;

    completed.hidden =
      total === 0 || count < total;

    if (!collection.hidden) {
      renderCollection();
    }
  });

  return section;
}