import { ctx, initCanvasContext } from "./canvas/context.js";
import { getInitialState, state } from "./store/state.js";
import { calculateScale } from "./calculations/calculateSize.js";
import { draw } from "./canvas/drawing.js";
import { initializeBombPosition } from "./canvas/elements.js";
import { resetElements, setupEvents } from "./events/eventHandle.js";

export function newGame() {
  if (!ctx) return;
  // Initialise new game state
  getInitialState();
  // Calculates scale of drawings based on current window size - ensures all drawn elements fit to screen
  calculateScale();
  // Determines position of bomb based on player state
  initializeBombPosition();

  // Reset HTML elements
  resetElements();

  // draw elements to canvas
  draw();
}

window.addEventListener("load", function () {
  initCanvasContext();
  newGame();
  setupEvents();
  console.log(state);
  console.log("Canvas game script loaded");
});
