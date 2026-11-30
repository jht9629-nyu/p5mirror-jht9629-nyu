// https://editor.p5js.org/jht9629-nyu/sketches/GW7kv8MfO
// 2026-wk07-Wangshu-galaxy
// https://editor.p5js.org/Wangshu11/sketches/u_naq13B9
// Midterm project - Wangshu
let galaxy;

let sun = null;
let moon = null;

async function setup() {
  createCanvas(800, 450);

  galaxy = await loadImage('assets/galaxy.png');

  textAlign(CENTER, CENTER);
}

function draw() {
  background(0);

  // 绘制星系背景
  if (galaxy) {
    image(galaxy, 0, 0, width, height);
  }

  // 绘制太阳
  if (sun !== null) {
    drawEmoji(sun, '🌞', 60);
  }

  // 绘制月亮
  if (moon !== null) {
    drawEmoji(moon, '🌙', 55);
  }
}

// 添加或删除太阳、月亮
function keyPressed() {
  // Q 键控制太阳
  if (key === 'q' || key === 'Q') {
    if (sun === null) {
      sun = createCelestialBody();
    } else {
      sun = null;
    }
  }

  // A 键控制月亮
  if (key === 'a' || key === 'A') {
    if (moon === null) {
      moon = createCelestialBody();
    } else {
      moon = null;
    }
  }
}

// 创建天体
function createCelestialBody() {
  return {
    x: random(60, width - 60),
    y: random(60, height - 60),
    startY: 0,
    size: 0,
    phase: random(TWO_PI)
  };
}

// 绘制漂浮的 emoji
function drawEmoji(body, emoji, targetSize) {
  // 记录初始高度
  if (body.startY === 0) {
    body.startY = body.y;
  }

  // 缓慢上下漂浮
  let floatY = sin(frameCount * 0.025 + body.phase) * 12;

  // 逐渐放大，产生出现动画
  body.size = min(body.size + 2, targetSize);

  push();

  translate(body.x, body.startY + floatY);

  textSize(body.size);
  text(emoji, 0, 0);

  pop();
}