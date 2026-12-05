const musicFiles = import.meta.glob<string>(
  "../assets/music/*.{mp3,wav,ogg,m4a,flac}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export function getMusicFile(
  filename: string
): string | undefined {
  return musicFiles[
    `../assets/music/${filename}`
  ];
}