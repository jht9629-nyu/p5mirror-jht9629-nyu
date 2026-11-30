// https://editor.p5js.org/jht9629-nyu/sketches/dKLsraZ9f
// 2:4 Loopy % Drum v2

// Array of sounds
let sounds = [];
// Moving the rectangle across the screen
let x = 0;
// Height of each drum row
let h = 0;
async function setup() {
  createCanvas(windowWidth, windowHeight);
  // Load all the sounds
  for (let s = 0; s < 7; s++) {
    sounds[s] = await loadSound('data/' + s + '.mp3');
  }
  // Calculate the h of each drum row once
  h = height / sounds.length;
  noStroke();
  fill('black');
}
function draw() {
  // Move across the screen
  x++;
  // When we get to the right edge, start over
  if (x > width) {
    background('white');
    x = 0;
  }
  let beat = 60;
  for (let s = 0; s < 2; s++) {
    // Use multiply beat by s
    if (frameCount % (beat * (s + 1)) == 1) {
      sounds[6-s].play();
      let y = s * h;
      rect(x, y, 5, 10);
    }
  }
  // let beat = 300;
  // for (let s = 0; s < 7; s++) {
  //   // Make it more random
  //   //beat += floor(random(s*sounds.length));
  //   // Divide beat by s
  //   if (frameCount % (beat / (s + 1)) == 1) {
  //     sounds[s].play();
  //     let y = s * h;
  //     rect(x, y, 5, 10);
  //   }
  // }
}

// https://editor.p5js.org/jht9629-nyu/sketches/DkLp0yLyD
// 2:4 Loopy % Drum v1
// https://editor.p5js.org/icm4.0/sketches/_ZHgs0L2V
// 2:4 Loopy % Drum
