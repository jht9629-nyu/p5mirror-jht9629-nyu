// https://editor.p5js.org/jht9629-nyu/sketches/HwOYN9f6G
// 2026-wk09 Homework wangshu v1
// modifed for muliple hands
// https://editor.p5js.org/Wangshu11/sketches/ax661e-Lz
let video;
let handPose;
let hands = [];
let pixelView;
let areaSize = 120;
let smallSize = 4;

function setup() {
  createCanvas(640, 480);
  pixelDensity(1);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  pixelView = createGraphics(20, 20);
  startHandPose();
}

async function startHandPose() {
  handPose = await ml5.handPose();

  handPose.detectStart(video, function(results) {
    hands = results;
  });
}

function draw() {
  
  image(video, 0, 0, 640, 480);

  for (let hand of hands) {
  // if (hands.length > 0) {
    let handX = hand.index_finger_tip.x;
    let handY = hand.index_finger_tip.y;

    // 算出手周围区域的左上角
    let areaX = handX - areaSize / 2;
    let areaY = handY - areaSize / 2;

    pixelView.clear();
    pixelView.image(
      video,
      -areaX * smallSize / areaSize,
      -areaY * smallSize / areaSize,
      640 * smallSize / areaSize,
      480 * smallSize / areaSize
    );

    image(pixelView, areaX, areaY, areaSize, areaSize);
  }
}