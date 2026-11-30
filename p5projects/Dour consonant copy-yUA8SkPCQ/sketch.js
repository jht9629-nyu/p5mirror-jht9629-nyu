// https://editor.p5js.org/jerryz20040818jj/sketches/1pH4r3dqQ
// Jerry //
let bubbles = [];

function setup() {
  createCanvas(400, 400);
  for (let i = 0; i < 20; i++) {
    bubbles.push(new Bubble(random(100, 350), random(100, 350)));
  }
}

function draw() {
  background(0);
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].move();
    bubbles[i].display();
  }
}

function mousePressed() {
  // console.log('bubbles.length', bubbles.length);
  for (let i = bubbles.length - 1; i >= 0; i--) {
    // console.log('x, y', bubbles[i].x, bubbles[i].y)
    let d = dist(bubbles[i].x, bubbles[i].y, mouseX, mouseY);
    if (d < 24) {
      bubbles.splice(i, 1);
    }
  }
}

class Bubble {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 24;
    this.xspeed = 3;
    this.yspeed = 3;
  }

  display() {
    stroke(255);
    fill(255, 0, 150, 50);
    circle(this.x, this.y, this.size);
  }

  move() {
    this.x = this.x + this.xspeed;
    this.y = this.y + this.yspeed;
    if (this.x < 0 || this.x > 400) {
      this.xspeed = this.xspeed * -1;
    }
    if (this.y < 0 || this.y > 400) {
      this.yspeed = this.yspeed * -1;
    }
    // console.log("this.y");
  }
}
