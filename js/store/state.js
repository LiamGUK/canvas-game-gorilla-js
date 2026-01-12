import { generateBuildings } from "../canvas/elements.js";

// ** Convert to Map() **
// Game state object - reference for current game state settings to keep track of game status and user actions

// The game phases: the aiming phase, the in flight phase, and the celebrating phase
export let state = {};

// Returns an object for starting state of game
export function getInitialState() {
  state = {
    scale: 1,
    phase: "aiming", // aiming | in flight | celebrating
    currentPlayer: 1,
    bomb: {
      x: undefined,
      y: undefined,
      velocity: { x: 0, y: 0 },
    },
    buildings: generateBuildings(), // returns the building drawing metadata (to be used to render to canvas)
  };
}
