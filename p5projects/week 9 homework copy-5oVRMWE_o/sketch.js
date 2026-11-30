// reference：https://editor.p5js.org/codingtrain/sketches/LdEmvXdGI
let video;
let faceMesh;
let faces = [];

// create a particles to make interactive effect
let particle = [];
// Interval when creating particles
let particleSize = 18;
// test mouth is open or not
let mouthOpen = false;
let Opened = false;

let brushSize = 60;

function preload() {
  faceMesh = ml5.faceMesh({ maxFaces: 1, flipped: true });
}

function gotFaces(results) {
  // console.log(results);
  faces = results;
}
function setup() {
  createCanvas(640, 480);
  // pixel density,capture the color in video, reference:https://editor.p5js.org/jht9629-nyu/sketches/sd8fP5xtL
  pixelDensity(1);
  video = createCapture(VIDEO, { flipped: true });
  video.hide();

  //Connect the camera to FaceMesh
  faceMesh.detectStart(video, gotFaces);

  // create the particles
  for (let y = 0; y < height; y += particleSize) {
    for (let x = 0; x < width; x += particleSize) {
      let p = {
        x: x,
        y: y,
        size: random(8, 25),
        blurred: false,
        erased: false,
      };
      particle.push(p);
    }
  }
}

// function mousePressed() {
//   console.log(faces);
// }

function draw() {
  background(0);
  image(video, 0, 0);

  mouthOpen = false;

  if (faces.length > 0) {
    let lips = faces[0].lips;

    // check if the mouth is open, base on the mouse height
    mouthOpen = lips.height > 50;

    // strokeWeight(4);
    // noFill();
    // stroke(255, 100, 255);
    // rect(lips.x, lips.y, lips.width, lips.height);

    // show the mouth state, At this moment the mouth is open, whereas a moment ago it was not
    if (mouthOpen && Opened == false) {
      for (let i = 0; i < particle.length; i++) {
        let p = particle[i];
        p.erased = false;
      }
    }
    if (mouthOpen) {
      //make particles around mouth to blurred
      for (let i = 0; i < particle.length; i++) {
        let p = particle[i];
        let d = dist(
          p.x,
          p.y,
          lips.x + lips.width / 2,
          lips.y + lips.height / 2
        );

        if (d < 80 && p.erased == false) {
          p.blurred = true;
        }
      }
    }
  }
  // use mouse to erase the blurred
  for (let i = 0; i < particle.length; i++) {
    let p = particle[i];
    let d = dist(mouseX, mouseY, p.x, p.y);

    if (d < brushSize) {
      p.blurred = false;
      p.erased = true;
    }
  }

  // draw the blurred particles
  for (let i = 0; i < particle.length; i++) {
    let p = particle[i];

    if (p.blurred && p.erased == false) {
      //Read the color at a specified location in an image
      let color = video.get(p.x, p.y);
      noStroke();
      fill(color[0], color[1], color[2], 240);

      circle(p.x, p.y, p.size);
    }
  }
  // remember the current mouth state
  Opened = mouthOpen;
}
