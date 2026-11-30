// https://editor.p5js.org/jht9629-nyu/sketches/OUCq8fMoB
// 2026-cell-v3.1-Jittery 
// - grid appears left to right, top to bottom
// below middle gets jittery
let x = 0;
let y = 0;
let cw = 20; // width of each cell
function setup() {
  createCanvas(400, 400);
}
function draw() {
  // background(220);
  let ra = 0; // random angle
  let xo = 0; // offset x
  let yo = 0; // offset y
  if (y > height/2) {
    ra = random(-20,20);
    xo = random(-4,4)
    yo = random(-4,4)
  }
  push();
  translate(x+xo,y+yo);
  rotate(radians(ra));
  noFill();
  rect(0, 0, cw, cw);
  pop();
  x = x + cw;
  if (x > width) {
    x = 0;
    y = y + cw;
    if (y > height) {
      noLoop();
    }
  }
}

// TRY: draw random shapes at each grid location

// rect(x, y, w, [h], [tl], [tr], [br], [bl])

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1

// https://editor.p5js.org/jht9629-nyu/sketches/stURg7crK
// 2026-cell-v1

// https://editor.p5js.org/jht9629-nyu/sketches/76OK6c808
// 2026-cell-v2
