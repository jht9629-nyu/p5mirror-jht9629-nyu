// https://editor.p5js.org/jht9629-nyu/sketches/yjo8x8OI9
// 11.6 Painting with Pixels v5
// have dots track to pose keypoints

let video;
let vScale = 1;
let particles = [];
let slider;
let aLen = 127;
let sizeLow = 4;
let sizeHi = 20;
let bodyPose;
let connections;
let poses = [];
let currentPose;
function preload() {
  // Initialize MoveNet model with flipped video input
  bodyPose = ml5.bodyPose("MoveNet", { flipped: true });
}
function setup() {
  createCanvas(640, 480);
  // createCanvas(320, 240);
  pixelDensity(1);
  video = createCapture(VIDEO, { flipped: true });
  video.size(width / vScale, height / vScale);
  // video.hide();
  // moreDots();
  // slider = createSlider(0, 255, 127);
  // createSlider(min, max, [value], [step])
  createSlider(0, 255, aLen).input(function() {
    aLen = this.value();
  });
  createButton('More Dots').mousePressed(moreDots);
  createButton('Small Dots').mousePressed(smallDots);
  createButton('Big Dots').mousePressed(bigDots);
  background(0);
  // Start detecting poses from the video feed
  bodyPose.detectStart(video, gotPoses);
}
function draw() {
  draw_poses();
  draw_dots();
}
function draw_dots() {
  video.loadPixels();
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].show();
  }
}
function draw_poses() {
  // image(video, 0, 0);
  // At least one pose
  if (poses.length > 0) {
    let pose = poses[0];
    create_dots_for_pose(pose);
    // Draw a circle at the detected nose position
    // fill(236, 1, 90);
    // noStroke();
    // circle(pose.nose.x, pose.nose.y, 48);
  }
}
function create_dots_for_pose(pose) {
  currentPose = pose;
  if (particles.length > 0) return;
  for (var i = 0; i < pose.keypoints.length; i++) {
    let keyp = pose.keypoints[i];
    particles.push( new Particle(keyp.x, keyp.y, i) );
  }
  console.log('create_dots_for_pose particles.length', particles.length);
}
function gotPoses(results) {
  // Store detected poses in the global array
  poses = results;
}
function smallDots() {
  sizeLow = 4;
  sizeHi = 8;
  particles = [];
  background(0);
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
class Particle {
  constructor(x, y, index) {
    this.x = x;
    this.y = y;
    this.index = index;
    this.r = random(sizeLow, sizeHi);
  }
  update() {
    // this.x += random(-10, 10);
    // this.y += random(-10, 10);
    if (currentPose) {
      let keyp = currentPose.keypoints[this.index];
      this.x = keyp.x;
      this.y = keyp.y;
    }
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

// https://editor.p5js.org/jht9629-nyu/sketches/BGmTAvsh2
// 11.6 Painting with Pixels v2
// using slider input

// https://editor.p5js.org/jht9629-nyu/sketches/nSJPxBTdz
// 11.6 Painting with Pixels v3 - poseNet
// TRY: use point for pose to create dots

// https://editor.p5js.org/jht9629-nyu/sketches/x5c5iAAjH
// 11.6 Painting with Pixels v4
// use point for pose to create dots
