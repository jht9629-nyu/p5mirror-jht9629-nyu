
// https://claude.ai/chat/71d4cd96-9e34-4d98-a3a7-a4da779b8b1a
// p5.AudioIn fails in latest p5js libs

let mic, amp, fft;

function setup() {
  createCanvas(400, 200);
  mic = new p5.AudioIn();
  mic.disconnect();          // stop feedback to the speakers

  amp = new p5.Amplitude();
  amp.setInput(mic);         // replaces mic.getLevel()

  fft = new p5.FFT(256);
  fft.setInput(mic);         // or mic.connect(fft)
}

function mousePressed() {
  mic.start();               // must be from a user gesture
}

function draw() {
  background(220);
  if (!mic.started) { text('click to start mic', 20, 20); return; }

  let level = amp.getLevel();                  // 0–1
  circle(width / 2, height / 2, 20 + level * 400);

  let spectrum = fft.analyze();                // 0–1 values
  for (let i = 0; i < spectrum.length; i++) {
    let x = map(i, 0, spectrum.length, 0, width);
    line(x, height, x, height - spectrum[i] * height);
  }
}