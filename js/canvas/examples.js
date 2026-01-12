/**
 *
  -- EXAMPLE CANVAS DRAWING FUNCTIONS --
*/

export function example() {
  // fillStyle defines the colour wanting to fill in drawn shape.
  ctx.fillStyle = "#f10a21ff";
  // FillRect() method will draw a rectangle shape to canvas - pass in x and y positions to place shape and pass width and height values of shape (will apply fillStyle colour set above when drawn)
  ctx.fillRect(100, 100, 440, 320);
}

// Draws Triangle shape to canvas
export function example2() {
  ctx.fillStyle = "#58A8D8";
  ctx.beginPath();
  // moveTo() starts a new sub path along the x and y axis
  ctx.moveTo(50, 50);
  // lineTo() will draw path from moveTo() positions from amount passed as x and y coordinates
  ctx.lineTo(150, 100);
  // Adding another lineTo() will draw another path on the same sub path defined in moveTo() area
  ctx.lineTo(50, 150);
  // fill() will pain/render the shape to the canvas with a solid colour
  ctx.fill();
}

export function exampleStroke() {
  ctx.strokeStyle = "#37ff00ff";
  // lineWidth defines the size of the path drawn to canvas
  ctx.lineWidth = 30;

  ctx.beginPath();
  ctx.moveTo(200, 200);
  ctx.lineTo(500, 350);
  ctx.lineTo(200, 500);
  // When only wanting the paint the line paths can use stroke() to draw lineTo() paths to canvas (won't fill entire space)
  ctx.stroke();
}

export function exampleCurve() {
  ctx.strokeStyle = "#58A8D8";
  ctx.lineWidth = 30;

  ctx.beginPath();
  ctx.moveTo(100, 200);
  // quadraticCurveTo() allows to assign extra control points to draw an angled curve along the sub path x and y coordinate positions.
  ctx.quadraticCurveTo(300, 300, 500, 200);
  ctx.fill();
  // ctx.stroke();
}
