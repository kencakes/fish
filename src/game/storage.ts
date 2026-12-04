import type { FishState } from "../types/fish";

const STORAGE_KEY = "best-fish-in-the-sea-v1";

export function saveState(state: FishState): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.warn("Could not save fish state:", error);
  }
}

export function loadState(): Partial<FishState> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) ?? {} : {};
  } catch {
    return {};
  }
}