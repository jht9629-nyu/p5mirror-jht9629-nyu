// https://editor.p5js.org/jht9629-nyu/sketches/3BDz2k6eK
// https://p5js.org/reference/p5.sound/p5.AudioIn/
// ref example fails
// try chat

let mic, delay, sfilter;

function setup() {
  let cnv = createCanvas(100, 100);
  cnv.mousePressed(startMic);
  background(220);
  
  mic = new p5.AudioIn();
  delay = new p5.Delay(0.74, 0.1);
  sfilter = new p5.Biquad(600, "bandpass");
  
  mic.disconnect();
  mic.connect(delay);
  delay.disconnect();
  delay.connect(sfilter);
  
  textAlign(CENTER);
  textWrap(WORD);
  textSize(10);
  text('click to open mic, watch out for feedback', 0, 20, 100);
  describe('a sketch that accesses the user\'s microphone and connects it to a delay line.')
}

function startMic() {
  mic.start();
}

function draw() {
  d = map(mouseX, 0, width, 0.0, 0.5);
  delay.delayTime(d);
}