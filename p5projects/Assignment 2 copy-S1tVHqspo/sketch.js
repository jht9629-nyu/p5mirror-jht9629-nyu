// https://editor.p5js.org/jht9629-nyu/sketches/S1tVHqspo

let secondsRadius;
let minutesRadius;
let hoursRadius;
let clockDiameter;

let r, g, b;
//random color for the background

let circleX = 0;
let circleY = 0;
let circleSteps = 1;
//circle following mouse

function setup() {
  createCanvas(400, 400);
  stroke(255);
  angleMode(DEGREES);
  circleX = 200;
  circleY = 150;

  // Set radius for each shape based on canvas dimensions
  let radius = min(width, height) / 2;
  secondsRadius = radius * 0.71;
  minutesRadius = radius * 0.6;
  hoursRadius = radius * 0.5;
  clockDiameter = radius * 1.7;

  pickRandomColor();
}

function pickRandomColor() {
  r = random(255);
  g = random(255);
  b = random(255);
}

function mousePressed() {
  pickRandomColor();
}

function draw() {
  background(230);

  // Move origin to center of canvas
  push();
  translate(width / 2, height / 2);

  // Draw the clock background
  circlecolor = random(4, 255);
  noStroke();
  fill(244, 122, 158);
  ellipse(0, 0, clockDiameter + 25, clockDiameter + 25);
  fill(r, g, b);
  ellipse(0, 0, clockDiameter, clockDiameter);

  // Calculate angle for each hand
  let secondAngle = map(second(), 0, 60, 0, 360);
  let minuteAngle = map(minute(), 0, 60, 0, 360);
  let hourAngle = map(hour(), 0, 12, 0, 360);

  stroke(255);

  // Second hand
  push();
  rotate(secondAngle);
  strokeWeight(1);
  line(0, 0, 0, -secondsRadius);
  pop();

  // Minute hand
  push();
  strokeWeight(2);
  rotate(minuteAngle);
  line(0, 0, 0, -minutesRadius);
  pop();

  // Hour hand
  push();
  strokeWeight(4);
  rotate(hourAngle);
  line(0, 0, 0, -hoursRadius);
  pop();

  // Tick markers around perimeter of clock
  push();
  strokeWeight(2);
  for (let ticks = 0; ticks < 60; ticks += 1) {
    point(0, -secondsRadius);
    rotate(6);
  }
  pop();
  pop();

  fill(255, 204, 209);
  let dx = (mouseX - circleX) / circleSteps;
  let dy = (mouseY - circleY) / circleSteps;
  circleX = circleX + dx;
  circleY = circleY + dy;
  circle(circleX, circleY, 64);
}

// https://p5js.org/examples/Calculating-Values-Clock/

//https://editor.p5js.org/bt2737-svg/sketches/8HM_GnlaM

