import type { FishAction } from "../types/actions";

import { getState, updateState } from "./state";
import { playEffect } from "./effects";

import { compliments } from "../data/compliments";
import { loveNotes } from "../data/loveNotes";
import { actionMessages } from "../data/actionMessages";

import { randomItem } from "../utils/random";

export function kissFish(): void {
  const state = getState();

  updateState({
    kisses: state.kisses + 1,
    currentMessage: randomItem(actionMessages.kiss),
  });

  playEffect("kisses");
}

export function washFish(): void {
  const state = getState();

  updateState({
    cleanliness: 100,
    washes: state.washes + 1,
    currentMessage: randomItem(actionMessages.wash),
  });

  playEffect("bubbles");

  window.setTimeout(() => {
    playEffect("sparkles");
  }, 800);
}

export function feedFish(): void {
  const state = getState();

  updateState({
    fullness: Math.min(100, state.fullness + 15),
    feedings: state.feedings + 1,
    currentMessage: randomItem(actionMessages.feed),
  });

  playEffect("food");
}

export function cuddleFish(): void {
  const state = getState();

  updateState({
    cuddles: state.cuddles + 1,
    currentMessage: randomItem(actionMessages.cuddle),
  });

  playEffect("hearts");
}

export function adoreFish(): void {
  const state = getState();

  updateState({
    adorations: state.adorations + 1,
    currentLoveNote: randomItem(loveNotes),
    currentMessage: randomItem(actionMessages.adore),
  });

  playEffect("hearts");
}

export function toggleSleep(): void {
  const state = getState();

  const isSleeping = !state.isSleeping;

  updateState({
    isSleeping,

    bedtimes: state.bedtimes + (isSleeping ? 1 : 0),

    currentMessage: isSleeping
      ? "Sweet dreams, my beautiful boy."
      : "Good morning, my sunshine!",
  });

  playEffect(isSleeping ? "sleep" : "sunshine");
}

export function petFish(): void {
  const state = getState();

  updateState({
    pats: state.pats + 1,
    currentMessage: randomItem(actionMessages.pet),
  });

  playEffect("pets");
}

export function complimentFish(): void {
  const state = getState();

  updateState({
    compliments: state.compliments + 1,
    currentMessage: randomItem(compliments),
  });

  playEffect("sparkles");
}

export const fishActions: Record<
  FishAction,
  () => void
> = {
  kiss: kissFish,
  wash: washFish,
  feed: feedFish,
  cuddle: cuddleFish,
  adore: adoreFish,
  sleep: toggleSleep,
  pet: petFish,
  compliment: complimentFish,
};