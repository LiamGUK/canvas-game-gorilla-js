import { state } from "../store/state.js";

export function calculateScale() {
  const lastBuilding = state.buildings.at(-1); // last building rendered metadata object
  const totalWidthOfCity = lastBuilding.x + lastBuilding.width; // calculates total width of rendered buildings based on position of last building on x axis plus its width.

  // defines a scale based on the window width against the width of the last positioned building rendered
  state.scale = window.innerWidth / totalWidthOfCity;
}
