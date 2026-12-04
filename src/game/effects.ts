import type { EffectType } from "../types/actions";

type EffectListener = (effect: EffectType) => void;

const listeners = new Set<EffectListener>();

export function playEffect(effect: EffectType): void {
  listeners.forEach((listener) => {
    listener(effect);
  });
}

export function subscribeToEffects(
  listener: EffectListener
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}