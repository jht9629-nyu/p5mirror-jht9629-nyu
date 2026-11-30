// https://editor.p5js.org/jht9629-nyu/sketches/MxH_OvE7c
// 2026-wk06-Forward-circle
// TRY fix createCanvas, let circle, does not follow
// https://editor.p5js.org/qw2689/sketches/CelUozUWN
// Local oatmeal copy
let mouthOpen = 0;
let mouthDir = 1;
function setup() {
  createCanvas(400, 400);
  circleX = random(width);
  circleY = random(height * 0.5, height * 0.5);
}
function draw() {
  background(100, 180, 255);
  chaseMouse();
  mouthMove();
  drawCircle();
  drawCursor();
}
function chaseMouse() {
  let speed = 0.03;
  circleX += (mouseX - circleX) * speed;
  circleY += (mouseY - circleY) * speed;
}
function mouthMove() {
  mouthOpen = mouthOpen + 0.03 * mouthDir;
  if (mouthOpen >= 1 || mouthOpen <= 0) {
    mouthDir = mouthDir * -1;
  }
}
function drawCircle() {
  noFill();
  stroke(255, 50, 0);
  strokeWeight(8);
  let w = width * 0.25;
  let h = height * 0.08 + mouthOpen * height * 0.25;
  ellipse(circleX, circleY, w, h);
}
function drawCursor() {
  stroke(0, 255, 0);
  strokeWeight(20);
  point(mouseX, mouseY);
}
