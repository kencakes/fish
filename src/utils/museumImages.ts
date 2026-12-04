const museumImages = import.meta.glob<string>(
  "../assets/images/museum/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export function getMuseumImage(
  filename?: string
): string | undefined {
  if (!filename) return undefined;

  return museumImages[
    `../assets/images/museum/${filename}`
  ];
}