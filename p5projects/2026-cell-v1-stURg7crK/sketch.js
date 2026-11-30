// https://editor.p5js.org/jht9629-nyu/sketches/stURg7crK
// 2026-cell-v1 - rect at random x grid location
function setup() {
  createCanvas(400, 400);
  // frameRate(1)
}
function draw() {
  // background(220);
  let x = random(width);
  let y = random(height);
  let cw = 20 // cell width
  let nx = Math.trunc(x / cw) * cw
  let ny = Math.trunc(y / cw) * cw
  // let nx = x
  rect(nx, height*0.5, cw, cw);
}
// TRY: add random y location

// rect(x, y, w, [h], [tl], [tr], [br], [bl])

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc
// ask ai: Math.trunc
