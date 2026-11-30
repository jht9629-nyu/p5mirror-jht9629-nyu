// https://editor.p5js.org/jht9629-nyu/sketches/8GfoA0_pE
// cat pixelate with get() v1

// https://editor.p5js.org/icm4.0/sketches/6cDiQM6mV
// cat pixelate with get()

// Declare a variable for cat
let cat;
// Declare a cell size value
let sz = 10;

async function setup() {
  // Load the cat image
  cat = await loadImage('cat.jpg');
  // Size the canvas based on the cat
  createCanvas(cat.width, cat.height);
  noStroke();
}

function draw() { 
  background(random(255), random(255), random(255));
  
  cat.loadPixels();
  
  // Get the rgba color at each x,y coordinate
  for(let x = 0; x < width; x+=sz) {
    for (let y = 0; y < height; y+=sz) {
      fill(cat.get(x,y));
      rect(x, y, sz, sz);
    }
  }
  
  // Map it to the mouse
  sz = map(mouseX, 0, width, 40, 1);
  // Get rid of decimals
  sz = floor(sz);
  // Keep it within 1 to 40 pixels
  sz = constrain(sz, 1, 40);
  
  
  //cat.updatePixels();
  
  // Draw the image of the cat to the canvas
  //image(cat, 0, 0);
}



