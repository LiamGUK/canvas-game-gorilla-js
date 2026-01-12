import { state } from "../store/state.js";
import { ctx } from "./context.js";

// The bomb's grab area
const bombGrabAreaDOM = document.getElementById("bomb-grab-area");

export function generateBuildings() {
  const numBuildings = 10;
  const buildings = [];
  // Loop will create metadata values for 8 buildings
  for (let i = 0; i < numBuildings; i++) {
    // Keeps track of the previous building metadata object in buildings array
    const prevBuilding = buildings[i - 1];

    // If drawing the 1st building does not apply any gap and only applies to building drawings to add spacing between each rendered building.
    // x will be used to position each drawn building on the canvas x axis - will position after each previous building ends with gap included.
    const x = prevBuilding ? prevBuilding.x + prevBuilding.width + 4 : 0;

    const minWidth = 80;
    const maxWidth = 130;
    // Calculates a random width size for each building drawn between min and max widths.
    const width = minWidth + Math.random() * (maxWidth - minWidth);

    // Assigns starting point of players - ensures they are positioned opposite each other
    const platformWithGorilla = i === 1 || i === 6;

    const minHeight = 40;
    const maxHeight = 300;
    const minHeightGorilla = 30;
    const maxHeightGorilla = 150;

    // Sets the height of rendered building based on if it includes the player character on it (will set a total height to include player character height also).
    // Ensures the player characters are hidden behind a building
    const height = platformWithGorilla
      ? minHeightGorilla + Math.random() * (maxHeightGorilla - minHeightGorilla)
      : minHeight + Math.random() * (maxHeight - minHeight);

    // Adds the the current iteration building drawing metadata values to the buildings array - will be used to draw the buildings to the canvas.
    buildings.push({ x, width, height });
  }
  return buildings;
}

export function drawGorillaBody() {
  ctx.save();
  ctx.fillStyle = "#000";

  ctx.beginPath();

  // Start drawing position
  ctx.moveTo(0, 15);

  // Left leg
  ctx.lineTo(-7, 0);
  ctx.lineTo(-20, 0);

  // Main body
  ctx.lineTo(-13, 77);
  ctx.lineTo(0, 84);
  ctx.lineTo(13, 77);

  // Right Leg
  ctx.lineTo(20, 0);
  ctx.lineTo(7, 0);

  ctx.fill();
  ctx.restore();
}

export function drawGorillaLeftArm(player) {
  ctx.save();
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 18;

  ctx.beginPath();
  ctx.moveTo(-13, 50);

  if (
    (state.phase === "aiming" && state.currentPlayer === 1 && player === 1) ||
    (state.phase === "celebrating" && state.currentPlayer === player)
  ) {
    // If character is aiming or has won will draw arm with upward curve
    ctx.quadraticCurveTo(-44, 63, -28, 107);
  } else {
    // Draws arm with a downward curve.
    ctx.quadraticCurveTo(-44, 45, -28, 12);
  }

  ctx.stroke();
  ctx.restore();
}

export function drawGorillaRightArm(player) {
  ctx.save();
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 18;

  ctx.beginPath();
  ctx.moveTo(+13, 50);

  if (
    (state.phase === "aiming" && state.currentPlayer === 2 && player === 2) ||
    (state.phase === "celebrating" && state.currentPlayer === player)
  ) {
    ctx.quadraticCurveTo(+44, 63, +28, 107);
  } else {
    ctx.quadraticCurveTo(+44, 45, +28, 12);
  }

  ctx.stroke();
  ctx.restore();
}

export function drawGorillaFace() {
  ctx.save();
  ctx.strokeStyle = "lightgray";
  ctx.lineWidth = 3;

  ctx.beginPath();

  // Left Eye
  ctx.moveTo(-5, 70);
  ctx.lineTo(-2, 70);

  // Right Eye
  ctx.moveTo(2, 70);
  ctx.lineTo(5, 70);

  // Mouth
  ctx.moveTo(-5, 62);
  ctx.lineTo(5, 62);

  ctx.stroke();
  ctx.restore();
}

// Calculates the starting position of bomb based on current active player - if player 1 = needs to be in left hand, if player 2 = needs to be in right hand.
export function initializeBombPosition() {
  // if player 1 active = position at 2nd building otherwise 2nd last building for player 2
  const building =
    state.currentPlayer === 1 ? state.buildings.at(1) : state.buildings.at(-2);

  const gorillaX = building.x + building.width / 2; // x position for the middle of building
  const gorillaY = building.height; // y position for highest point based on building + Gorilla character height

  // Refines position of bomb to be rendered in player hand
  const gorillaHandOffsetX = state.currentPlayer === 1 ? -28 : 28;
  const gorillaHandOffsetY = 107;

  state.bomb.x = gorillaX + gorillaHandOffsetX;
  state.bomb.y = gorillaY + gorillaHandOffsetY;
  state.bomb.velocity.x = 0;
  state.bomb.velocity.y = 0;

  // Initialize the position of the grab area in HTML
  const grabAreaRadius = 15;
  const left = state.bomb.x * state.scale - grabAreaRadius;
  const bottom = state.bomb.y * state.scale - grabAreaRadius;
  bombGrabAreaDOM.style.left = `${left}px`;
  bombGrabAreaDOM.style.bottom = `${bottom}px`;
}
