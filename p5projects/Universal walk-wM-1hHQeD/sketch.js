function setup() {
  createCanvas(400, 400);
  new AnalogSlider();
  new AnalogSlider();
  new AnalogSlider();
}

function draw() {
  background(220);
  fill('red');
  let w = width / 2;
  let h = height / 2;
  rect(0, 0, w, h);
}