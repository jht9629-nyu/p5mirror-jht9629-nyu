// https://editor.p5js.org/jht9629-nyu/sketches/A4Pv52eJl
// 2026-chatgpt-p5.AudioIn
// fails - check p5 repo issues
// https://github.com/processing/p5.sound.js/issues
// -- no p5.AudioIn issues

// https://chatgpt.com/c/6b03aa33-965c-83e8-b5a6-2dd66cf21543
// p5js using latest libraries fail to access mic using p5.AudioIn

let mic;
let micStarted = false;
let micError = "";

function setup() {
  createCanvas(500, 300);

  mic = new p5.AudioIn();

  // Explicit user interaction required
  let button = createButton("Start Microphone");
  button.position(20, 20);
  button.mousePressed(startMic);
}

function startMic() {
  userStartAudio();

  mic.start(
    () => {
      micStarted = true;
      console.log("Microphone started");
      console.log("Audio context:", getAudioContext().state);
    },
    (err) => {
      micError = err.message || String(err);
      console.error("Microphone error:", err);
    }
  );
}

function draw() {
  background(30);

  fill(255);
  textSize(16);

  if (micStarted) {
    let level = mic.getLevel();

    text("Microphone active", 20, 100);
    text("Level: " + level.toFixed(4), 20, 130);

    circle(width / 2, 220, level * 1000);
  } else {
    text(micError || "Click Start Microphone", 20, 100);
  }
}

