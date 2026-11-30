let ba = []
function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < 4; i++) {
    ba.push(new Bubble(random(width), random(height), 24 + i*10))
  }
}
function draw() {
  background(0);
  for (let i = 0; i < ba.length; i++) {
    ba[i].move();
    ba[i].show();
  }
}
function mousePressed() {
  for (let i = 0; i < 4; i++) {
    ba.push(new Bubble(random(width), random(height), 24 + i*10))
  }
}
class Bubble {
  constructor(x, y, r) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.c = color(random(255),random(255),random(255), 128)
  }
  move() {
    this.x = this.x + random(-5, 5);
    if (this.x < 0 || this.x > width) {
      this.x = random(width);
    }
    this.y = this.y + random(-5, 5);
    if (this.y < 0 || this.y > height) {
      this.y = random(height);
    }
  }
  show() {
    fill(this.c);
    strokeWeight(4);
    // noFill();
    ellipse(this.x, this.y, this.r, this.r);
  }
}
// Classes in JavaScript with ES6
// Code! Programming with p5.js
// The Coding Train / Daniel Shiffman
// https://thecodingtrain.com/beginners/p5js/6.2-classes.html
// https://youtu.be/T-HGdc8L-7w
// https://editor.p5js.org/codingtrain/sketches/qi7N4LWq

// https://editor.p5js.org/jht9629-nyu/sketches/AeHWvC7E9
