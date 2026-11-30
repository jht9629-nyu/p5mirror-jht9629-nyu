// https://editor.p5js.org/jht9629-nyu/sketches/zJM5fnin7
// polar heart v1 ex2 - using object literal
// draw points as circles
let angle = 0;
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220);
  stroke(255, 0, 0);
  strokeWeight(2);
  noFill();
}
function draw() {
  let scaleFactor = 15; // width approx 500
  let o1 = {cx: width / 2, cy: height / 2, scaleFactor: width / 500 * scaleFactor / 2}
  drawHeart(o1)
  drawHeart({cx: width / 2, cy:height / 2, scaleFactor: width / 500 * scaleFactor})
  // drawHeart(width / 2, height / 2, width / 500 * scaleFactor / 2);
  // drawHeart(width / 2, height / 2, width / 500 * scaleFactor);
}
function drawHeart({cx, cy, scaleFactor}) {
  push();
  // Move origin to the center of the canvas
  translate(cx, cy);
  // Parametric equations for a heart shape
  let t = radians(angle);
  let x = 16 * pow(sin(t), 3);
  let y = -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t));
  // Scale the heart for better visibility
  x *= scaleFactor;
  y *= scaleFactor;
  circle(x, y, 2);
  angle += 1;
  if (angle >= 360) {
    angle = 0;
    background(220);
  }
  pop();
}

// https://editor.p5js.org/jht9629-nyu/sketches/phdkJtq2y
// polar heart v0
// google: p5js script to draw a heart shape using polar coordinates


// https://editor.p5js.org/jht9629-nyu/sketches/JZ3TXy0tu
// polar heart v1
