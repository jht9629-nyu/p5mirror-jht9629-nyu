// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1 - grid lines while loop
function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(220);
  let x = 0;
  let margin = 4;
  let ncell = 10;
  let xstep = 20;
  while (x < width) {
    line(x, 0, x, height);
    x += xstep;
  }
  let y = 0;
  while (y < height) {
    line(0, y, width, y);
    y += xstep;
  }
}
