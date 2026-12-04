export type OutfitId =
  | "husband"
  | "king"
  | "pretty"
  | "gentleman"
  | "flower"
  | "mysterious";

export interface Accessory {
  symbol: string;
  top: number;
  left: number;
  size: number;
  rotation?: number;
}

export interface Outfit {
  id: OutfitId;
  name: string;
  icon: string;
  description: string;
  message: string;
  accessories: Accessory[];
}