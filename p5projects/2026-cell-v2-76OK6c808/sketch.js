// https://editor.p5js.org/jht9629-nyu/sketches/76OK6c808
// 2026-cell-v2 - rect at random x,y grid location on each frame
function setup() {
  createCanvas(400, 400);
}
function draw() {
  // background(220);
  let x = random(width);
  // width of each cell
  let cw = 20 
  let nx = Math.trunc(x / cw) * cw
  let y = random(height);
  let ny = Math.trunc(y / cw) * cw
  rect(nx, ny, cw, cw);
}
// TRY: play with parameter to rect
// TRY: have cell appear left to right, top to bottom

// rect(x, y, w, [h], [tl], [tr], [br], [bl])

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1

// https://editor.p5js.org/jht9629-nyu/sketches/stURg7crK
// 2026-cell-v1
