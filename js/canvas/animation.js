import { state } from "../store/state.js";
import { ctx } from "./context.js";
import { draw } from "./drawing.js";
import {
  drawGorillaBody,
  drawGorillaLeftArm,
  drawGorillaRightArm,
  initializeBombPosition,
} from "./elements.js";

const congratulationsDOM = document.getElementById("congratulations");
const winnerDOM = document.getElementById("winner");

let previousAnimationTimestamp = undefined;

// Checks if bomb moves beyond canvas dimensions outside of window space.
function checkFrameHit() {
  if (
    state.bomb.y < 0 ||
    state.bomb.x < 0 ||
    state.bomb.x > window.innerWidth / state.scale
  ) {
    return true; // Bomb is off screen outside of canvas area
  }
}

function checkBuildingHit() {
  for (let i = 0; i < state.buildings.length; i++) {
    const building = state.buildings[i];
    // Will check the current position of bomb against each building rendered on canvas to check if bomb position on x and y axis matches the x and y position of each building
    if (
      state.bomb.x + 4 > building.x && // hit building from left side
      state.bomb.x - 4 < building.x + building.width && // hit building from right side
      state.bomb.y - 4 < 0 + building.height // Hasn't moved above building height area
    ) {
      return true; // Has hit a rendered building object
    }
  }
}

function checkGorillaHit() {
  const enemyPlayer = state.currentPlayer === 1 ? 2 : 1;
  const enemyBuilding =
    enemyPlayer === 1 ? state.buildings.at(1) : state.buildings.at(-2);

  ctx.save();

  // Translates the coordinates to where the enemy player is located (which building and top of building)
  ctx.translate(
    enemyBuilding.x + enemyBuilding.width / 2,
    enemyBuilding.height
  );

  drawGorillaBody();
  // isPointInPath() returns a boolean if x and y coordinates match or fall within path drawn by context
  let hit = ctx.isPointInPath(state.bomb.x, state.bomb.y);

  drawGorillaLeftArm(enemyPlayer);
  hit ||= ctx.isPointInStroke(state.bomb.x, state.bomb.y);

  drawGorillaRightArm(enemyPlayer);
  hit ||= ctx.isPointInStroke(state.bomb.x, state.bomb.y);

  ctx.restore();

  return hit;
}

// moveBomb function will calculate the x and y position of bomb for entire animation loop - x and y values will be re-calculated in every requestFrame animation cycle which will then be continuously repainted to canvas to reflect change in position
function moveBomb(elapsedTime) {
  const multiplier = elapsedTime / 200; // creates a small number to slow movement - uses elapsedTime calculation to take into consideration change over time so will be consistent in animation cycles

  state.bomb.velocity.y -= 20 * multiplier; // Calculates new position reducing with multiplier value - bomb will begin to fall when reaching negative values

  // increases the bomb position on the x and y axis to animate distance moved through canvas from original position
  state.bomb.x += state.bomb.velocity.x * multiplier;
  state.bomb.y += state.bomb.velocity.y * multiplier;
}

function announceWinner() {
  winnerDOM.innerText = `Player ${state.currentPlayer}`;
  congratulationsDOM.style.visibility = "visible";
}

export function animate(timestamp) {
  if (!previousAnimationTimestamp) {
    previousAnimationTimestamp = timestamp;
    requestAnimationFrame(animate);
    return;
  }

  // Calculates how much time has passed from current timestamp to previous timestamp stored in animation loop
  const elapsedTime = timestamp - previousAnimationTimestamp;
  const hitDetectionPrecision = 10;

  for (let i = 0; i < hitDetectionPrecision; i++) {
    moveBomb(elapsedTime / hitDetectionPrecision);

    // Hit detection
    let miss = checkFrameHit() || checkBuildingHit(); // Bomb hit building or moves off screen
    let hit = checkGorillaHit(); // Bomb hits player character

    if (miss) {
      state.currentPlayer = state.currentPlayer === 1 ? 2 : 1; // Switches players
      state.phase = "aiming";
      initializeBombPosition();
      draw();
      return;
    }

    if (hit) {
      state.phase = "celebrating";
      announceWinner();
      draw();
      return;
    }
  }

  draw();

  // continue animation loop
  previousAnimationTimestamp = timestamp;
  requestAnimationFrame(animate);
}

export function throwBomb() {
  state.phase = "in flight";
  previousAnimationTimestamp = undefined;
  requestAnimationFrame(animate);
}
