// https://editor.p5js.org/jht9629-nyu/sketches/YkfdZS-ja
// 2026-cell-v3-Jittery-3 - measuring time with deltaTime
let x = 0;
let y = 0;
let cw = 20; // width of each cell
let rr = 0; // range of randomness
let rrMax = 6; // Max range to restrain randomness
let sp = 0.01; // speed of randomness
let ra = 0; // random angle
let xo = 0; // offset x
let yo = 0; // offset y
let totalSecs = 0; // total time in seconds passed
function setup() {
  createCanvas(windowWidth, windowHeight);
}
function draw() {
  // background(220);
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
  // delay 5 seconds before randomness
  totalSecs += deltaTime / 1000; // milliseconds to seconds
  if (totalSecs > 5) {
    rr = Math.min(rr + sp, rrMax); // apply speed to randomness range
    ra = random(-rr*2, rr*2);
    xo = random(-rr, rr);
    yo = random(-rr, rr);
  }
}

// https://p5js.org/reference/p5/deltaTime/

// rect(x, y, w, [h], [tl], [tr], [br], [bl])

// https://editor.p5js.org/jht9629-nyu/sketches/554q_-G7P
// 2026-grid-v1

// https://editor.p5js.org/jht9629-nyu/sketches/stURg7crK
// 2026-cell-v1

// https://editor.p5js.org/jht9629-nyu/sketches/76OK6c808
// 2026-cell-v2

// https://editor.p5js.org/jht9629-nyu/sketches/OUCq8fMoB
// 2026-cell-v3 - grid appears left to right, top to bottom

// https://editor.p5js.org/jht9629-nyu/sketches/9wLeFfund
// 2026-cell-v3-Jittery-1 - below middle gets jittery

// acceleration logic from:
// https://editor.p5js.org/jht1493/sketches/FUeeb-1YvU
// gravity ball two objects 2

// https://editor.p5js.org/icm/sketches/BkyUQp1nb
// Exercise 8-5: Rewrite the gravity example from Chapter 5 using objects with a Ball class. 
// https://editor.p5js.org/jht9629-nyu/sketches/a0P6lLNAb
// 2026-cell-v3-Jittery-2 - acceleration frameCount
// inspired by https://bookofshapes.com/patterns/jittery_squares_grid
