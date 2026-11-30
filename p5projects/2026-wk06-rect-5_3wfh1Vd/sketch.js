// https://editor.p5js.org/jht9629-nyu/sketches/5_3wfh1Vd
// 2026-wk06-rect
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  let x = width /2;
  let y = height /2;
  let w = 100;
  rect(x - w /2, y - w /2, w, w);
}

// TRY: make dimensions responsive to dynamic size of canvas
