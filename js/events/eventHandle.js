import { throwBomb } from "../canvas/animation.js";
import { resizeCanvas } from "../canvas/context.js";
import { draw } from "../canvas/drawing.js";
import { newGame } from "../script.js";
import { state } from "../store/state.js";

// The bomb's grab area
const bombGrabAreaDOM = document.getElementById("bomb-grab-area");

// Left info panel
const angle1DOM = document.querySelector("#info-left .angle");
const velocity1DOM = document.querySelector("#info-left .velocity");

// Right info panel
const angle2DOM = document.querySelector("#info-right .angle");
const velocity2DOM = document.querySelector("#info-right .velocity");

const newGameButtonDOM = document.getElementById("new-game");
const congratulationsDOM = document.getElementById("congratulations");

let isDragging = false;
let dragStartX = undefined;
let dragStartY = undefined;

export function resetElements() {
  congratulationsDOM.style.visibility = "hidden";
  angle1DOM.innerText = 0;
  velocity1DOM.innerText = 0;
  angle2DOM.innerText = 0;
  velocity2DOM.innerText = 0;
}

function setInfo(deltaX, deltaY) {
  const hypotenuse = Math.sqrt(deltaX ** 2 + deltaY ** 2); // triangle made up of horizontal and vertical components
  const angleInRadians = Math.asin(deltaY / hypotenuse);
  const angleInDegrees = (angleInRadians / Math.PI) * 180;

  if (state.currentPlayer === 1) {
    angle1DOM.innerText = Math.round(angleInDegrees);
    velocity1DOM.innerText = Math.round(hypotenuse);
  } else {
    angle2DOM.innerText = Math.round(angleInDegrees);
    velocity2DOM.innerText = Math.round(hypotenuse);
  }
}

function eventMouseUp() {
  if (!isDragging) return;
  // Resets dragging action state to off - disables mousemove event
  isDragging = false;

  document.body.style.cursor = "default";
  throwBomb();
}

function eventMouseDown(e) {
  if (state.phase === "aiming") {
    isDragging = true;

    dragStartX = e.clientX;
    dragStartY = e.clientY;

    document.body.style.cursor = "grabbing";
  }
}

function eventMouseMove(e) {
  if (!isDragging) return;
  // calculates the distance moved from event start point to where the mouse position currently is on the x and y axis
  let deltaX = e.clientX - dragStartX;
  let deltaY = e.clientY - dragStartY;

  // determines the velocity based on how far mouse cursor has moved from starting position
  state.bomb.velocity.x = -deltaX; // applies negative value to x from movement to the left of start point
  state.bomb.velocity.y = +deltaY; // applies positive value to y from movement down of the start point.
  setInfo(deltaX, deltaY);

  draw();
}

export function setupEvents() {
  // Re-draws canvas elements when the window size is reduced or increased to scale to new size of window.
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", eventMouseMove);
  window.addEventListener("mouseup", eventMouseUp);
  newGameButtonDOM.addEventListener("click", newGame);
  bombGrabAreaDOM.addEventListener("mousedown", eventMouseDown);
}
