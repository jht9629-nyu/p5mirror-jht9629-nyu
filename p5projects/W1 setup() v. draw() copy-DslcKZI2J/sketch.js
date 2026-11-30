// https://editor.p5js.org/jht9629-nyu/sketches/DslcKZI2J
// https://editor.p5js.org/icm4.0/sketches/EIwtIgXzd
// Start position of a shape that will move
let x
function setup() {
  // Create a canvas that is 400 pixels wide by 400 pixels tall
  createCanvas(400, 400);
  x = width/2;
}
function draw() {
  // Draw a gray background
  background(220);
  // Change the horizontal position of the shape over time
  x++;
  // Describes mouse interaction
  if (mouseX > x && mouseX < x + 50) {
    x = mouseX;
  }
  // Draw the shape
  rect(x, 200, 50, 50);
}
