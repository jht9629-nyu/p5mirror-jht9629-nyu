let x = 0;
let y = 0;
function setup() {
  createCanvas(400, 300);
  background(0);
}
function draw() {
  // background(0)
  let lineWidth = random(4, 30);
  let squareSize = random(5, 200);
  rectMode(CENTER);
  strokeWeight(lineWidth);
  stroke(0, 0, 255, 10);
  fill(0, 255, x, 10);
  // fill(x, 255, 0, 10);
  circle(x, 50, squareSize/2);
  circle(400-x, 200, squareSize/4);
  fill(255, 0, 0, 10);
  square(x, y, squareSize);
  x = (x + 1) % width;
  y = (y + 1) % width;
}

// https://editor.p5js.org/jht9629-nyu/sketches/f8ydgj14E
// https://editor.p5js.org/codingtrain/sketches/Sl8ml_Lz8

// The random() Function (Random Square Design)
// Code! Programming with p5.js
// The Coding Train / Daniel Shiffman
// https://thecodingtrain.com/beginners/p5js/beginners/p5js/2.4-random.html
// https://youtu.be/POn4cZ0jL-o

// Random Square Design: https://editor.p5js.org/codingtrain/sketches/Sl8ml_Lz8
// Random House Exercise: https://editor.p5js.org/codingtrain/sketches/HGq_S0Z5H
// Random Points: https://editor.p5js.org/codingtrain/sketches/h7hFqoV6H
// Painting Exercise 1: https://editor.p5js.org/codingtrain/sketches/stERy5a1D
// Painting Exercise 2: https://editor.p5js.org/codingtrain/sketches/IyyJ1QYKh
