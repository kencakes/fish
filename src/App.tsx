import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";

import { Aquarium } from "./components/aquarium/Aquarium";

import { CareActions } from "./components/actions/CareActions";

import { CareStats } from "./components/stats/CareStats";
import { PermanentStats } from "./components/stats/PermanentStats";

import { Plaque } from "./components/love/Plaque";
import { LoveNote } from "./components/love/LoveNote";
import { AffectionCounter } from "./components/love/AffectionCounter";

import { HandsomenessScanner } from "./components/scanner/HandsomenessScanner";

import { Wardrobe } from "./components/wardrobe/Wardrobe";

import { Achievements } from "./components/achievements/Achievements";
import { AchievementToast } from "./components/achievements/AchievementToast";

import { createElement } from "./utils/dom";

import { OceanSearch } from "./components/ranking/OceanSearch";
import { HandsomenessCertificate } from "./components/love/HandsomenessCertificate";

import { ReasonsILoveYou } from "./components/love/ReasonsILoveYou";

import { TrophyCabinet } from "./components/love/TrophyCabinet";

import { FishComparison } from "./components/ranking/FishComparison";

import { LegendaryProfile } from "./components/ranking/LegendaryProfile";

import { LoveDictionary } from "./components/love/LoveDictionary";

import { ThroughMyEyes } from "./components/love/ThroughMyEyes";

import { RelationshipMuseum } from "./components/love/RelationshipMuseum";

import { BoyfriendRadio } from "./components/music/BoyfriendRadio";

import "./App.css";

export function App(): HTMLElement {
  const app = createElement(
    "main",
    "app-container"
  );

  app.append(
  Header(),

  Aquarium(),

  CareStats(),

  CareActions(),

  AffectionCounter(),

  Plaque(),

  HandsomenessScanner(),

  OceanSearch(),

  FishComparison(),

  LegendaryProfile(),

  Wardrobe(),

  PermanentStats(),

  HandsomenessCertificate(),

  ReasonsILoveYou(),
  
  LoveDictionary(),

  ThroughMyEyes(),

  RelationshipMuseum(),

  BoyfriendRadio(),

  TrophyCabinet(),

  Achievements(),

  LoveNote(),

  Footer(),

  AchievementToast()
);

  return app;
}