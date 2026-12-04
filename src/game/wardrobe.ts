import type { OutfitId } from "../types/outfit";

import { outfits } from "../data/outfits";
import { getState, updateState } from "./state";
import { playEffect } from "./effects";

export function equipOutfit(id: OutfitId): void {
  const outfit = outfits.find(
    (item) => item.id === id
  );

  if (!outfit) return;

  const state = getState();

  const wornOutfits = [
    ...new Set([
      ...state.wornOutfits,
      id,
    ]),
  ];

  updateState({
    currentOutfit: id,
    wornOutfits,
    currentMessage: outfit.message,
  });

  playEffect("sparkles");
}

export function removeOutfit(): void {
  updateState({
    currentOutfit: null,
    currentMessage:
      "Naturally handsome. No accessories needed.",
  });

  playEffect("hearts");
}