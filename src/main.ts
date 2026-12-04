import "./styles/variables.css";
import "./styles/reset.css";
import "./styles/global.css";
import "./styles/animations.css";

import { App } from "./App";

const root = document.querySelector<HTMLDivElement>(
  "#app"
);

if (!root) {
  throw new Error("Application root not found.");
}

root.replaceChildren(App());