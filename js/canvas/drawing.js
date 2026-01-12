import { state } from "../store/state.js";
import { ctx } from "./context.js";
import {
  drawGorillaBody,
  drawGorillaFace,
  drawGorillaLeftArm,
  drawGorillaRightArm,
} from "./elements.js";

// draw function paints scene to canvas - draws all elements based on state object.
export function draw() {
  // Clears the canvas on every paint execution.
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  // Creates a save state of canvas before any elements are drawn to create initial instance of canvas - call before making any transformation or style changes to canvas context.
  ctx.save();
  ctx.translate(0, window.innerHeight);
  // use Scale to flip the entire canvas on the y axis with -1 - (0,0) co-ordinated now positioned at bottom left of canvas
  ctx.scale(1, -1);

  // Sets the draw scale of canvas based on state calculation against building to width ratio - ensures rendered buildings all fit within the window space with no gaps or overflow
  ctx.scale(state.scale, state.scale);

  // Draw scene - ordering of function call matters (1: background layer 2: building elements 3: Gorillas 4: item objects) - drawn canvas elements will be stacked on top of each other.
  drawBackground();
  drawMoon();
  drawBuildings();
  drawGorilla(1);
  drawGorilla(2);
  drawBomb();

  // Restore transformation - ensures on repeated calls of draw function won't force each canvas paint to push elements outside and overflow the canvas element (transformations will be reset to initial state each time)
  ctx.restore();
}

// Draws a filled rectangle shape to cover entire canvas element
function drawBackground() {
  ctx.fillStyle = "#58A8D8";
  // Pass width and height dimensions of window to ensure drawn shape fills the entire window area.
  // calculates total width and height to draw shape based on window dimensions and scale value
  ctx.fillRect(
    0,
    0,
    window.innerWidth / state.scale,
    window.innerHeight / state.scale
  );
}

function drawMoon() {
  ctx.save();
  ctx.fillStyle = "#cadae4ff";
  // Apply drop shadow effect to drawn element
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 4;
  ctx.shadowBlur = 18;
  ctx.shadowColor = "#f8fbefff";

  ctx.beginPath();
  // use arc() to draw circle shape
  ctx.arc(200, window.innerHeight - 620, 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBuildings() {
  // Loops through buildings state array and uses each individual metadata object to draw each element based on their width and height values
  state.buildings.forEach((building) => {
    ctx.fillStyle = "#152A47";
    ctx.fillRect(building.x, 0, building.width, building.height);
  });
}

function drawGorilla(player) {
  ctx.save();
  // stores reference to building player needs to be rendered on (if player 1 = building 1, if player 2 = 2nd to last building)
  const building =
    player === 1 ? state.buildings.at(1) : state.buildings.at(-2);

  // Translates the character model to start in central position of building rendered on and on top of building via building height
  ctx.translate(building.x + building.width / 2, building.height);

  // Draws the individual parts of Gorilla character
  drawGorillaBody();
  drawGorillaLeftArm(player);
  drawGorillaRightArm(player);
  drawGorillaFace();

  ctx.restore();
}

function drawBomb() {
  // Draw throw trajectory aim
  if (state.phase === "aiming") {
    ctx.strokeStyle = "rgba(255, 255, 255, .7)";
    // Adds gaps to drawn line to output dashes in path
    ctx.setLineDash([3, 8]);
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(state.bomb.x, state.bomb.y);
    // Draws line based on bomb current position on x and y axis and includes velocity calculation
    ctx.lineTo(
      state.bomb.x + state.bomb.velocity.x,
      state.bomb.y + state.bomb.velocity.y
    );
    ctx.stroke();
  }

  ctx.fillStyle = "#fff";
  ctx.beginPath();
  // Uses state object to position bomb in current active players hand
  ctx.arc(state.bomb.x, state.bomb.y, 6, 0, Math.PI * 2);
  ctx.fill();
}
