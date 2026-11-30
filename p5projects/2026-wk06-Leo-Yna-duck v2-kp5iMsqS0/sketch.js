// https://editor.p5js.org/jht9629-nyu/sketches/kp5iMsqS0
// 2026-wk06-Leo-Yna-duck v2
// TRY: replace createCanvas 400,400 
// https://editor.p5js.org/bt2737-svg/sketches/zBhGN8lK7
// ICM Week 3 Pair Work - Leo and Yna copy - HOMEWORK
let cols = 10;
let rows = 10;

let cellWidth;
let cellHeight;

let colors = [];
let picture = [];

let design = [
  "SSSSSSSSSS",
  "SSSSSSSSSS",
  "SSSSYYYYSS",
  "SSSYYYBYOS",
  "SSYYYYYYSS",
  "WYYYYYYYYW",
  "WWYYYYYYWW",
  "WWWOWWOWWW",
  "WDWWDWWDWW",
  "DWWDWWDWWD"
];

function setup() {
  createCanvas(400, 400);

  CellSize();
  createPicture();
  hideCells();
}

function draw() {
  background(255);
  drawGrid();
}



// Calculate the size of each cell based on canvas size
function CellSize() {
  cellWidth = width / cols;
  cellHeight = height / rows;
}

// Create the duck picture using letters and colors
function createPicture() {
  let sky = color(180, 225, 255);
  let water = color(70, 160, 220);
  let darkWater = color(40, 120, 190);
  let yellow = color(255, 215, 50);
  let orange = color(255, 140, 30);
  let black = color(0);

  for (let row = 0; row < rows; row++) {
    picture[row] = [];

    for (let col = 0; col < cols; col++) {
      let letter = design[row][col];

      if (letter === "S") {
        picture[row][col] = sky;
      } else if (letter === "W") {
        picture[row][col] = water;
      } else if (letter === "D") {
        picture[row][col] = darkWater;
      } else if (letter === "Y") {
        picture[row][col] = yellow;
      } else if (letter === "O") {
        picture[row][col] = orange;
      } else if (letter === "B") {
        picture[row][col] = black;
      }
    }
  }
}

// Hide all cells at the beginning
function hideCells() {
  for (let row = 0; row < rows; row++) {
    colors[row] = [];

    for (let col = 0; col < cols; col++) {
      colors[row][col] = null;
    }
  }
}

// Draw the grid and display revealed colors
function drawGrid() {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      drawCell(row, col);
    }
  }
}

// Draw one individual cell
function drawCell(row, col) {
  let x = col * cellWidth;
  let y = row * cellHeight;

  if (colors[row][col] !== null) {
    fill(colors[row][col]);
  } else {
    fill(255);
  }

  stroke(0);
  strokeWeight(1);
  rect(x, y, cellWidth, cellHeight);
}


function mousePressed() {
  let col = floor(mouseX / cellWidth);
  let row = floor(mouseY / cellHeight);

  if (col >= 0 && col < cols &&
      row >= 0 && row < rows) {
    colors[row][col] = picture[row][col];
  }
}

