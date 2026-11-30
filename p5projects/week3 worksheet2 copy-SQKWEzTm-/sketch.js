
let redX = false;
let mouse = false;
function setup() {
  createCanvas(600, 300);
}
function draw() {
  background(255);
  line(200, 0, 200, 300);
  line(400, 0, 400, 300);
  if (redX) {
    fill(255, 0, 0);
  } else {
    fill(255);
  }
  rect(0, 0, 200, 300);
  if (mouseX > 0 && mouseX < 200) {
    if (mouse == false) {
      console.log('redX', redX)
      redX = !redX;
      mouse = true;
    }
    rect(0, 0, 200, 300);
  } else if (mouseX > 200 && mouseX < 400) {
    rect(200, 0, 200, 300);
  } else if (mouseX > 400 && mouseX < 600) {
    rect(400, 0, 200, 300);
  }
}
