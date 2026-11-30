// https://editor.p5js.org/jht9629-nyu/sketches/5_3wfh1Vd
// 2026-wk06-rect
function setup() {
  let w = windowHeight * 480 / 640
  createCanvas(w, windowHeight);
}

function draw() {
  background(220);
  let x = width /2;
  let y = height /2;
  let w = width * 0.25; // 100 ;
  rect(x - w /2, y - w /2, w, w);
}

// TRY: make dimensions responsive to dynamic size of canvas
