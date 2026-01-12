import { calculateScale } from "../calculations/calculateSize.js";
import { draw } from "./drawing.js";
import { initializeBombPosition } from "./elements.js";

const canvas = document.getElementById("game");

// Context for canvas element - all elements drawn from context.
export let ctx = null;

export function initCanvasContext() {
  // Only executes if browser supports canvas API methods.
  if (!canvas.getContext) return;
  // Sets the canvas element dimensions to match the current window size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Creates a 2 dimension drawing context for canvas - all elements drawn in a 2D environment
  ctx = canvas.getContext("2d");
}

export function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  calculateScale();
  initializeBombPosition();
  // canvas is re-drawn when the window is re-sized to allow elements to scale based on new window dimensions
  draw();
}
