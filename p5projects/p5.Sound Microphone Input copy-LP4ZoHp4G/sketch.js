// https://editor.p5js.org/jht9629-nyu/sketches/LP4ZoHp4G
// p5.Sound: Microphone Input p5js 2.x

// [sketch.js, line 21] "getLevel" could not be called as a function.
// vol undefined
// vol always zero - no change
// try different browser
// same result in Safari, did ask for mic permission
// checked Chrome settings for p5 editor - mic allowed
// try in latest p5js lib 2.x

// https://p5js.org/reference/p5.sound/
// https://p5js.org/reference/p5.sound/p5.AudioIn/
// try analyze -- fails
// try https://p5js.org/reference/p5.sound/p5.AudioIn/

let mic;
let analyze;

async function setup() {
  createCanvas(200, 200);
  mic = new p5.AudioIn();

  analyze = new p5.Amplitude();
  // mic.connect(analyze);
}

function mousePressed() {
  console.log('mousePressed');
  userStartAudio();
  mic.start();
  mic.connect(analyze);
}

function draw() {
  background(0);
  // let vol = mic.getLevel;
  // if (mic.getLevel == undefined) {
  //   console.log('mic.getLevel', mic.getLevel);
  //   return;
  // }
  let vol = analyze.getLevel();
  // let vol = mic.getLevel();

  console.log('vol', vol);
  ellipse(100, 100, 200, vol * 200);
}

// https://thecodingtrain.com/tracks/sound/sound/8-microphone-input
// Coding Train / Daniel Shiffman
// http://thecodingtrain.com
// Code for: https://youtu.be/q2IDNkUws-A

// https://editor.p5js.org/jht9629-nyu/sketches/Jp5DjXYTI
// https://editor.p5js.org/codingtrain/sketches/goeU3RUbU
// p5.Sound: Microphone Input