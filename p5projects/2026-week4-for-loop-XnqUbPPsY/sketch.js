let cell = 20;
function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(220);
  for (let y = 0; y < height; y += cell) {
    for (let x = 0; x < width; x += cell) {
      rect(x, y, cell, cell);
    }
  }
  if (frameCount % 30) {
    cell += 1;
  }
  // noLoop();
}
