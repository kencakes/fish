import { getState, updateState } from "./state";
import { playEffect } from "./effects";

import { oceanSearchVerdicts } from "../data/oceanSearch";
import { randomItem } from "../utils/random";

export function completeOceanSearch(): string {
  const state = getState();

  const verdict = randomItem(oceanSearchVerdicts);

  updateState({
    oceanSearches: state.oceanSearches + 1,

    currentMessage:
      "Confirmed: you're still my favourite fish in the entire world. ♡",
  });

  playEffect("hearts");

  return verdict;
}