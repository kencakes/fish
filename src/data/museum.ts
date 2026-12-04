export interface MuseumExhibit {
  id: string;
  icon: string;
  title: string;
  caption: string;

  description?: string;
  image?: string;
  date?: string;
  quote?: string;
  artist?: string;
  link?: string;
}

export interface MuseumRoom {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  exhibits: MuseumExhibit[];
}

export const museumRooms: MuseumRoom[] = [
  // ========================================
  // ROOM 1: THE HANDSOME GALLERY
  // ========================================

  {
    id: "gallery",
    icon: "🖼️",
    title: "The handsome gallery",
    subtitle: "My favourite pictures of you",

    description:
      "An exclusive exhibition featuring the most beautiful man in my world.",

    exhibits: [
      {
        id: "portrait-1",
        icon: "🌹",
        title: "My favourite face",

        caption:
          "A face I could admire for hours without ever growing tired of it.",

        description:
          "Every little feature, every expression, every detail. I adore the face that belongs to you.",

        image: "portrait-1.jpg",
      },
      {
        id: "portrait-2",
        icon: "💪",
        title: "My handsome gym bro",

        caption:
          "A particularly attractive specimen.",

        description:
          "I admire your physique, your dedication and the handsome man behind all that effort.",

        image: "portrait-2.jpg",
      },
      {
        id: "portrait-3",
        icon: "✨",
        title: "Effortlessly handsome",

        caption:
          "Somehow beautiful without even trying.",

        description:
          "You don't need a special occasion, perfect lighting or a particular outfit for me to find you attractive.",

        image: "portrait-3.jpg",
      },
      {
        id: "portrait-4",
        icon: "☺️",
        title: "My favourite smile",

        caption:
          "One of the loveliest sights in my world.",

        description:
          "I hope I get to see this beautiful smile a million more times.",

        image: "portrait-4.jpg",
      },
      {
        id: "portrait-5",
        icon: "👀",
        title: "Those beautiful eyes",

        caption:
          "My favourite eyes to look into.",

        image: "portrait-5.jpg",
      },
      {
        id: "portrait-6",
        icon: "👑",
        title: "A masterpiece",

        caption:
          "The museum's most treasured work of art.",

        description:
          "Artist: nature. Admirer: your girlfriend. Value: beyond estimation.",

        image: "portrait-6.jpg",
      },
    ],
  },

  // ========================================
  // ROOM 2: WORDS WORTH KEEPING
  // ========================================

  {
    id: "words",
    icon: "💬",
    title: "Words worth keeping",
    subtitle: "Messages and conversations",

    description:
      "A little archive of words too precious, adorable or meaningful to forget.",

    exhibits: [
      {
        id: "message-1",
        icon: "💗",
        title: "A message I treasure",

        caption:
          "Reserved for one of my favourite messages from you.",

        image: "message-1.png",

        // Add his actual message here:
        // quote: "Your favourite message",
      },
      {
        id: "message-2",
        icon: "😂",
        title: "Something that made me laugh",

        caption:
          "For the little things you say that make me smile.",

        image: "message-2.png",
      },
      {
        id: "message-3",
        icon: "🧠",
        title: "A beautiful conversation",

        caption:
          "For the conversations that remind me how much I adore your mind.",

        image: "message-3.png",
      },
      {
        id: "message-4",
        icon: "🫂",
        title: "Words that felt like a hug",

        caption:
          "For the words that made me feel understood, appreciated or loved.",

        image: "message-4.png",
      },
    ],
  },

  // ========================================
  // ROOM 3: THE BUTTERFLY COLLECTION
  // ========================================

  {
    id: "butterflies",
    icon: "🦋",
    title: "The butterfly collection",
    subtitle: "Moments that made me fall for you",

    description:
      "A collection of the little things that make my heart flutter.",

    exhibits: [
      {
        id: "butterfly-1",
        icon: "🦋",
        title: "The handsome butterfly",

        caption:
          "For the moments when I look at you and realise all over again how attractive you are.",

        description:
          "Sometimes simply looking at you is enough to give me butterflies.",
      },
      {
        id: "butterfly-2",
        icon: "🦋",
        title: "The intelligent butterfly",

        caption:
          "For the moments when your beautiful mind captivates me.",

        description:
          "I love listening to your thoughts, ideas and the things that interest you.",
      },
      {
        id: "butterfly-3",
        icon: "🦋",
        title: "The affectionate butterfly",

        caption:
          "For your little expressions of love and tenderness.",

        description:
          "The little things can mean so much more than you realise.",
      },
      {
        id: "butterfly-4",
        icon: "🦋",
        title: "The passionate butterfly",

        caption:
          "For the moments when you talk about something you genuinely love.",

        description:
          "Seeing you enthusiastic about your interests makes you even more attractive to me.",
      },
      {
        id: "butterfly-5",
        icon: "🦋",
        title: "The romantic butterfly",

        caption:
          "For the little moments that make me fall for you again.",
      },
      {
        id: "butterfly-6",
        icon: "🦋",
        title: "The entirely-you butterfly",

        caption:
          "For all the little things that make you, you.",

        description:
          "Sometimes it isn't anything particular you do. It's simply the fact that you're you.",
      },
    ],
  },

  // ========================================
  // ROOM 4: THE SOUNDTRACK OF US
  // ========================================

  {
    id: "soundtrack",
    icon: "🎧",
    title: "The soundtrack of us",
    subtitle: "Songs with a meaning",

    description:
      "Music that reminds me of you, expresses my feelings or belongs to the little world we share.",

    exhibits: [
      {
        id: "song-1",
        icon: "🎵",
        title: "A song that reminds me of you",

        caption:
          "Reserved for a song that makes me think of my handsome boy.",

        // Replace the title with the actual song.
        // artist: "Artist name",
        // image: "album-1.jpg",
        // link: "https://open.spotify.com/track/...",
      },
      {
        id: "song-2",
        icon: "🎧",
        title: "A song from your playlist",

        caption:
          "A little piece of your wonderful music taste.",
      },
      {
        id: "song-3",
        icon: "💌",
        title: "A song I'd dedicate to you",

        caption:
          "For the things that music sometimes expresses so beautifully.",
      },
      {
        id: "song-4",
        icon: "🌙",
        title: "A song for quiet moments",

        caption:
          "Something to listen to while imagining being close to you.",
      },
    ],
  },

  // ========================================
  // ROOM 5: OUR LITTLE TREASURES
  // ========================================

  {
    id: "treasures",
    icon: "🐚",
    title: "Our little treasures",
    subtitle: "Favourite shared memories",

    description:
      "Not everything precious needs to be made of gold. Sometimes the smallest memories are the most valuable.",

    exhibits: [
      {
        id: "treasure-1",
        icon: "🎮",
        title: "Our gaming memories",

        caption:
          "A little display reserved for our favourite gaming moments.",

        description:
          "For the victories, defeats, funny moments and memories worth keeping.",
      },
      {
        id: "treasure-2",
        icon: "😂",
        title: "Our inside jokes",

        caption:
          "Things that might make absolutely no sense to anybody else.",

        description:
          "A little corner of the museum for the silly things that belong to us.",
      },
      {
        id: "treasure-3",
        icon: "🎧",
        title: "Our musical moments",

        caption:
          "Discovering songs, sharing playlists and appreciating music together.",
      },
      {
        id: "treasure-4",
        icon: "💬",
        title: "Our little conversations",

        caption:
          "For the ordinary conversations that become unexpectedly precious.",
      },
      {
        id: "treasure-5",
        icon: "🐟",
        title: "The best fish in the sea",

        caption:
          "An entire little website created for one particularly handsome man.",

        description:
          "A rather unusual but very affectionate expression of how much I adore you.",
      },
    ],
  },

  // ========================================
  // ROOM 6: THE UNWRITTEN FUTURE
  // ========================================

  {
    id: "future",
    icon: "💍",
    title: "The unwritten future",
    subtitle: "Things I dream of doing together",

    description:
      "A collection of memories that haven't happened yet, but that I would love to create with you.",

    exhibits: [
      {
        id: "future-1",
        icon: "☕",
        title: "Quiet mornings",

        caption:
          "Slow mornings, sleepy faces and enjoying the little things together.",
      },
      {
        id: "future-2",
        icon: "🎮",
        title: "Gaming nights",

        caption:
          "Playing games together, laughing and staying up a little too late.",
      },
      {
        id: "future-3",
        icon: "🎧",
        title: "Sharing music",

        caption:
          "Listening to our favourite albums and discovering new songs together.",
      },
      {
        id: "future-4",
        icon: "🏋️",
        title: "Little gym dates",

        caption:
          "Sharing an interest with my exceptionally handsome gym bro.",
      },
      {
        id: "future-5",
        icon: "🌍",
        title: "Exploring the world",

        caption:
          "Discovering new places and collecting little adventures together.",
      },
      {
        id: "future-6",
        icon: "🍝",
        title: "Cooking together",

        caption:
          "Making something delicious, being silly in the kitchen and enjoying it together.",
      },
      {
        id: "future-7",
        icon: "🌙",
        title: "Quiet evenings",

        caption:
          "Cuddles, conversations, good music and the comfort of being together.",
      },
      {
        id: "future-8",
        icon: "💍",
        title: "A beautiful future",

        caption:
          "Building something meaningful together, one little memory at a time.",

        description:
          "Not every beautiful moment needs to be extraordinary. I look forward to the ordinary ones with you, too.",
      },
    ],
  },
];