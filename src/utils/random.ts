export function randomItem<T>(
  items: readonly T[]
): T {
  if (items.length === 0) {
    throw new Error("Cannot select from an empty array.");
  }

  const index = Math.floor(
    Math.random() * items.length
  );

  return items[index]!;
}

export function randomBetween(
  min: number,
  max: number
): number {
  return Math.random() * (max - min) + min;
}