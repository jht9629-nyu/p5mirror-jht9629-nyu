// https://editor.p5js.org/jht9629-nyu/sketches/sWFXT1UNl
// 2026-cell-v6 - shape colors cycle thru fixed palette
let x = 0;
let y = 0;
let cw = 20; // width of each cell
let cp = ['red','green','yellow']; // color palette
let ic = 0; // color palette index
function setup() {
  createCanvas(400, 400);
}
function draw() {
  // background(220);
  let cc = cp[ic]
  ic = (ic + 1) % cp.length;
  fill(cc)
  if (random() > 0.5) {
    rect(x, y, cw, cw);
  }
  else {
    ellipse(x+cw/2, y+cw/2, cw, cw);
  }
  x = x + cw
  if (x > width) {
    x = 0
    y = y + cw;
    if (y > height) {
      y = 0
    }
  }
}

// TRY: cycle shapes thru grid

// rect(x, y, w, [h], [tl], [tr], [br], [bl])

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1

// https://editor.p5js.org/jht9629-nyu/sketches/stURg7crK
// 2026-cell-v1

// https://editor.p5js.org/jht9629-nyu/sketches/76OK6c808
// 2026-cell-v2

// https://editor.p5js.org/jht9629-nyu/sketches/OUCq8fMoB
// 2026-cell-v3 - grid appears left to right, top to bottom

// https://editor.p5js.org/jht9629-nyu/sketches/H0OuImqZN
// 2026-cell-v4 - draw random shapes at each grid location

// https://editor.p5js.org/jht9629-nyu/sketches/atufWNTTC
// 2026-cell-v5 - looping random colors on shape on a grid
