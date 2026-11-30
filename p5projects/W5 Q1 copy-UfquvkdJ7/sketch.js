// https://editor.p5js.org/bt2737-svg/sketches/Lm1ihMrAH

function setup() {
  createCanvas(1000, 400);
}

function draw() {
  background(220);
  for (let i = 0; i < 20; i++) {
    drawColumn(i);
  }
  // drawColumn(0);
  // drawColumn(1);
  // drawColumn(2);
  // drawColumn(3);
  // drawColumn(3);
  // drawColumn(4);
  // drawColumn(5);
  // drawColumn(6);
  // drawColumn(7);
  // drawColumn(8);
  // drawColumn(9);
  // drawColumn(10);
  // drawColumn(11);
  // drawColumn(12);
  // drawColumn(13);
  // drawColumn(14);
  // drawColumn(15);
  // drawColumn(16);
  // drawColumn(17);
  // drawColumn(18);
  // drawColumn(19);
  // drawColumn(20);
}

function drawColumn(i) {
  let w = width / 20;
  let x = i * w;
  if (mouseX >= x && mouseX < x + w) {
    fill(255, 0, 0);
  } else {
    fill(180);
  }
  rect(x, 0, w, height);
}
