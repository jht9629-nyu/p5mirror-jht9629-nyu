// https://editor.p5js.org/jht9629-nyu/sketches/BGmTAvsh2
// 11.6 Painting with Pixels v2
// using slider input

let video;
let vScale = 1;
let particles = [];
let slider;
let aLen = 127;
let sizeLow = 4;
let sizeHi = 20;

function setup() {
  createCanvas(640, 480);
  // createCanvas(320, 240);
  pixelDensity(1);
  video = createCapture(VIDEO);
  video.size(width / vScale, height / vScale);
  video.hide();
  moreDots();
  // slider = createSlider(0, 255, 127);
  // createSlider(min, max, [value], [step])
  createSlider(0, 255, aLen).input(function() {
    aLen = this.value();
  });

  createButton('More Dots').mousePressed(moreDots);
  createButton('Small Dots').mousePressed(smallDots);
  createButton('Big Dots').mousePressed(bigDots);

  background(0);
}
function smallDots() {
  sizeLow = 4;
  sizeHi = 8;
  clearDots();
}
function clearDots() {
  particles = [];
  background(0);
  moreDots();
}
function bigDots() {
  sizeLow = 10;
  sizeHi = 20;
  clearDots()
}
function moreDots() {
  for (var i = 0; i < 100; i++) {
    particles.push( new Particle(random(width), random(height)) );
  }
  console.log('particles.length', particles.length);
}

function draw() {
  video.loadPixels();
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].show();
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = random(sizeLow, sizeHi);
  }
  update() {
    this.x += random(-10, 10);
    this.y += random(-10, 10);
    this.x = constrain(this.x, 0, width);
    this.y = constrain(this.y, 0, height);
  }
  show() {
    noStroke();
    let px = floor(this.x / vScale);
    let py = floor(this.y / vScale);
    let col = video.get(px, py);
    //console.log(col);
    fill(col[0], col[1], col[2], aLen);
    // fill(col[0], col[1], col[2], slider.value());
    ellipse(this.x, this.y, this.r, this.r);
  }
}

// https://editor.p5js.org/jht9629-nyu/sketches/sd8fP5xtL
// https://editor.p5js.org/codingtrain/sketches/0tRpxGdaq
// 11.6 Painting with Pixels
