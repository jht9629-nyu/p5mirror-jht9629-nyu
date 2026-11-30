// https://editor.p5js.org/jht9629-nyu/sketches/6EhejgNA5
// BodyPose - More Parts v1
// draw_skeleton

let video;
let bodyPose;
let connections;
let poses = [];

function preload() {
  // Initialize MoveNet model with flipped video input
  bodyPose = ml5.bodyPose("MoveNet", { flipped: true });
}

function mousePressed() {
  // Log detected pose data to the console when the mouse is pressed
  console.log(poses);
}

function gotPoses(results) {
  // Store detected poses in the global array
  poses = results;
}

function setup() {
  // Create canvas for displaying video feed
  createCanvas(640, 480);

  // Capture live video with flipped orientation
  video = createCapture(VIDEO, { flipped: true });
  // video.hide();
  console.log('video width', video.width, video.height);
  // video is temp size 300 150
  
  // Start detecting poses from the video feed
  bodyPose.detectStart(video, gotPoses);

  // Retrieve the skeleton structure used by the model
  connections = bodyPose.getSkeleton();
}

function draw() {
  // Display the live video feed
  image(video, 0, 0);

  draw_skeleton()
}

function draw_ear_sholder() {
  // Ensure at least one pose is detected before proceeding
  if (poses.length > 0) {
    let pose = poses[0];

    // Draw a circle at the detected nose position
    fill(236, 1, 90);
    noStroke();
    circle(pose.nose.x, pose.nose.y, 48);

    // Draw circles at the detected ear positions
    fill(45, 197, 244);
    circle(pose.left_ear.x, pose.left_ear.y, 16);
    circle(pose.right_ear.x, pose.right_ear.y, 16);

    // Draw circles at the detected shoulder positions
    fill(146, 83, 161);
    circle(pose.right_shoulder.x, pose.right_shoulder.y, 64);
    circle(pose.left_shoulder.x, pose.left_shoulder.y, 64);
  }
}

// https://editor.p5js.org/codingtrain/sketches/WQrffEIsJ
// getSkeleton
function draw_skeleton() {
  // Ensure at least one pose is detected before proceeding
  if (poses.length > 0) {
    let pose = poses[0];
    // Loop through the skeleton connections and draw lines
    for (let i = 0; i < connections.length; i++) {
      let connection = connections[i];
      let a = connection[0];
      let b = connection[1];
      let keyPointA = pose.keypoints[a];
      let keyPointB = pose.keypoints[b];
      let confA = keyPointA.confidence;
      let confB = keyPointB.confidence;
      // Only draw lines if both keypoints have sufficient confidence
      if (confA > 0.1 && confB > 0.1) {
        stroke(255, 0, 255);
        strokeWeight(8);
        line(keyPointA.x, keyPointA.y, keyPointB.x, keyPointB.y);
      }
    }
    // Loop through all keypoints and draw circles
    for (let i = 0; i < pose.keypoints.length; i++) {
      let keypoint = pose.keypoints[i];
      fill(255);
      noStroke();
      // Only draw keypoints with sufficient confidence
      if (keypoint.confidence > 0.1) {
        circle(keypoint.x, keypoint.y, 8);
      }
    }
  }
}
// https://editor.p5js.org/codingtrain/sketches/uPd6s2iVO
// ml5.js Real-Time Body Pose Detection with Keypoints
// BodyPose - More Parts
// https://thecodingtrain.com/tracks/ml5js-beginners-guide/ml5/7-bodypose/pose-detection
