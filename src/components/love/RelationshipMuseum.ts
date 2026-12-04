import {
  museumRooms,
  type MuseumRoom,
} from "../../data/museum";

import {
  getMuseumImage,
} from "../../utils/museumImages";

import "./museum.css";

export function RelationshipMuseum(): HTMLElement {
  const section = document.createElement("section");

  section.className = "relationship-museum";

  section.innerHTML = `
    <div class="museum-inner">

      <div class="museum-building">
        🏛️
      </div>

      <div class="museum-eyebrow">
        Private collection · Established with love
      </div>

      <h2 class="museum-title">
        The Museum of Us
      </h2>

      <p class="museum-subtitle">
        A collection of moments, memories
        and everything that makes us, us.
      </p>

      <div class="museum-ornament">
        ───── ❦ ─────
      </div>

      <div class="museum-entrance-plaque">

        <span>♡</span>

        <strong>
          Welcome to our little museum
        </strong>

        <p>
          Admission is free.
          Every exhibit is priceless.
          Reserved for my favourite boy.
        </p>

      </div>

      <div class="museum-room-grid"></div>

      <div class="museum-exhibition" hidden>

        <button
          class="museum-back-button"
          type="button"
        >
          ‹ Return to museum entrance
        </button>

        <div class="museum-exhibition-icon"></div>

        <div class="museum-exhibition-number"></div>

        <h3 class="museum-exhibition-title"></h3>

        <p class="museum-exhibition-description"></p>

        <div class="museum-exhibit">

          <div class="museum-exhibit-frame">

            <div class="museum-frame-inner">

              <button
                class="museum-photo-button"
                type="button"
                aria-label="View photograph in full size"
                hidden
              >
                <img
                  class="museum-exhibit-image"
                  alt=""
                />
              </button>

              <div class="museum-exhibit-placeholder">

                <span class="museum-placeholder-sparkle">
                  ✧
                </span>

                <span class="museum-exhibit-icon"></span>

                <span class="museum-placeholder-sparkle">
                  ✦
                </span>

              </div>

            </div>

          </div>

          <p class="museum-photo-hint" hidden>
            Click the photograph to admire it in full size.
          </p>

          <p class="museum-photo-pending" hidden>
            Reserved for a photograph from our collection.
          </p>

          <div class="museum-exhibit-plaque">

            <div class="museum-exhibit-number"></div>

            <h4 class="museum-exhibit-title"></h4>

            <p class="museum-exhibit-artist" hidden></p>

            <p class="museum-exhibit-date" hidden></p>

            <div class="museum-plaque-divider"></div>

            <blockquote
              class="museum-exhibit-quote"
              hidden
            ></blockquote>

            <p class="museum-exhibit-caption"></p>

            <p
              class="museum-exhibit-description"
              hidden
            ></p>

            <a
              class="museum-listen-link"
              target="_blank"
              rel="noopener noreferrer"
              hidden
            >
              🎧 Listen to this song
            </a>

            <div class="museum-exhibit-heart">
              ♡
            </div>

          </div>

        </div>

        <div class="museum-exhibit-navigation">

          <button
            class="museum-previous"
            type="button"
            aria-label="Previous exhibit"
          >
            ‹
          </button>

          <span class="museum-exhibit-counter"></span>

          <button
            class="museum-next"
            type="button"
            aria-label="Next exhibit"
          >
            ›
          </button>

        </div>

        <div class="museum-exhibit-dots"></div>

        <button
          class="museum-next-room"
          type="button"
        >
          Explore the next exhibition →
        </button>

      </div>

      <div class="museum-footer">

        <div class="museum-ornament">
          ───── ♡ ─────
        </div>

        <h3>
          Some things are too precious
          to be forgotten.
        </h3>

        <p>
          Not every treasure is made of gold.
          Some are made of little moments,
          familiar voices, beautiful smiles
          and memories shared with you.
        </p>

        <span class="museum-curator">
          Curated with love, by your girlfriend.
        </span>

      </div>

    </div>

    <dialog
      class="museum-lightbox"
      aria-label="Museum photograph"
    >

      <button
        class="museum-lightbox-close"
        type="button"
        aria-label="Close photograph"
      >
        ×
      </button>

      <img
        class="museum-lightbox-image"
        alt=""
      />

      <p class="museum-lightbox-caption"></p>

    </dialog>
  `;

  // ========================================
  // ELEMENT REFERENCES
  // ========================================

  function find<T extends HTMLElement>(
    selector: string
  ): T {
    return section.querySelector<T>(
      selector
    )!;
  }

  const roomGrid =
    find(".museum-room-grid");

  const exhibition =
    find(".museum-exhibition");

  const exhibitionIcon =
    find(".museum-exhibition-icon");

  const exhibitionNumber =
    find(".museum-exhibition-number");

  const exhibitionTitle =
    find(".museum-exhibition-title");

  const exhibitionDescription =
    find(".museum-exhibition-description");

  const exhibit =
    find(".museum-exhibit");

  const exhibitFrame =
    find(".museum-exhibit-frame");

  const exhibitIcon =
    find(".museum-exhibit-icon");

  const exhibitNumber =
    find(".museum-exhibit-number");

  const exhibitTitle =
    find(".museum-exhibit-title");

  const exhibitCaption =
    find(".museum-exhibit-caption");

  const exhibitDescription =
    find(".museum-exhibit-description");

  const exhibitQuote =
    find(".museum-exhibit-quote");

  const exhibitDate =
    find(".museum-exhibit-date");

  const exhibitArtist =
    find(".museum-exhibit-artist");

  const exhibitImage =
    find<HTMLImageElement>(
      ".museum-exhibit-image"
    );

  const photoButton =
    find<HTMLButtonElement>(
      ".museum-photo-button"
    );

  const photoHint =
    find(".museum-photo-hint");

  const photoPending =
    find(".museum-photo-pending");

  const placeholder =
    find(".museum-exhibit-placeholder");

  const listenLink =
    find<HTMLAnchorElement>(
      ".museum-listen-link"
    );

  const exhibitCounter =
    find(".museum-exhibit-counter");

  const dots =
    find(".museum-exhibit-dots");

  const backButton =
    find<HTMLButtonElement>(
      ".museum-back-button"
    );

  const previousButton =
    find<HTMLButtonElement>(
      ".museum-previous"
    );

  const nextButton =
    find<HTMLButtonElement>(
      ".museum-next"
    );

  const nextRoomButton =
    find<HTMLButtonElement>(
      ".museum-next-room"
    );

  const lightbox =
    find<HTMLDialogElement>(
      ".museum-lightbox"
    );

  const lightboxImage =
    find<HTMLImageElement>(
      ".museum-lightbox-image"
    );

  const lightboxCaption =
    find(".museum-lightbox-caption");

  const lightboxClose =
    find<HTMLButtonElement>(
      ".museum-lightbox-close"
    );

  // ========================================
  // LOCAL COMPONENT STATE
  // ========================================

  let currentRoomIndex = -1;
  let currentExhibitIndex = 0;

  const roomButtons: HTMLButtonElement[] = [];

  function getCurrentRoom():
    MuseumRoom | undefined {
    return museumRooms[currentRoomIndex];
  }

  // ========================================
  // CREATE EXHIBITION ROOM CARDS
  // ========================================

  museumRooms.forEach((room, index) => {
    const button =
      document.createElement("button");

    button.type = "button";
    button.className = "museum-room-card";

    button.setAttribute(
      "aria-expanded",
      "false"
    );

    button.innerHTML = `
      <span class="museum-room-number"></span>

      <span class="museum-room-frame">

        <span class="museum-room-icon"></span>

      </span>

      <span class="museum-room-title"></span>

      <span class="museum-room-subtitle"></span>

      <span class="museum-room-count"></span>

      <span class="museum-room-enter">
        Explore exhibition →
      </span>
    `;

    button.querySelector(
      ".museum-room-number"
    )!.textContent =
      `Exhibition ${String(index + 1).padStart(2, "0")}`;

    button.querySelector(
      ".museum-room-icon"
    )!.textContent = room.icon;

    button.querySelector(
      ".museum-room-title"
    )!.textContent = room.title;

    button.querySelector(
      ".museum-room-subtitle"
    )!.textContent = room.subtitle;

    button.querySelector(
      ".museum-room-count"
    )!.textContent =
      `${room.exhibits.length} exhibits`;

    button.addEventListener("click", () => {
      if (currentRoomIndex === index) {
        closeRoom();
      } else {
        openRoom(index);
      }
    });

    roomButtons.push(button);

    roomGrid.append(button);
  });

  // ========================================
  // UPDATE ROOM SELECTION
  // ========================================

  function updateRoomButtons(): void {
    roomButtons.forEach((button, index) => {
      const active =
        index === currentRoomIndex;

      button.classList.toggle(
        "museum-room-card--active",
        active
      );

      button.setAttribute(
        "aria-expanded",
        String(active)
      );

      button.querySelector(
        ".museum-room-enter"
      )!.textContent = active
        ? "Close exhibition"
        : "Explore exhibition →";
    });
  }

  // ========================================
  // OPTIONAL EXHIBIT FIELDS
  // ========================================

  function setOptionalText(
    element: HTMLElement,
    value?: string
  ): void {
    element.textContent = value ?? "";

    element.hidden =
      !value?.trim();
  }

  // ========================================
  // OPEN A MUSEUM ROOM
  // ========================================

  function openRoom(index: number): void {
    const room = museumRooms[index];

    if (!room || room.exhibits.length === 0) {
      return;
    }

    currentRoomIndex = index;
    currentExhibitIndex = 0;

    exhibition.hidden = false;

    exhibition.dataset.room = room.id;

    exhibitionIcon.textContent =
      room.icon;

    exhibitionNumber.textContent =
      `Exhibition ${String(index + 1).padStart(2, "0")}`;

    exhibitionTitle.textContent =
      room.title;

    exhibitionDescription.textContent =
      room.description;

    nextRoomButton.textContent =
      index === museumRooms.length - 1
        ? "Return to museum entrance"
        : "Explore the next exhibition →";

    updateRoomButtons();

    showExhibit(0, false);

    exhibition.classList.remove(
      "museum-exhibition--opening"
    );

    void exhibition.offsetWidth;

    exhibition.classList.add(
      "museum-exhibition--opening"
    );

    exhibition.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",

      block: "nearest",
    });
  }

  // ========================================
  // CLOSE THE CURRENT ROOM
  // ========================================

  function closeRoom(): void {
    const previousRoomIndex =
      currentRoomIndex;

    exhibition.hidden = true;

    currentRoomIndex = -1;
    currentExhibitIndex = 0;

    updateRoomButtons();

    const previousRoom =
      roomButtons[previousRoomIndex];

    previousRoom?.focus({
      preventScroll: true,
    });

    roomGrid.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",

      block: "nearest",
    });
  }

  // ========================================
  // DISPLAY INDIVIDUAL EXHIBITS
  // ========================================

  function showExhibit(
    index: number,
    animate: boolean = true
  ): void {
    const room = getCurrentRoom();

    if (!room || room.exhibits.length === 0) {
      return;
    }

    currentExhibitIndex =
      (index + room.exhibits.length) %
      room.exhibits.length;

    const item =
      room.exhibits[currentExhibitIndex]!;

    exhibitIcon.textContent =
      item.icon;

    exhibitNumber.textContent =
      `Exhibit ${String(
        currentExhibitIndex + 1
      ).padStart(3, "0")}`;

    exhibitTitle.textContent =
      item.title;

    exhibitCaption.textContent =
      item.caption;

    setOptionalText(
      exhibitDescription,
      item.description
    );

    setOptionalText(
      exhibitQuote,
      item.quote
    );

    setOptionalText(
      exhibitArtist,
      item.artist
    );

    setOptionalText(
      exhibitDate,
      item.date
    );

    // Load the optional photograph.

    const image =
      getMuseumImage(item.image);

    photoPending.hidden =
      !item.image || Boolean(image);

    if (image) {
      exhibitImage.src = image;

      exhibitImage.alt = item.title;

      photoButton.hidden = false;

      placeholder.hidden = true;

      photoHint.hidden = false;
    } else {
      exhibitImage.removeAttribute("src");

      exhibitImage.alt = "";

      photoButton.hidden = true;

      placeholder.hidden = false;

      photoHint.hidden = true;
    }

    exhibitFrame.classList.toggle(
      "museum-exhibit-frame--photo",
      Boolean(image)
    );

    // Display an optional song link.

    listenLink.hidden = true;

    listenLink.removeAttribute("href");

    if (item.link) {
      try {
        const url = new URL(item.link);

        if (
          url.protocol === "https:" ||
          url.protocol === "http:"
        ) {
          listenLink.href = url.href;

          listenLink.hidden = false;
        }
      } catch {
        // Ignore invalid or incomplete URLs.
      }
    }

    // Update navigation.

    exhibitCounter.textContent =
      `${currentExhibitIndex + 1} / ${room.exhibits.length}`;

    previousButton.disabled =
      room.exhibits.length < 2;

    nextButton.disabled =
      room.exhibits.length < 2;

    renderDots();

    // Animate the new exhibit.

    if (animate) {
      exhibit.classList.remove(
        "museum-exhibit--revealing"
      );

      void exhibit.offsetWidth;

      exhibit.classList.add(
        "museum-exhibit--revealing"
      );
    }
  }

  // ========================================
  // EXHIBIT NAVIGATION DOTS
  // ========================================

  function renderDots(): void {
    const room = getCurrentRoom();

    if (!room) return;

    dots.replaceChildren();

    room.exhibits.forEach((item, index) => {
      const dot =
        document.createElement("button");

      dot.type = "button";

      dot.className =
        "museum-exhibit-dot";

      const active =
        currentExhibitIndex === index;

      dot.classList.toggle(
        "museum-exhibit-dot--active",
        active
      );

      dot.setAttribute(
        "aria-label",
        `View exhibit: ${item.title}`
      );

      dot.setAttribute(
        "aria-pressed",
        String(active)
      );

      dot.addEventListener("click", () => {
        showExhibit(index);
      });

      dots.append(dot);
    });
  }

  // ========================================
  // PHOTOGRAPH LIGHTBOX
  // ========================================

  photoButton.addEventListener("click", () => {
    const room = getCurrentRoom();

    const item =
      room?.exhibits[currentExhibitIndex];

    if (!item) return;

    const image =
      getMuseumImage(item.image);

    if (!image) return;

    lightboxImage.src = image;

    lightboxImage.alt = item.title;

    lightboxCaption.textContent =
      item.title;

    if (!lightbox.open) {
      lightbox.showModal();
    }
  });

  lightboxClose.addEventListener(
    "click",
    () => {
      lightbox.close();
    }
  );

  lightbox.addEventListener(
    "click",
    (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    }
  );

  // ========================================
  // NAVIGATION EVENTS
  // ========================================

  previousButton.addEventListener(
    "click",
    () => {
      showExhibit(
        currentExhibitIndex - 1
      );
    }
  );

  nextButton.addEventListener(
    "click",
    () => {
      showExhibit(
        currentExhibitIndex + 1
      );
    }
  );

  backButton.addEventListener(
    "click",
    closeRoom
  );

  nextRoomButton.addEventListener(
    "click",
    () => {
      if (
        currentRoomIndex >=
        museumRooms.length - 1
      ) {
        closeRoom();
      } else {
        openRoom(
          currentRoomIndex + 1
        );
      }
    }
  );

  return section;
}