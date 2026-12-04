import {
  reasonsILoveYou,
  type LoveReason,
} from "../data/reasonsILoveYou";

import {
  getState,
  updateState,
} from "./state";

import { playEffect } from "./effects";
import { randomItem } from "../utils/random";

export function revealReason(): LoveReason {
  const state = getState();

  const undiscovered = reasonsILoveYou.filter(
    (reason) =>
      !state.discoveredReasons.includes(reason.id)
  );

  let availableReasons =
    undiscovered.length > 0
      ? undiscovered
      : reasonsILoveYou.filter(
          (reason) =>
            reason.id !== state.currentReason
        );

  if (availableReasons.length === 0) {
    availableReasons = reasonsILoveYou;
  }

  const reason = randomItem(availableReasons);

  const discoveredReasons = [
    ...new Set([
      ...state.discoveredReasons,
      reason.id,
    ]),
  ];

  updateState({
    discoveredReasons,

    currentReason: reason.id,

    reasonsRevealed: state.reasonsRevealed + 1,

    currentMessage:
      "Another little reminder of how much I adore you. ♡",
  });

  playEffect("hearts");

  return reason;
}

export function getCollectedReasons(): LoveReason[] {
  const state = getState();

  return reasonsILoveYou.filter(
    (reason) =>
      state.discoveredReasons.includes(reason.id)
  );
}

export function getCurrentReason(): LoveReason | undefined {
  const state = getState();

  return reasonsILoveYou.find(
    (reason) =>
      reason.id === state.currentReason
  );
}