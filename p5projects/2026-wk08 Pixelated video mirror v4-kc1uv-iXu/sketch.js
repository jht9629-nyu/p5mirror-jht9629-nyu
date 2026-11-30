// https://editor.p5js.org/jht9629-nyu/sketches/kc1uv-iXu
// Pixelated video mirror v4
// try other p5js rev
let cam; //my webcam image
let cell = 20;
let minCell = 4, maxCell = 60;
function setup() {
  createCanvas(640, 480);
  // Create a video DOM element that grabs the video stream from my webcam
  cam = createCapture(VIDEO);
  // Hide the DOM element
  cam.hide();
}
function draw() {
  background(220);
  noStroke();
  let frame = cam.get();
  for (let x = 0; x < width; x += cell) {
    for (let y = 0; y < height; y += cell) {
      // Get the color at this x,y location
      let col = frame.get(x, y);
      fill(col);
      rect(x, y, cell, cell);
    }
  }
  // Map it to the mouse
  cell = map(mouseX, 0, width, minCell, maxCell, true);
  // https://p5js.org/reference/p5/map/
}

// TRY: add slider ui element from 
// https://editor.p5js.org/jht9629-nyu/sketches/UYiQ_IKf2
// 3.5 DOM Kit slider checkbox select

// https://editor.p5js.org/jht9629-nyu/sketches/xEYLCl3hW
// Pixelated mirror v1
// https://editor.p5js.org/icm4.0/sketches/OGSIfgFgy
// Pixelated mirror
// https://github.com/ITPNYU/ICM-2026-Media/wiki/Homework-Mimi-04#week-8

// https://editor.p5js.org/jht9629-nyu/sketches/JRHGrVKdV
// Pixelated mirror v2
// grab frame before for loop

// https://editor.p5js.org/jht9629-nyu/sketches/kZnyRl7b6
// Pixelated mirror v3
// mouseX controls cell | minCell maxCell
