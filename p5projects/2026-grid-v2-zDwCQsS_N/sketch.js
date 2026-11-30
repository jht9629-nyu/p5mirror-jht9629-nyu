// https://editor.p5js.org/jht9629-nyu/sketches/zDwCQsS_N
// 2026-grid-v2 - draw grid lines sequentially
let cw = 30; // cell width
let x = 0;
let y = 0;
function setup() {
  createCanvas(400, 400);
}
function draw() {
  // background(220);
  // let x = Math.trunc(random(width) / cw) * cw;
  line(x, 0, x, height);
  x = x + cw;
  // let y = Math.trunc(random(height) / cw) * cw;
  line(0, y, width, y);
  y = y + cw;
}

// TRY: some change when x or y goes off canvas

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1 - grid lines draw loop
