import { getState, updateState } from "./state";
import { playEffect } from "./effects";

import { scannerVerdicts } from "../data/scannerResults";
import { randomItem } from "../utils/random";

export function completeScan(): string {
  const state = getState();

  const verdict = randomItem(scannerVerdicts);

  updateState({
    scans: state.scans + 1,

    currentMessage:
      "Warning: dangerously handsome fish detected!",
  });

  playEffect("sparkles");

  return verdict;
}