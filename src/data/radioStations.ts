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

    spotifyUrl: "https://open.spotify.com/playlist/1PblYGVDFyTxUvN39x1d4H?si=abd9164979e34b0d",

    tracks: [],
  },
  {
    id: "reminds-me",
    icon: "🌹",
    name: "Songs that remind me of you",

    description:
      "Every song that makes me think of my favourite boy.",

    frequency: "69.420",

    spotifyUrl: "https://open.spotify.com/playlist/2aM4Bf6WfKBeyLKnRo2av0?si=c7909c68c5664404",

    tracks: [],
  },
  {
    id: "dedications",
    icon: "💌",
    name: "Songs I'd dedicate to you",

    description:
      "Things I sometimes find easier to express through music.",

    frequency: "96.9",

    spotifyUrl: "https://open.spotify.com/playlist/34YXCaYQHyVOrJXUaODlVb?si=21479855c4c64fdf",

    tracks: [],
  },
  {
    id: "gym",
    icon: "💪",
    name: "Gym Bro Radio",

    description:
      "For the most handsome gym bro in existence.",

    frequency: "100.0",

    spotifyUrl: "https://open.spotify.com/playlist/7mPXFR1UpdYIBdss90L2hz?si=a2706b73a4e84384",

    tracks: [],
  },
  {
    id: "gaming",
    icon: "🎮",
    name: "Gaming sessions",

    description:
      "Music for my favourite player one.",

    frequency: "104.2",

    spotifyUrl: "https://open.spotify.com/playlist/3uMJ8BpvTwZmA2XQH8yCQs?si=125d7118616e4bff",

    tracks: [],
  },
  {
    id: "late-night",
    icon: "🌙",
    name: "Late night with you",

    description:
      "Music for quiet moments, cuddles and thinking of you.",

    frequency: "108.0",

    spotifyUrl: "https://open.spotify.com/playlist/0BzE7j0lHMuHsQejNZANJG?si=ef3d0605411c4552",

    tracks: [],
  },
];