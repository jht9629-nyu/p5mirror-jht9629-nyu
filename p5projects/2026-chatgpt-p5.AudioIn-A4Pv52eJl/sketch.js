
// fails - checking issues
// https://github.com/processing/p5.js/issues
// https://github.com/processing/p5.sound.js/issues

let mic;

function setup() {
  createCanvas(500, 300);

  console.log("p5 version:", p5.VERSION);
  console.log("AudioIn:", typeof p5.AudioIn);
  console.log("Audio context:", getAudioContext().state);

  mic = new p5.AudioIn();

  console.log("Microphone object:", mic);

  let button = createButton("Start Mic");
  // button.mousePressed(() => {
  //   userStartAudio();

  //   console.log("Starting microphone...");

  //   mic.start(
  //     () => console.log("MIC STARTED"),
  //     (err) => console.error("MIC ERROR:", err)
  //   );
  // });
  button.mousePressed(async () => {
    await userStartAudio();
    console.log("Before start:", {
      started: mic.started,
      enabled: mic.enabled,
    });
    mic.start(
      () => {
        console.log("SUCCESS CALLBACK FIRED");
      },
      (err) => {
        console.error("ERROR CALLBACK FIRED:", err);
      }
    );
    // Check state after a short delay
    setTimeout(() => {
      console.log("After start:", {
        started: mic.started,
        enabled: mic.enabled,
        stream: mic.stream,
      });
    }, 2000);
  });
}

function draw() {
  background(30);
  fill(255);

  if (mic && mic.enabled) {
    text("Level: " + mic.getLevel().toFixed(4), 20, 100);
  } else {
    text("Microphone not started", 20, 100);
  }
}
