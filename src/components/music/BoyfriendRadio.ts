import {
  radioStations,
  type RadioTrack,
} from "../../data/radioStations";

import {
  getRadioState,
  updateRadioState,
  subscribeToRadio,
} from "../../game/radio";

import {
  getMusicFile,
} from "../../utils/musicFiles";

import "./radio.css";

export function BoyfriendRadio(): HTMLElement {
  const section =
    document.createElement("section");

  section.className = "boyfriend-radio";

  section.innerHTML = `
    <div class="radio-eyebrow">
      Broadcasting across all seven seas
    </div>

    <h2 class="radio-title">
      Handsome Fish FM
    </h2>

    <p class="radio-subtitle">
      For the boy with impeccable music taste.
    </p>

    <div class="radio-ornament">
      ───── ♫ ─────
    </div>

    <div class="radio-player">

      <div class="radio-turntable">

        <div class="radio-vinyl">

          <div class="radio-vinyl-grooves"></div>

          <div class="radio-vinyl-label">

            <span class="radio-record-heart">
              ♡
            </span>

            <span class="radio-record-hole"></span>

          </div>

        </div>

        <div class="radio-tonearm">

          <div class="radio-tonearm-base"></div>

          <div class="radio-tonearm-stick"></div>

          <div class="radio-tonearm-needle"></div>

        </div>

        <div class="radio-turntable-brand">
          HF · FM
        </div>

        <div class="radio-power-light"></div>

        <span class="radio-turntable-sparkle">
          ✧
        </span>

      </div>

      <div class="radio-display">

        <div class="radio-display-top">

          <span class="radio-on-air">
            <i></i>
            <span class="radio-status">
              Standby
            </span>
          </span>

          <span class="radio-frequency"></span>

        </div>

        <div class="radio-station-icon"></div>

        <span class="radio-display-label">
          Selected station
        </span>

        <h3 class="radio-station-name"></h3>

        <p class="radio-station-description"></p>

        <div class="radio-equalizer">

          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>

      <div class="radio-source-switch" hidden>

        <button
          type="button"
          class="radio-source-local"
        >
          ♫ Local music
        </button>

        <button
          type="button"
          class="radio-source-spotify"
        >
          Spotify
        </button>

      </div>

      <div class="radio-local-player" hidden>

        <div class="radio-now-playing">

          <span class="radio-display-label">
            Now playing
          </span>

          <h4 class="radio-track-title"></h4>

          <p class="radio-track-artist"></p>

        </div>

        <div class="radio-progress">

          <input
            class="radio-seek"
            type="range"
            min="0"
            max="100"
            value="0"
            aria-label="Playback position"
          />

          <div class="radio-time-row">

            <span class="radio-current-time">
              0:00
            </span>

            <span class="radio-duration">
              0:00
            </span>

          </div>

        </div>

        <div class="radio-controls">

          <button
            class="radio-shuffle"
            type="button"
            aria-label="Shuffle"
            aria-pressed="false"
            title="Shuffle"
          >
            ⇄
          </button>

          <button
            class="radio-previous"
            type="button"
            aria-label="Previous song"
          >
            ❮❮
          </button>

          <button
            class="radio-play"
            type="button"
            aria-label="Play music"
          >
            ▶
          </button>

          <button
            class="radio-next"
            type="button"
            aria-label="Next song"
          >
            ❯❯
          </button>

        </div>

        <div class="radio-volume-row">

          <span>🔈</span>

          <input
            class="radio-volume"
            type="range"
            min="0"
            max="100"
            value="65"
            aria-label="Volume"
          />

          <span>🔊</span>

          <span class="radio-volume-value">
            65%
          </span>

        </div>

        <p
          class="radio-playback-error"
          aria-live="polite"
          hidden
        ></p>

        <div class="radio-track-list"></div>

      </div>

      <div class="radio-spotify-player" hidden>

        <div class="radio-spotify-container"></div>

        <p class="radio-spotify-caption">
          Listen to this station through Spotify.
        </p>

      </div>

      <div class="radio-empty" hidden>

        <span class="radio-empty-icon">
          🎶
        </span>

        <p>
          This little station is waiting
          for its favourite songs.
        </p>

        <span>
          A playlist curated especially for you.
        </span>

      </div>

    </div>

    <div class="radio-dedication" hidden>

      <div class="radio-dedication-icon">
        💌
      </div>

      <span class="radio-display-label">
        A special dedication
      </span>

      <p class="radio-dedication-message"></p>

      <span class="radio-dedication-signature">
        With love, your girlfriend ♡
      </span>

    </div>

    <h3 class="radio-stations-heading">
      Tune into another frequency
    </h3>

    <div class="radio-station-list"></div>

    <div class="radio-footer">

      <span>♫ ♡ ♫</span>

      <p>
        Every frequency leads back to you.
      </p>

      <small>
        An ocean full of music.
        One very handsome listener.
      </small>

    </div>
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

  const stationList =
    find(".radio-station-list");

  const stationName =
    find(".radio-station-name");

  const stationDescription =
    find(".radio-station-description");

  const stationIcon =
    find(".radio-station-icon");

  const frequency =
    find(".radio-frequency");

  const status =
    find(".radio-status");

  const localPlayer =
    find(".radio-local-player");

  const spotifyPlayer =
    find(".radio-spotify-player");

  const spotifyContainer =
    find(".radio-spotify-container");

  const empty =
    find(".radio-empty");

  const sourceSwitch =
    find(".radio-source-switch");

  const localSourceButton =
    find<HTMLButtonElement>(
      ".radio-source-local"
    );

  const spotifySourceButton =
    find<HTMLButtonElement>(
      ".radio-source-spotify"
    );

  const trackTitle =
    find(".radio-track-title");

  const trackArtist =
    find(".radio-track-artist");

  const playButton =
    find<HTMLButtonElement>(
      ".radio-play"
    );

  const previousButton =
    find<HTMLButtonElement>(
      ".radio-previous"
    );

  const nextButton =
    find<HTMLButtonElement>(
      ".radio-next"
    );

  const shuffleButton =
    find<HTMLButtonElement>(
      ".radio-shuffle"
    );

  const volume =
    find<HTMLInputElement>(
      ".radio-volume"
    );

  const volumeValue =
    find(".radio-volume-value");

  const seek =
    find<HTMLInputElement>(
      ".radio-seek"
    );

  const currentTime =
    find(".radio-current-time");

  const duration =
    find(".radio-duration");

  const trackList =
    find(".radio-track-list");

  const playbackError =
    find(".radio-playback-error");

  const dedication =
    find(".radio-dedication");

  const dedicationMessage =
    find(".radio-dedication-message");

  // ========================================
  // LOCAL AUDIO PLAYER
  // ========================================

  const audio = new Audio();

  audio.preload = "metadata";

  audio.volume = getRadioState().volume;

  const stationButtons:
    HTMLButtonElement[] = [];

  let currentStationIndex = Math.max(
    0,
    radioStations.findIndex(
      (station) =>
        station.id ===
        getRadioState().stationId
    )
  );

  let currentTrackIndex = 0;

  let currentTracks: RadioTrack[] = [];

  let spotifyEmbedUrl = "";

  let source: "local" | "spotify" =
    "local";

  // ========================================
  // HELPERS
  // ========================================

  function formatTime(
    seconds: number
  ): string {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const minutes = Math.floor(
      seconds / 60
    );

    const remaining = Math.floor(
      seconds % 60
    );

    return `${minutes}:${String(
      remaining
    ).padStart(2, "0")}`;
  }

  function showError(
    message: string
  ): void {
    playbackError.textContent = message;

    playbackError.hidden = !message;
  }

  function getSpotifyEmbedUrl(
    value?: string
  ): string {
    if (!value) return "";

    try {
      const url = new URL(value);

      if (
        url.hostname !== "open.spotify.com" ||
        url.protocol !== "https:"
      ) {
        return "";
      }

      const match = url.pathname.match(
        /\/(playlist|album|track)\/([a-zA-Z0-9]+)\/?$/
      );

      if (!match) return "";

      return (
        `https://open.spotify.com/embed/` +
        `${match[1]}/${match[2]}`
      );
    } catch {
      return "";
    }
  }

  // ========================================
  // CREATE STATION CARDS
  // ========================================

  radioStations.forEach(
    (station, index) => {
      const button =
        document.createElement("button");

      button.type = "button";

      button.className =
        "radio-station-card";

      button.innerHTML = `
        <span class="radio-card-icon"></span>

        <span class="radio-card-details">

          <strong class="radio-card-name"></strong>

          <span class="radio-card-description"></span>

          <span class="radio-card-frequency"></span>

        </span>

        <span class="radio-card-indicator">
          ♫
        </span>
      `;

      button.querySelector(
        ".radio-card-icon"
      )!.textContent = station.icon;

      button.querySelector(
        ".radio-card-name"
      )!.textContent = station.name;

      button.querySelector(
        ".radio-card-description"
      )!.textContent =
        station.description;

      button.querySelector(
        ".radio-card-frequency"
      )!.textContent =
        `${station.frequency} FM`;

      button.addEventListener(
        "click",
        () => {
          selectStation(index);
        }
      );

      stationButtons.push(button);

      stationList.append(button);
    }
  );

  // ========================================
  // SELECT A RADIO STATION
  // ========================================

  function selectStation(
    index: number
  ): void {
    const station = radioStations[index];

    if (!station) return;

    audio.pause();

    audio.removeAttribute("src");

    audio.load();

    spotifyContainer.replaceChildren();

    currentStationIndex = index;

    currentTrackIndex = 0;

    // Only include audio files that exist.

    currentTracks = station.tracks.filter(
      (track) =>
        Boolean(getMusicFile(track.file))
    );

    spotifyEmbedUrl =
      getSpotifyEmbedUrl(
        station.spotifyUrl
      );

    stationName.textContent =
      station.name;

    stationDescription.textContent =
      station.description;

    stationIcon.textContent =
      station.icon;

    frequency.textContent =
      `${station.frequency} FM`;

    dedication.hidden = true;

    stationButtons.forEach(
      (button, i) => {
        const active =
          i === currentStationIndex;

        button.classList.toggle(
          "radio-station-card--active",
          active
        );

        button.setAttribute(
          "aria-pressed",
          String(active)
        );
      }
    );

    updateRadioState({
      stationId: station.id,
      isPlaying: false,
    });

    sourceSwitch.hidden = !(
      currentTracks.length > 0 &&
      spotifyEmbedUrl
    );

    if (currentTracks.length > 0) {
      selectSource("local");
    } else if (spotifyEmbedUrl) {
      selectSource("spotify");
    } else {
      localPlayer.hidden = true;

      spotifyPlayer.hidden = true;

      empty.hidden = false;
    }
  }

  // ========================================
  // SWITCH MUSIC SOURCES
  // ========================================

  function selectSource(
    value: "local" | "spotify"
  ): void {
    if (
      value === "local" &&
      currentTracks.length === 0
    ) {
      return;
    }

    if (
      value === "spotify" &&
      !spotifyEmbedUrl
    ) {
      return;
    }

    audio.pause();

    updateRadioState({
      isPlaying: false,
    });

    source = value;

    empty.hidden = true;

    dedication.hidden = true;

    localPlayer.hidden =
      source !== "local";

    spotifyPlayer.hidden =
      source !== "spotify";

    localSourceButton.classList.toggle(
      "radio-source--active",
      source === "local"
    );

    spotifySourceButton.classList.toggle(
      "radio-source--active",
      source === "spotify"
    );

    localSourceButton.setAttribute(
      "aria-pressed",
      String(source === "local")
    );

    spotifySourceButton.setAttribute(
      "aria-pressed",
      String(source === "spotify")
    );

    // Removing the iframe also stops its player.

    spotifyContainer.replaceChildren();

    if (source === "local") {
      loadTrack(currentTrackIndex);
    } else {
      const iframe =
        document.createElement("iframe");

      iframe.src = spotifyEmbedUrl;

      iframe.title =
        "Handsome Fish FM Spotify player";

      iframe.width = "100%";

      iframe.height = "352";

      iframe.loading = "lazy";

      iframe.allow =
        "autoplay; clipboard-write; " +
        "encrypted-media; fullscreen; " +
        "picture-in-picture";

      iframe.allowFullscreen = true;

      spotifyContainer.append(iframe);
    }
  }

  localSourceButton.addEventListener(
    "click",
    () => {
      selectSource("local");
    }
  );

  spotifySourceButton.addEventListener(
    "click",
    () => {
      selectSource("spotify");
    }
  );

  // ========================================
  // LOAD A LOCAL TRACK
  // ========================================

  function loadTrack(
    index: number,
    autoplay: boolean = false
  ): void {
    if (!currentTracks.length) return;

    currentTrackIndex =
      (index + currentTracks.length) %
      currentTracks.length;

    const track =
      currentTracks[currentTrackIndex]!;

    const file = getMusicFile(track.file);

    if (!file) return;

    audio.pause();

    audio.src = file;

    audio.load();

    trackTitle.textContent =
      track.title;

    trackArtist.textContent =
      track.artist;

    seek.value = "0";

    currentTime.textContent = "0:00";

    duration.textContent = "0:00";

    showError("");

    dedicationMessage.textContent =
      track.dedication ?? "";

    dedication.hidden =
      !track.dedication;

    renderTrackList();

    if (autoplay) {
      void playMusic();
    }
  }

  // ========================================
  // PLAY AND PAUSE
  // ========================================

  async function playMusic(): Promise<void> {
    if (
      source !== "local" ||
      !currentTracks.length
    ) {
      return;
    }

    try {
      showError("");

      await audio.play();
    } catch (error) {
      if (
        error instanceof DOMException &&
        error.name === "AbortError"
      ) {
        return;
      }

      showError(
        "This song couldn't be played. " +
        "Please check its audio file."
      );
    }
  }

  playButton.addEventListener(
    "click",
    () => {
      if (audio.paused) {
        void playMusic();
      } else {
        audio.pause();
      }
    }
  );

  audio.addEventListener(
    "playing",
    () => {
      if (source !== "local") {
        audio.pause();

        return;
      }

      updateRadioState({
        isPlaying: true,
      });
    }
  );

  audio.addEventListener(
    "pause",
    () => {
      updateRadioState({
        isPlaying: false,
      });
    }
  );

  audio.addEventListener(
    "waiting",
    () => {
      updateRadioState({
        isPlaying: false,
      });
    }
  );

  audio.addEventListener(
    "error",
    () => {
      updateRadioState({
        isPlaying: false,
      });

      if (
        source === "local" &&
        audio.getAttribute("src")
      ) {
        showError(
          "Unable to load this audio file."
        );
      }
    }
  );

  // ========================================
  // NEXT AND PREVIOUS TRACK
  // ========================================

  function nextTrack(
    autoplay: boolean
  ): void {
    if (currentTracks.length < 2) {
      if (autoplay && currentTracks.length) {
        audio.currentTime = 0;

        void playMusic();
      }

      return;
    }

    if (getRadioState().shuffle) {
      const offset =
        1 + Math.floor(
          Math.random() *
          (currentTracks.length - 1)
        );

      loadTrack(
        currentTrackIndex + offset,
        autoplay
      );
    } else {
      loadTrack(
        currentTrackIndex + 1,
        autoplay
      );
    }
  }

  nextButton.addEventListener(
    "click",
    () => {
      nextTrack(!audio.paused);
    }
  );

  previousButton.addEventListener(
    "click",
    () => {
      if (audio.currentTime > 3) {
        audio.currentTime = 0;

        return;
      }

      loadTrack(
        currentTrackIndex - 1,
        !audio.paused
      );
    }
  );

  audio.addEventListener(
    "ended",
    () => {
      updateRadioState({
        isPlaying: false,
      });

      nextTrack(true);
    }
  );

  // ========================================
  // SHUFFLE
  // ========================================

  shuffleButton.addEventListener(
    "click",
    () => {
      updateRadioState({
        shuffle:
          !getRadioState().shuffle,
      });
    }
  );

  // ========================================
  // VOLUME
  // ========================================

  volume.addEventListener(
    "input",
    () => {
      const newVolume =
        Number(volume.value) / 100;

      audio.volume = newVolume;

      updateRadioState({
        volume: newVolume,
      });
    }
  );

  // ========================================
  // PLAYBACK PROGRESS
  // ========================================

  audio.addEventListener(
    "timeupdate",
    () => {
      currentTime.textContent =
        formatTime(audio.currentTime);

      duration.textContent =
        formatTime(audio.duration);

      if (
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      ) {
        seek.value = String(
          audio.currentTime /
          audio.duration *
          100
        );
      }
    }
  );

  audio.addEventListener(
    "loadedmetadata",
    () => {
      duration.textContent =
        formatTime(audio.duration);
    }
  );

  seek.addEventListener(
    "input",
    () => {
      if (
        !Number.isFinite(audio.duration)
      ) {
        return;
      }

      audio.currentTime =
        Number(seek.value) /
        100 *
        audio.duration;
    }
  );

  // ========================================
  // TRACK LIST
  // ========================================

  function renderTrackList(): void {
    trackList.replaceChildren();

    currentTracks.forEach(
      (track, index) => {
        const button =
          document.createElement("button");

        button.type = "button";

        button.className =
          "radio-track-button";

        button.classList.toggle(
          "radio-track-button--active",
          index === currentTrackIndex
        );

        const number =
          document.createElement("span");

        number.className =
          "radio-track-number";

        number.textContent =
          index === currentTrackIndex
            ? "♫"
            : String(index + 1);

        const details =
          document.createElement("span");

        details.className =
          "radio-track-details";

        const title =
          document.createElement("strong");

        title.textContent = track.title;

        const artist =
          document.createElement("small");

        artist.textContent = track.artist;

        details.append(title, artist);

        button.append(number, details);

        button.addEventListener(
          "click",
          () => {
            loadTrack(index, true);
          }
        );

        trackList.append(button);
      }
    );
  }

  // ========================================
  // REACT TO RADIO STATE
  // ========================================

  subscribeToRadio((state) => {
    section.classList.toggle(
      "boyfriend-radio--playing",
      state.isPlaying
    );

    status.textContent =
      state.isPlaying
        ? "Now playing"
        : "Standby";

    playButton.textContent =
      state.isPlaying ? "Ⅱ" : "▶";

    playButton.setAttribute(
      "aria-label",
      state.isPlaying
        ? "Pause music"
        : "Play music"
    );

    shuffleButton.classList.toggle(
      "radio-shuffle--active",
      state.shuffle
    );

    shuffleButton.setAttribute(
      "aria-pressed",
      String(state.shuffle)
    );

    volume.value = String(
      Math.round(state.volume * 100)
    );

    volumeValue.textContent =
      `${Math.round(
        state.volume * 100
      )}%`;
  });

  selectStation(currentStationIndex);

  return section;
}