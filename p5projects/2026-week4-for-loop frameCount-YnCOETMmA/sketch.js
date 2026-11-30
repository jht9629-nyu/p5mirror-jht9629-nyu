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
  if (frameCount % 5 == 0) {
    cell = (cell + 0.1)
    if (cell > 40) {
      cell = 2;
    }
  }
  // noLoop();
}
