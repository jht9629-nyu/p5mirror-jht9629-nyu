// https://editor.p5js.org/jht9629-nyu/sketches/XZxVR6m3B
// polar heart v7 - obj array
let objs = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220);
  stroke(255, 0, 0);
  strokeWeight(2);
  noFill();
  let cx = width / 2;
  let cy = height / 2
  let scaleFactor = 0.5;
  objs.push({cx, cy, scaleFactor, angleOffset: 0, color: [255,0,0], shape: 1});
  objs.push({cx, cy, scaleFactor, angleOffset: 180, color: [0, 0, 0], shape: 2});
  objs.push({cx, cy, scaleFactor, angleOffset: 90, color: [255, 255, 0], shape: 2});
  objs.push({cx, cy, scaleFactor, angleOffset: 270, color: [0, 255, 0], shape: 2});
  for (obj of objs) {
    if (obj.shape == 1) {
      drawHeartLineFill(obj);
    }
    else {
      drawHeartOutline(obj);
    }
  }
  // drawHeartLineFill();
  // stroke(0, 0, 0);
  // drawHeartOutline({cx, cy, scaleFactor, angleOffset:180});
  // stroke(255, 255, 0);
  // drawHeartOutline({cx, cy, scaleFactor, angleOffset:90});
  // stroke(0, 255, 0);
  // drawHeartOutline({cx, cy, scaleFactor, angleOffset:270});
}
function drawHeartLineFill({cx, cy, scaleFactor, angleOffset, color}) {
  stroke(color);
  for (let angle = 0; angle < 360; angle++) {
    push();
    // Move origin to the center of the canvas
    translate(cx, cy);
    rotate(radians(angleOffset));
    // Parametric equations for a heart shape
    let t = radians(angle);
    let x = 16 * pow(sin(t), 3);
    let y = -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t));
    // Scale the heart for better visibility 15 --> 500 
    x *= 15 * scaleFactor * width / 500;
    y *= 15 * scaleFactor * width / 500;
    strokeWeight(1);
    line(0, 0, x, y);
    pop();
  }
}
function drawHeartOutline({cx, cy, scaleFactor, angleOffset, color}) {
  stroke(color);
  for (let angle = 0; angle < 360; angle++) {
    push();
    // Move origin to the center of the canvas
    translate(cx, cy);
    rotate(radians(angleOffset));
    // Parametric equations for a heart shape
    let t = radians(angle);
    let x = 16 * pow(sin(t), 3);
    let y = -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t));
    // Scale the heart for better visibility 15 --> 500 
    x *= 15 * scaleFactor * width / 500;
    y *= 15 * scaleFactor * width / 500;
    circle(x, y, 2);
    pop();
  }
}

// https://editor.p5js.org/jht9629-nyu/sketches/phdkJtq2y
// polar heart v0
// google: p5js script to draw a heart shape using polar coordinates

// https://editor.p5js.org/jht9629-nyu/sketches/JZ3TXy0tu
// polar heart v1
// draw points as circles

// https://editor.p5js.org/jht9629-nyu/sketches/1dJDnBU01
// polar heart v2 -- draw enclosed hearts

// https://editor.p5js.org/jht9629-nyu/sketches/RnVKulibW
// polar heart v3 -- draw hearts for loop drawHeart function

// https://editor.p5js.org/jht9629-nyu/sketches/62VNlFBXi
// polar heart v4 - responsive

// https://editor.p5js.org/jht9629-nyu/sketches/gDv_bnzzb
// polar heart v5 - line fill

// https://editor.p5js.org/jht9629-nyu/sketches/TZcabLajj
// polar heart v6 - object literal
