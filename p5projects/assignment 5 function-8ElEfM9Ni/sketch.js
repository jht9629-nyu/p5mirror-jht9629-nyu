// https://editor.p5js.org/jht9629-nyu/sketches/8ElEfM9Ni
// 2026-wk06-Fiona-stars
// TRY: why createCanvas in draw? 
// https://editor.p5js.org/jj4692/sketches/WwYyTAR5L
// assignment 5: function
//background pattern with small stars
let backS_x = 0;
let backS_y = 0;
let backS_s = 10;

// the transparency of the galaxy
let t = 255;

function setup() {
  // createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  createCanvas(windowWidth, windowHeight);
  background(0, 0, 35, 28);
  backStars();

  galaxy();
  moon();
  // parameters - stars
  star(300, -100, color(151, 255, 190));
  star(-20, -60, color(255, 249, 172));
  star(-50, 120, color(252, 193, 107));
  star(100, 220, color(255, 165, 205));
  star(330, 400, color(255, 215, 95));
}

function backStars() {
  noStroke();
  // random places and random size,will shining all the time
  backS_x = random(width);
  backS_y = random(height);
  backS_s = random(2, 10);
  fill(225, 225, random(225));
  circle(backS_x, backS_y, backS_s);
}

// function galaxy or cloud
function galaxy() {
  //clouds made up of multiple rows of circles
  for (let row = 0; row < 27; row++) {
    let y = row * 26;
    let x = row * 32;

    // keep the galaxy in the canvas, when greater then the width, turns backward
    if (row * 32 > width) {
      x = width - (row * 34 - width);
    } else {
      x = row * 32;
    }

    //control the width for different rows
    let w;
    let s = width / 500;
    if (row == 0 || row == 26) {
      w = 200*s;
      t = 0;
    } else if (row == 1 || row == 25) {
      w = 160*s;
      t = 20;
    } else if (row == 2 || row == 24) {
      w = 240*s;
      t = 40;
    } else if (row == 3 || row == 23) {
      w = 420*s;
      t = 80;
    } else if (row == 4 || row == 22) {
      w = 340*s;
      t = 120;
    } else if (row == 5 || row == 21) {
      w = 260*s;
      t = 180;
    } else if (row == 6 || row == 20) {
      w = 180*s;
      t = 200;
    } else if (row == 7 || row == 19) {
      w = 120*s;
      t = 255;
    } else if (row == 8 || row == 18) {
      w = 140*s;
    } else if (row == 9 || row == 17) {
      w = 160*s;
    } else if (row == 10 || row == 16) {
      w = 260*s;
    } else if (row == 11 || row == 15) {
      w = 320*s;
    } else if (row == 12 || row == 14) {
      w = 380*s;
    } else {
      w = 460*s;
    }
    //seemed that the larger circles were drawn first and the smaller ones afterward, so i changed the order from increasing to decreasing
    for (let i = 8; i >= 0; i--) {
      if (i >= 7) {
        fill(2, 52, 124, t);
      } else if (i >= 5) {
        fill(95, 211, 211, t);
      } else if (i >= 3) {
        fill(6, 146, 218, t);
      } else if (i >= 2) {
        fill(39, 187, 247, t);
      } else if (i >= 1) {
        fill(182, 173, 244, t);
      } else {
        fill(224, 220, 245, t);
      }
      //    fill(100,100,200);
      ellipse(x, y, w + i * 30, 30);
    }
  }
}

// moon
function moon() {
  for (let i = 8; i >= 0; i--) {
    if (i >= 7) {
      fill(252, 193, 107);
    } else if (i >= 5) {
      fill(255, 215, 95);
    } else if (i >= 3) {
      fill(255, 231, 110);
    } else if (i >= 2) {
      fill(255, 249, 172);
    } else {
      fill(250, 249, 208);
    }
    //    fill(100,100,200);
    circle(370, 200, 60 + i * 10);
  }
}

function star(x, y, color) {
  fill(color);
  beginShape();
  vertex(x + 100, y + 125);
  vertex(x + 95, y + 150);
  vertex(x + 80, y + 140);
  vertex(x + 95, y + 155);
  vertex(x + 70, y + 165);
  vertex(x + 95, y + 166);
  vertex(x + 95, y + 190);
  vertex(x + 110, y + 165);
  vertex(x + 140, y + 170);
  vertex(x + 115, y + 160);
  vertex(x + 130, y + 150);
  vertex(x + 110, y + 150);
  vertex(x + 100, y + 125);
  endShape();
}
