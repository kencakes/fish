import type { FishState } from "../types/fish";

import { loadState, saveState } from "./storage";
import { loveNotes } from "../data/loveNotes";

const initialState: FishState = {
  cleanliness: 75,
  fullness: 70,

  kisses: 0,
  cuddles: 0,
  pats: 0,

  washes: 0,
  feedings: 0,
  bedtimes: 0,
  compliments: 0,
  oceanSearches: 0,
  adorations: 0,
  scans: 0,

  fishComparisons: 0,
  comparedFish: [],

  discoveredReasons: [],
  currentReason: null,
  reasonsRevealed: 0,

  isSleeping: false,

  currentMessage:
    "The most handsome boy in the ocean ♡",

  currentLoveNote: loveNotes[0]!,

  currentOutfit: null,
  wornOutfits: [],
};

let state: FishState = {
  ...initialState,
  ...loadState(),
};

type Listener = (
  state: Readonly<FishState>
) => void;

const listeners = new Set<Listener>();

export function getState(): Readonly<FishState> {
  return {
    ...state,
    wornOutfits: [...state.wornOutfits],
    discoveredReasons: [...state.discoveredReasons],
    comparedFish: [...state.comparedFish],
  };
}

export function updateState(
  changes: Partial<FishState>
): void {
  state = {
    ...state,
    ...changes,
  };

  saveState(state);

  listeners.forEach((listener) => {
    listener(getState());
  });
}

export function subscribe(
  listener: Listener
): () => void {
  listeners.add(listener);

  listener(getState());

  return () => {
    listeners.delete(listener);
  };
}