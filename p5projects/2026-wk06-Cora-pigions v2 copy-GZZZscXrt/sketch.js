// https://editor.p5js.org/jht9629-nyu/sketches/TYdOPZfoG
// 2026-wk06-Cora-pigions v2
// TRY: adjustable number of pigeons
// https://editor.p5js.org/iconunL/sketches/NedRBW-Ev
let pscale = 1
let x = 0;
let pigeonX = -80; // 第一只鸽子的位置
let y = 65;
let wh = 58;
let wup = true;
var pup = false;
let py = -80;
let h = 25;
let spacing = 140; // 鸽子之间的距离
let npigeon = 5;
function setup() {
  createCanvas(windowWidth, windowHeight);
  pscale = width / npigeon * 0.02;
}

function draw() {
  drawRoad();
  //poop movement
  h = h + 1 / 2;
  py = py + 3;
  if (py > height) {
    py = 50;
    h = 25;
  }
  for (let i = 0; i < npigeon; i++) {
    x = pigeonX - i * spacing;
    drawPoop();
    drawPigeon();
  }
  pigeonX = pigeonX + 2;
  if (pigeonX > width + 620) {
    pigeonX = -80;
  }
}

//Background Road
function drawRoad() {
  background(100);
  for (let ry = 150; ry < height; ry += 180) {
    for (let rx = 25; rx < width + 25; rx = rx + 50) {
      rectMode(CENTER);
      fill(255, 196, 48);
      rect(rx, ry, 25);
    }
  }
  rectMode(CENTER);
  fill(100);
  rect(width - 160, height / 2, 170, height);
  for (let ly = 30; ly < height + 30; ly = ly + 60) {
    rectMode(CENTER);
    fill(250);
    rect(width - 160, ly, 150, 30);
  }
}
//Pigeon
function drawPigeon() {
  noStroke();
  // fill(47, 69, 116);
  // bezier(x - 35, y + 4, x - 62, y + 6, x - 62, y + 27, x - 35, y + 8);
  // bezier(x - 30, y + 9, x - 56, y + 11, x - 57, y + 32, x - 30, y + 13);
  // bezier(x - 20, y + 13, x - 50, y + 15, x - 50, y + 37, x - 22, y + 16);
  fill(147, 194, 254);
  ellipseMode(CENTER);
  ellipse(x, y, 82 * pscale, 70 * pscale);
  // fill(47, 69, 116);
  // ellipse(x + 37, y - 11, 45, 45);
  // //wings
  // ellipseMode(CORNER);
  // ellipse(x - 24, y - 6, 38, wh);
  // stroke(147, 194, 254);
  // strokeWeight(3);
  // line(x - 30, y - 1 + wh / 5, x + 14, y - 1 + wh / 5);
  // line(x - 30, y - 6 + wh / 8, x + 14, y - 6 + wh / 8);
  noStroke();
  //wings movement
  if (wup) {
    wh = wh - 5 / 4;
  } else {
    wh = wh + 5 / 4;
  }
  if (wh > 58) {
    wup = true;
  }
  if (wh < 10) {
    wup = false;
  }

  //mouth
  fill(0);
  bezier(x + 56, y - 8, x + 68, y - 10, x + 68, y - 14, x + 57, y - 13);
  bezier(x + 56, y - 10, x + 56, y - 6, x + 70, y - 2, x + 56, y - 2);
  fill(255, 185, 38);
  arc(x + 40, y - 22, 12, 8, -PI / 16, (15 * PI) / 16);
  fill(0);
  ellipse(x + 42, y - 18, 4);
  fill(150);
  ellipse(x + 53, y - 15, 3);

  //pigeon movement
  if (pup) {
    y = y - 1 / 4;
  } else {
    y = y + 1 / 4;
  }
  if (y > 75) {
    pup = true;
  }
  if (y < 65) {
    pup = false;
  }
}

//poop
function drawPoop() {
  fill(255);
  let px = x - 27;
  bezier(px, py, px - 10, py + h, px + 10, py + h, px, py);
}
