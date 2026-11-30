// https://editor.p5js.org/jerryz20040818jj/sketches/PXMxtHaAs
// Jerry //
let video;
let handPose;
let hands = [];
let stars = [];
let timer = 0;
let timerMax = 1;

function setup() {
  createCanvas(640, 480);
  textAlign(CENTER, CENTER);
  textSize(28);

  video = createCapture(VIDEO, { flipped: true }, function () {
    // function handPose part done by Chatgpt
    handPose = ml5.handPose({ maxHands: 10, flipped: true }, function () {
      handPose.detectStart(video, gotHands);
    });
  });

  video.size(640, 480);
  video.hide();
}

function gotHands(results) {
  hands = results;
}

function draw() {
  background(0);
  image(video, 0, 0, width, height);

  if (hands.length == 0) {
    stars = [];
    timer = 0;
    return;
  }

  // 8 is for the keypoint of the index finger
  for (let hand of hands) {
    let fingerPoint = hand.keypoints[8];
    let finger = { x: width - fingerPoint.x, y: fingerPoint.y }; // Modified by Chatgpt

    // green spot on the index finger
    fill(0, 255, 0);
    noStroke();
    circle(finger.x, finger.y, 10);

    // draw an emoji on the fingertip very 4 frame
    if (timer == 0) {
      stars.push({ x: finger.x, y: finger.y });
    }
    timer = (timer + 1) % timerMax;

    for (let i = stars.length - 1; i >= 0; i--) {
      text("✨", stars[i].x, stars[i].y);
      stars[i].y -= 3;
      // Remove stars
      if (stars[i].y < -30) {
        stars.splice(i, 1);
      }
    }
  }
}
