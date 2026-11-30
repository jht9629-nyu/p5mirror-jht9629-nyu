// https://editor.p5js.org/jht9629-nyu/sketches/cCWt79uNV
// addded <!-- noprotect --> 
// to fix p5 warning
// https://editor.p5js.org/jf5590/sketches/AvPrafgNY
// 2026-wk10-guinea pig-Angela
let img;
let originalPixels;
let distortion = 0;

let photoX, photoY;
let displayW, displayH;

async function setup() {
  createCanvas(800, 600);
  pixelDensity(1);

  img = await loadImage("IMG_3610.JPG");

  // Make the image smaller for faster processing.
  img.resize(160, 0);
  img.loadPixels();

  originalPixels = new Uint8ClampedArray(img.pixels);

  displayW = img.width * 3;
  displayH = img.height * 3;

  photoX = (width - displayW) / 2;
  photoY = (height - displayH) / 2;
}

function draw() {
  background(245);

  if (!img || !originalPixels) {
    return;
  }

  // Find the closest point on the photograph.
  let closestX = constrain(
    mouseX, photoX, photoX + displayW
  );

  let closestY = constrain(
    mouseY, photoY, photoY + displayH
  );

  let mouseDistance = dist(
    mouseX, mouseY, closestX, closestY
  );

  // Distortion increases as the mouse approaches.
  let target = map(mouseDistance, 0, 180, 1, 0, true);

  // Smoothly transition between states.
  distortion = lerp(distortion, target, 0.06);

  // Start with the original image every frame.
  img.loadPixels();

  // Process a small number of pixels.
  for (let i = 0; i < originalPixels.length; i += 4) {

    let pixelNumber = i / 4;
    let x = pixelNumber % img.width;
    let y = floor(pixelNumber / img.width);

    // Create a shifting, fragmented effect.
    let shift = floor(
      sin(y * 0.15 + frameCount * 0.04)
      * distortion * 30
    );

    let sourceX = constrain(x + shift, 0, img.width - 1);
    let sourceIndex = (sourceX + y * img.width) * 4;

    // RGB color separation.
    img.pixels[i] = lerp(
      originalPixels[i],
      originalPixels[sourceIndex],
      distortion
    );

    img.pixels[i + 1] = lerp(
      originalPixels[i + 1],
      originalPixels[sourceIndex + 1] * 0.7,
      distortion
    );

    img.pixels[i + 2] = lerp(
      originalPixels[i + 2],
      min(255, originalPixels[sourceIndex + 2] * 1.4),
      distortion
    );

    img.pixels[i + 3] = 255;
  }

  img.updatePixels();

  image(img, photoX, photoY, displayW, displayH);
}
