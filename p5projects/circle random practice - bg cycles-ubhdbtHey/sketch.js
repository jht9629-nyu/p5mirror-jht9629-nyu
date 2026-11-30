// https://editor.p5js.org/jht9629-nyu/sketches/ubhdbtHey
// circle random practice - bg cycles

let x, y, r, g, b;
let bg = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(bg);
  bg = (bg + 1) % 255;

  r = random(255);
  g = random(255);
  b = random(255);
  x = random(50, 100);

  noStroke();
  fill(r, g, b, 50);
  ellipse(mouseX, mouseY, x);
}

function mousePressed() {
  bg=0;
}

// https://editor.p5js.org/Wangshu11/sketches/gUbX1-xvy
// circle random practice copy