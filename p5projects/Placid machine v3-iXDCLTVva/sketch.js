// https://editor.p5js.org/jht9629-nyu/sketches/EnORvAY60
// 2026-wk06-Yuyao-Placid v2
// TRY: replace createCanvas 800,800
// https://editor.p5js.org/yw9954/sketches/MX4wocXYw
let ncell = 15;
let cellSize = 20;
let cols;
let rows;
let colors = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  setupGrid();
}
// Main function
// Organizes the drawing process
function draw() {
  background(255);
  drawGrid();
}
// Function 1: Create the grid data
function setupGrid() {
  cellSize = width / ncell
  // cols = ceil(width / cellSize);
  // rows = ceil(height / cellSize);
  cols = ncell;
  rows = ncell;
  for (let row = 0; row < rows; row++) {
    colors[row] = [];
    for (let col = 0; col < cols; col++) {
      colors[row][col] = null;
    }
  }
}
// Function 2: Draw all grid cells
function drawGrid() {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      drawCell(row, col);
    }
  }
}
// Function 3: Draw one cell
function drawCell(row, col) {
  let x = col * cellSize;
  let y = row * cellSize;
  if (colors[row][col] !== null) {
    fill(colors[row][col]);
  } else {
    fill(255);
  }
  stroke(0);
  strokeWeight(1);
  rect(x, y, cellSize, cellSize);
}
// Function 4: Change the color of a clicked cell
function changeCellColor(row, col) {
  colors[row][col] = color(random(255), random(255), random(255));
}
// Check which cell the mouse clicks
function mousePressed() {
  let col = floor(mouseX / cellSize);
  let row = floor(mouseY / cellSize);
  if (col >= 0 && col < cols && row >= 0 && row < rows) {
    changeCellColor(row, col);
  }
}
// Resize the canvas when the
// browser's size changes.
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  setupGrid();
}