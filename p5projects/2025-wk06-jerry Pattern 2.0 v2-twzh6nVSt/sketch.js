// https://editor.p5js.org/jht9629-nyu/sketches/twzh6nVSt
// 2025-wk06-jerry Pattern 2.0 v2
// https://editor.p5js.org/jerryz20040818jj/sketches/ehoOW7w5e

// Jerry //
let gridSize;
let gridQuantity = 20; //maximum grid displayed, can't be too big
let angles = Array(gridQuantity * gridQuantity).fill(0); //Rotation angle for each cross

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
}

function draw() {
  background(180, 60, 150);
  gridSize = windowHeight / 4; //gridsize depends on window height
  drawGrid();
  drawDiamonds();
  print(windowHeight);
  print(gridSize);
} //draw ends here

function drawGrid() {
  for (iy = 0; iy < gridQuantity; iy++) {
    stroke(250, 230, 0);
    strokeWeight(4);
    line(0, iy * gridSize, width, iy * gridSize);
  }
  for (ix = 0; ix < gridQuantity; ix++) {
    line(ix * gridSize, 0, ix * gridSize, height);
  }
}

function drawDiamonds() {
  rectMode(CENTER);
  for (sx = 0; sx < gridQuantity; sx++) {
    for (sy = 0; sy < gridQuantity; sy++) {
      fill(100, 230, 170);
      rect(sx * gridSize, sy * gridSize, gridSize / 2);

      if (
        mouseX >= (sx * width) / 6 &&
        mouseX < ((sx + 1) * width) / 6 &&
        mouseY >= (sy * height) / 6 &&
        mouseY < ((sy + 1) * height) / 6
      ) {
        fill(sy * 200, sx * 100, sy + 100);
      } else {
        fill(240);
      }
      circle(sx * gridSize, sy * gridSize, gridSize / 3);
    }
  }
  for (cx = 0; cx < gridQuantity; cx++) {
    for (cy = 0; cy < gridQuantity; cy++) {
      Cross(cx * gridSize, cy * gridSize, cx * 5 + cy); // 25 crosses
    }
  }
}

function Cross(x, y, id) {
  push();
  translate(x + gridSize / 2, y + gridSize / 2); // rotation origin reset
  if (
    mouseX >= x &&
    mouseX < x + gridSize &&
    mouseY >= y &&
    mouseY < y + gridSize
  ) {
    angles[id] += 5;
  }
  rotate(angles[id]);
  noStroke();
  fill(250, 230, 0);
  rect(0, 0, gridSize / 8, gridSize / 1.7);
  rect(0, 0, gridSize / 1.7, gridSize / 8);
  pop();
}
