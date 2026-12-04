import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";

import { Aquarium } from "./components/aquarium/Aquarium";

import { CareActions } from "./components/actions/CareActions";

import { CareStats } from "./components/stats/CareStats";
import { PermanentStats } from "./components/stats/PermanentStats";

import { Plaque } from "./components/love/Plaque";
import { LoveNote } from "./components/love/LoveNote";
import { AffectionCounter } from "./components/love/AffectionCounter";

import { createElement } from "./utils/dom";

import "./App.css";

export function App(): HTMLElement {
  const app = createElement(
    "main",
    "app-container"
  );

  app.append(
    Header(),
    Aquarium(),
    Plaque(),
    CareStats(),
    CareActions(),
    PermanentStats(),
    LoveNote(),
    AffectionCounter(),
    Footer()
  );

  return app;
}