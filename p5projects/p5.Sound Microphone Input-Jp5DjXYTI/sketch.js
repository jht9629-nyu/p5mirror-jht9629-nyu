// https://editor.p5js.org/jht9629-nyu/sketches/Jp5DjXYTI
// https://editor.p5js.org/codingtrain/sketches/goeU3RUbU
// p5.Sound: Microphone Input

// vol always zero - no change
// try different browser
// same result in Safari, did ask for mic permission
// checked Chrome settings for p5 editor - mic allowed
// try in latest p5js lib 2.x


let mic;

function setup() {
  createCanvas(200, 200);
  mic = new p5.AudioIn();
  mic.start();
}

function draw() {
  background(0);
  let vol = mic.getLevel();
  console.log('vol', vol);
  ellipse(100, 100, 200, vol * 200);
}

// https://thecodingtrain.com/tracks/sound/sound/8-microphone-input
// Coding Train / Daniel Shiffman
// http://thecodingtrain.com
// Code for: https://youtu.be/q2IDNkUws-A
