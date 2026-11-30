let bubble1;
let bubble2;
let bubble3;
function setup() {
  createCanvas(600, 400);
  bubble1 = new Bubble(random(width), random(height), 24);
  bubble2 = new Bubble(random(width), random(height), 48);
  bubble3 = new Bubble(random(width), random(height));
}
function draw() {
  background(0);
  bubble1.move();
  bubble1.show();
  bubble2.move();
  bubble2.show();
  bubble3.move();
  bubble3.show();
}
class Bubble {
  constructor(x, y, r) {
    this.x = x;
    this.y = y;
    this.r = r;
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
    stroke(255);
    strokeWeight(4);
    noFill();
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
