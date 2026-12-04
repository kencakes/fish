import type { Achievement } from "../types/achievement";
import type { FishState } from "../types/fish";
import { reasonsILoveYou } from "./reasonsILoveYou";
import { competitors } from "./competitors";

export function getTotalAffection(
  state: Readonly<FishState>
): number {
  return (
    state.kisses +
    state.cuddles +
    state.pats +
    state.washes +
    state.feedings +
    state.bedtimes +
    state.compliments +
    state.adorations
  );
}

export const achievements: Achievement[] = [
  {
    id: "first-love",
    icon: "💌",
    name: "The beginning of forever",
    description: "Perform your first affectionate action.",
    category: "Affection",
    target: 1,
    getProgress: getTotalAffection,
  },

  {
    id: "professional-smoocher",
    icon: "💋",
    name: "Professional smoocher",
    description: "Give him 100 kisses.",
    category: "Affection",
    target: 100,
    getProgress: (state) => state.kisses,
  },

  {
    id: "addicted-to-your-lips",
    icon: "💋",
    name: "Addicted to your lips",
    description: "Give him 1,000 kisses.",
    category: "Affection",
    target: 1000,
    getProgress: (state) => state.kisses,
  },

  {
    id: "pat-enthusiast",
    icon: "🖐️",
    name: "Pat enthusiast",
    description: "Give him 50 head pats.",
    category: "Affection",
    target: 50,
    getProgress: (state) => state.pats,
  },

  {
    id: "professional-pamperer",
    icon: "🤍",
    name: "Professional pamperer",
    description: "Give him 500 head pats.",
    category: "Affection",
    target: 500,
    getProgress: (state) => state.pats,
  },

  {
    id: "cuddle-addict",
    icon: "💗",
    name: "Certified cuddle addict",
    description: "Give him 100 cuddles.",
    category: "Affection",
    target: 100,
    getProgress: (state) => state.cuddles,
  },

  {
    id: "hopeless-romantic",
    icon: "💕",
    name: "Hopeless romantic",
    description: "Adore him 25 times.",
    category: "Affection",
    target: 25,
    getProgress: (state) => state.adorations,
  },

  {
    id: "biggest-admirer",
    icon: "🥰",
    name: "His biggest admirer",
    description: "Give him 50 compliments.",
    category: "Affection",
    target: 50,
    getProgress: (state) => state.compliments,
  },

  {
    id: "cleanest-fish",
    icon: "🫧",
    name: "Cleanest fish in the sea",
    description: "Wash him 10 times.",
    category: "Care",
    target: 10,
    getProgress: (state) => state.washes,
  },

  {
    id: "sparkling-fish",
    icon: "✨",
    name: "Absolutely sparkling",
    description: "Wash him 100 times.",
    category: "Care",
    target: 100,
    getProgress: (state) => state.washes,
  },

  {
    id: "well-fed",
    icon: "🍓",
    name: "A well-fed handsome boy",
    description: "Feed him 25 times.",
    category: "Care",
    target: 25,
    getProgress: (state) => state.feedings,
  },

  {
    id: "sweet-dreams",
    icon: "🌙",
    name: "Sweet dreams, sweetheart",
    description: "Tuck him in 10 times.",
    category: "Care",
    target: 10,
    getProgress: (state) => state.bedtimes,
  },

  {
    id: "scientifically-handsome",
    icon: "🔬",
    name: "Scientifically handsome",
    description: "Complete your first handsomeness scan.",
    category: "Beauty and fashion",
    target: 1,
    getProgress: (state) => state.scans,
  },

  {
    id: "beyond-science",
    icon: "✨",
    name: "Beyond scientific explanation",
    description: "Complete 25 handsomeness scans.",
    category: "Beauty and fashion",
    target: 25,
    getProgress: (state) => state.scans,
  },

  {
    id: "fashion-icon",
    icon: "🎀",
    name: "Fashion icon of the ocean",
    description: "Wear all six outfits.",
    category: "Beauty and fashion",
    target: 6,
    getProgress: (state) => state.wornOutfits.length,
  },

  {
    id: "royal-handsomeness",
    icon: "👑",
    name: "His royal handsomeness",
    description: "Wear the King of my heart outfit.",
    category: "Beauty and fashion",
    target: 1,
    getProgress: (state) =>
      Number(state.wornOutfits.includes("king")),
  },

  {
    id: "forever-fish",
    icon: "💍",
    name: "My forever fish",
    description: "Wear the Husband Fish outfit.",
    category: "Beauty and fashion",
    target: 1,
    getProgress: (state) =>
      Number(state.wornOutfits.includes("husband")),
  },

  {
    id: "ocean-of-love",
    icon: "🌊",
    name: "An ocean full of love",
    description: "Perform 100 acts of love.",
    category: "Milestones of love",
    target: 100,
    getProgress: getTotalAffection,
  },

  {
    id: "hopelessly-in-love",
    icon: "♾️",
    name: "Hopelessly in love",
    description: "Perform 1,000 acts of love.",
    category: "Milestones of love",
    target: 1000,
    getProgress: getTotalAffection,
  },

  {
    id: "more-than-the-ocean",
    icon: "💖",
    name: "More than the ocean",
    description: "Perform 10,000 acts of love.",
    category: "Milestones of love",
    target: 10000,
    getProgress: getTotalAffection,
  },
  {
  id: "no-fish-comes-close",
  icon: "🌊",
  name: "No fish comes close",

  description:
    "Complete your first ocean search.",

  category: "Beauty and fashion",

  target: 1,

  getProgress: (state) =>
    state.oceanSearches,
},

{
  id: "searched-the-whole-world",
  icon: "🌍",
  name: "Searched the whole world",

  description:
    "Complete 10 ocean searches.",

  category: "Beauty and fashion",

  target: 10,

  getProgress: (state) =>
    state.oceanSearches,
},
{
  id: "little-treasure",
  icon: "🐚",
  name: "A little treasure",

  description:
    "Discover your first reason why you're loved.",

  category: "Affection",

  target: 1,

  getProgress: (state) =>
    state.discoveredReasons.length,
},

{
  id: "treasure-collector",
  icon: "💎",
  name: "Treasures of my heart",

  description:
    "Discover 25 different reasons why you're loved.",

  category: "Affection",

  target: 25,

  getProgress: (state) =>
    state.discoveredReasons.length,
},

{
  id: "always-you",
  icon: "💌",
  name: "Always you",

  description:
    "Discover every reason why you're my favourite fish.",

  category: "Affection",

  target: reasonsILoveYou.length,

  getProgress: (state) =>
    state.discoveredReasons.length,
},
{
  id: "not-even-close",
  icon: "🐟",
  name: "Not even close",

  description:
    "Complete your first fish comparison.",

  category: "Beauty and fashion",

  target: 1,

  getProgress: (state) =>
    state.fishComparisons,
},

{
  id: "only-one-favourite",
  icon: "🌊",
  name: "Plenty of fish, only one favourite",

  description:
    "Compare against 5 different male fish.",

  category: "Beauty and fashion",

  target: 5,

  getProgress: (state) =>
    state.comparedFish.length,
},

{
  id: "reigning-champion",
  icon: "👑",
  name: "Still the reigning champion",

  description:
    "Compare against 10 different male fish.",

  category: "Beauty and fashion",

  target: 10,

  getProgress: (state) =>
    state.comparedFish.length,
},

{
  id: "everything-in-one-fish",
  icon: "🏆",
  name: "Everything in One Fish",

  description:
    "Compare against every male fish challenger.",

  category: "Beauty and fashion",

  target: competitors.length,

  getProgress: (state) =>
    state.comparedFish.length,
},

{
  id: "complete-package",
  icon: "💍",
  name: "The Complete Package",

  description:
    "Complete 50 fish comparisons.",

  category: "Beauty and fashion",

  target: 50,

  getProgress: (state) =>
    state.fishComparisons,
},

{
  id: "always-number-one",
  icon: "♾️",
  name: "Always my number one",

  description:
    "Complete 100 fish comparisons.",

  category: "Beauty and fashion",

  target: 100,

  getProgress: (state) =>
    state.fishComparisons,
},
];