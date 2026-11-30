// https://editor.p5js.org/jht9629-nyu/sketches/fFSpLDx0v
// 2026-wk06-Kim-drawPommo
// TRY: replace createCanvas 360, 640 proportional width for windowHeight
let count = 0;
let scrolls = 0;
let columns;
let rows;
// Create the canvas and calculate how many cells fit.
function setup() {
  let w = windowHeight * 360 / 640;
  createCanvas(w, windowHeight);
  columns = floor(width / 40);
  rows = floor(height / 40);
}
// Draw the pattern from bottom to top.
function draw() {
  background(250, 245, 235);
  noStroke();
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      if (row * columns + column < count) {
        let x = column * 40 + 20;
        let y = height - 20 - row * 40;
        drawPommo(x, y);
      }
    }
  }
}
// Draw Pommo's two cheeks at the given position.
function drawPommo(x, y) {
  fill(255, 210, 210);
  ellipse(x - 7, y, 24, 34);
  ellipse(x + 7, y, 24, 34);
}

// Add one Pommo every 10 scroll events.
function mouseWheel() {
  scrolls = scrolls + 1;

  if (scrolls >= 10) {
    if (count < columns * rows) {
      count = count + 1;
    }

    scrolls = 0;
  }

  return false;
}
// https://editor.p5js.org/JinsungKim/sketches/mJ6oTliNg
// Broken gallium
// References:
// https://p5js.org/reference/p5/for/
// https://p5js.org/reference/p5/if/
// https://p5js.org/reference/p5/fill/
// https://p5js.org/reference/p5/ellipse/
// https://p5js.org/reference/p5/mouseWheel/
// https://p5js.org/reference/p5/floor/
// https://thecodingtrain.com/tracks/code-programming-with-p5-js/code/5-functions/1-basics
// https://thecodingtrain.com/tracks/code-programming-with-p5-js/code/5-functions/2-arguments
