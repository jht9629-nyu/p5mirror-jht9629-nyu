function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(220);
  let y = 0;
  while (y < height) {
    let x = 0;
    while (x < width) {
      // console.log('x', x);
      rect(x, y, 20+random(-5,5), 20+random(-5,5));
      x += 20;
    }
    y += 20;
  }
  noLoop();
}