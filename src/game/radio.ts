export interface RadioState {
  stationId: string;
  volume: number;
  shuffle: boolean;
  isPlaying: boolean;
}

const STORAGE_KEY = "handsome-fish-radio";

const initialState: RadioState = {
  stationId: "favourites",
  volume: 0.65,
  shuffle: false,
  isPlaying: false,
};

function loadRadioState(): RadioState {
  try {
    const saved = localStorage.getItem(
      STORAGE_KEY
    );

    if (!saved) {
      return { ...initialState };
    }

    const parsed = JSON.parse(saved);

    return {
      stationId:
        typeof parsed.stationId === "string"
          ? parsed.stationId
          : initialState.stationId,

      volume:
        typeof parsed.volume === "number" &&
        Number.isFinite(parsed.volume)
          ? Math.max(
              0,
              Math.min(1, parsed.volume)
            )
          : initialState.volume,

      shuffle:
        typeof parsed.shuffle === "boolean"
          ? parsed.shuffle
          : false,

      // Never autoplay music on page load.

      isPlaying: false,
    };
  } catch {
    return { ...initialState };
  }
}

let state = loadRadioState();

type RadioListener = (
  state: Readonly<RadioState>
) => void;

const listeners = new Set<RadioListener>();

export function getRadioState():
  Readonly<RadioState> {
  return { ...state };
}

export function updateRadioState(
  changes: Partial<RadioState>
): void {
  state = {
    ...state,
    ...changes,
  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        stationId: state.stationId,
        volume: state.volume,
        shuffle: state.shuffle,
      })
    );
  } catch {
    // Continue working if storage is unavailable.
  }

  listeners.forEach((listener) => {
    listener(getRadioState());
  });
}

export function subscribeToRadio(
  listener: RadioListener
): () => void {
  listeners.add(listener);

  listener(getRadioState());

  return () => {
    listeners.delete(listener);
  };
}