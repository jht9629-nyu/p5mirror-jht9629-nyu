// https://editor.p5js.org/jht9629-nyu/sketches/vZHbbF27w
// cat pixelate loadImage get() v2
// https://p5js.org/reference/p5.Image/get/
let cat; // for cat jpg image
let cell = 10; // cell size
let minCell = 20, maxCell = 40; // range of cell size
async function setup() {
  // Load the cat image
  cat = await loadImage("cat.jpg");
  // Size the canvas based on the cat
  createCanvas(cat.width, cat.height);
  noStroke();
}
function draw() {
  // Get the rgba color at each x,y coordinate
  for (let x = 0; x < width; x += cell) {
    for (let y = 0; y < height; y += cell) {
      let pix = cat.get(x, y);
      //console.log('x', x, 'y', y, 'pix', pix);
      fill(pix);
      rect(x, y, cell, cell);
    }
  }
  // Map mouseX to cell value minCell...maxCell
  cell = map(mouseX, 0, width, minCell, maxCell, true);
  // console.log('cell', cell);
}

// TRY: add slider ui element from 
// https://editor.p5js.org/jht9629-nyu/sketches/UYiQ_IKf2
// 3.5 DOM Kit slider checkbox select

// https://p5js.org/reference/p5/map/
// withinBounds=true

// https://editor.p5js.org/jht9629-nyu/sketches/8GfoA0_pE
// cat pixelate with get() v1

// https://editor.p5js.org/icm4.0/sketches/6cDiQM6mV
// cat pixelate with get()
