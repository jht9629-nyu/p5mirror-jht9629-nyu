// https://editor.p5js.org/jht9629-nyu/sketches/xEYLCl3hW
// Pixelated mirror v1
// https://editor.p5js.org/icm4.0/sketches/OGSIfgFgy
// Pixelated mirror
// https://github.com/ITPNYU/ICM-2026-Media/wiki/Homework-Mimi-04#week-8

// Declare a variable to hold my webcam image
let cam;

function setup() {
  createCanvas(640, 480);
  // Create a video DOM element that grabs the video stream from my webcam
  cam = createCapture(VIDEO);
  // Hide the DOM element
  cam.hide();
}

function draw() {
  background(220);
  
  // Why don't I need this?
  //cam.loadPixels();
  
  // Loop through every 20th pixel
  for(let x = 0; x < width; x+=20) {
    for(let y = 0; y < height; y+=20) {
      // Get the color at this x,y location
      let col = cam.get(x,y);
      // Use it to fill a 50x50 rectangle
      fill(col);
      rect(x, y, 20, 20);
    }
  }
  // Why do I need this?
  //cam.updatePixels();
  
  //image(cam, 0, 0);
}