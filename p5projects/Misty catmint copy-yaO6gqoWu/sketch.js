let video,
  model1,
  hands = [],
  frame,
  paint;
const cell = 12,
  brush = 42;

async function setup() {
  createCanvas(640, 480);
  pixelDensity(1);

  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();

  frame = createGraphics(width, height);
  paint = createGraphics(width, height);
  frame.pixelDensity(1);
  paint.pixelDensity(1);

  model1 = await ml5.handPose();
  // model1.detectStart(video, results => hands = results);
  model1.detectStart(video, detectResult);
}

function detectResult(results) {
  hands = results;
}

function draw() {
  frame.image(video, 0, 0, width, height);
  frame.loadPixels();
  image(video, 0, 0, width, height);

  if (hands.length) {
    const tip = hands[0].index_finger_tip;

    for (let y = tip.y - brush; y < tip.y + brush; y += cell) {
      for (let x = tip.x - brush; x < tip.x + brush; x += cell) {
        if (dist(x, y, tip.x, tip.y) < brush) {
          const i = (floor(x) + floor(y) * width) * 4;
          paint.noStroke();
          paint.fill(frame.pixels[i], frame.pixels[i + 1], frame.pixels[i + 2]);
          paint.rect(x, y, cell, cell);
        }
      }
    }
  }

  image(paint, 0, 0);
  fill(255);
  noStroke();
  text("Move your finger · Press C to clear", 12, 24);
}

function keyPressed() {
  if (key === "c" || key === "C") paint.clear();
}
