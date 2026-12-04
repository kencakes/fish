export interface RadioTrack {
  id: string;
  title: string;
  artist: string;
  file: string;
  dedication?: string;
}

export interface RadioStation {
  id: string;
  icon: string;
  name: string;
  description: string;
  frequency: string;
  spotifyUrl?: string;
  tracks: RadioTrack[];
}

export const radioStations: RadioStation[] = [
  {
    id: "favourites",
    icon: "🎧",
    name: "His favourite songs",

    description:
      "The soundtrack to his handsome little life.",

    frequency: "88.8",

    spotifyUrl: "",

    tracks: [],
  },
  {
    id: "reminds-me",
    icon: "🌹",
    name: "Songs that remind me of you",

    description:
      "Every song that makes me think of my favourite boy.",

    frequency: "69.420",

    spotifyUrl: "",

    tracks: [],
  },
  {
    id: "dedications",
    icon: "💌",
    name: "Songs I'd dedicate to you",

    description:
      "Things I sometimes find easier to express through music.",

    frequency: "96.9",

    spotifyUrl: "",

    tracks: [],
  },
  {
    id: "gym",
    icon: "💪",
    name: "Gym Bro Radio",

    description:
      "For the most handsome gym bro in existence.",

    frequency: "100.0",

    spotifyUrl: "",

    tracks: [],
  },
  {
    id: "gaming",
    icon: "🎮",
    name: "Gaming sessions",

    description:
      "Music for my favourite player one.",

    frequency: "104.2",

    spotifyUrl: "",

    tracks: [],
  },
  {
    id: "late-night",
    icon: "🌙",
    name: "Late night with you",

    description:
      "Music for quiet moments, cuddles and thinking of you.",

    frequency: "108.0",

    spotifyUrl: "https://open.spotify.com/playlist/4VOtEkepd8MZA4IEfLyd4a?si=5fe97d1f63654b3b",

    tracks: [],
  },
];