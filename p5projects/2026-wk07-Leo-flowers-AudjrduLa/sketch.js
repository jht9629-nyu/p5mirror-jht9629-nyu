// https://editor.p5js.org/jht9629-nyu/sketches/AudjrduLa
// 2026-wk07-Leo-flowers
// https://editor.p5js.org/yw9954/sketches/OekJ8eg6F
// Succinct rover - Leo
// TRY: fix distance warning
// TRY: located code to draw followers
// TRY: breakout butterfly to own sketch

let flowers = [], drops = [], ripples = [];
let events = [], butterflies = [], pollen = [];
let reserved = [];

const COLORS = [
  '#FF65B8', '#FF91D0', '#FFFFFF', '#FFE537',
  '#279BFF', '#AA82FF', '#FFB0E5', '#70D5FF',
  '#FF856B', '#C5A1FF'
];

const BCOLORS = [
  '#FFB2DC', '#80D8FF', '#FFE77A',
  '#C5A1FF', '#FFAC83', '#FFFFFF'
];

const P = 5;
const GAP = 85;
const MAX_B = 6;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noSmooth();
}

function draw() {
  background(0);
  noStroke();

  // Rain events
  for (let i = events.length - 1; i >= 0; i--) {
    let e = events[i];
    e.t++;

    if (e.t % 12 === 1 && e.n < e.total) {
      let grow = e.grow.includes(e.n);
      e.n++;

      let pos = grow ? findSpot() : {
        x: random(width * 0.08, width * 0.92),
        y: random(height * 0.85, height * 0.97)
      };

      drops.push(new Drop(pos.x, pos.y, grow));
    }

    if (e.n >= e.total) events.splice(i, 1);
  }

  // Raindrops
  for (let i = drops.length - 1; i >= 0; i--) {
    let d = drops[i];
    d.y = min(d.y + d.speed, d.target);

    noStroke();
    fill('#8DCBFF');
    rect(d.x, d.y - d.len, 3, d.len);
    rect(d.x - 1, d.y, 5, 6);

    if (d.y >= d.target) {
      ripples.push({
        x: d.x, y: d.target,
        r: 3, a: 220
      });

      if (d.grow) {
        flowers.push(new Flower(d.x, d.target));
      }

      drops.splice(i, 1);
    }
  }

  // Ripples
  for (let i = ripples.length - 1; i >= 0; i--) {
    let r = ripples[i];
    r.r += 2.5;
    r.a -= 5;

    noFill();
    stroke(135, 195, 255, max(0, r.a));
    strokeWeight(2);
    ellipse(r.x, r.y, r.r * 2, r.r * 0.55);

    if (r.a <= 0) ripples.splice(i, 1);
  }

  // Flowers
  for (let f of flowers) {
    f.update();
    f.show();
  }

  // Butterfly population
  let desired = min(MAX_B, floor(flowers.length / 3));

  if (butterflies.length < desired && frameCount % 90 === 0) {
    butterflies.push(new Butterfly());
  }

  // Butterflies
  for (let b of butterflies) {
    b.update();
    b.show();
  }

  // Pollen
  for (let i = pollen.length - 1; i >= 0; i--) {
    let q = pollen[i];
    q.x += q.vx;
    q.y += q.vy;
    q.life -= 4;

    noStroke();
    fill(255, 226, 108, max(0, q.life));
    rect(q.x, q.y, q.size, q.size);

    if (q.life <= 0) pollen.splice(i, 1);
  }
}

// -------------------------------------
// MOUSE
// -------------------------------------

function mousePressed() {
  let total = floor(random(4, 6));
  let count = floor(random(2, 4));
  let grow = [];

  while (grow.length < count) {
    let n = floor(random(total));
    if (!grow.includes(n)) grow.push(n);
  }

  events.push({ total, grow, n: 0, t: 0 });
}

// -------------------------------------
// FLOWER SPACING
// -------------------------------------

function findSpot() {
  let best = null;
  let bestScore = -1;

  for (let i = 0; i < 100; i++) {
    let pos = {
      x: random(width * 0.08, width * 0.92),
      y: random(height * 0.85, height * 0.97)
    };

    let nearest = Infinity;

    for (let q of reserved) {
      if (!q) continue;

      let dx = pos.x - q.x;
      let dy = (pos.y - q.y) * 0.35;
      let distance = sqrt(dx * dx + dy * dy);

      nearest = min(nearest, distance);
    }

    if (nearest >= GAP) {
      reserved.push(pos);
      return pos;
    }

    if (nearest > bestScore) {
      bestScore = nearest;
      best = pos;
    }
  }

  if (!best) {
    best = {
      x: random(width * 0.08, width * 0.92),
      y: random(height * 0.85, height * 0.97)
    };
  }

  reserved.push(best);
  return best;
}

// -------------------------------------
// PIXEL HELPERS
// -------------------------------------

function block(x, y, p, c) {
  noStroke();
  fill(c);
  rect(floor(x) * p, floor(y) * p, p, p);
}

function oval(cx, cy, rx, ry, p, c) {
  for (let x = -ceil(rx); x <= ceil(rx); x++) {
    for (let y = -ceil(ry); y <= ceil(ry); y++) {
      if (x * x / (rx * rx) + y * y / (ry * ry) <= 1) {
        block(cx + x, cy + y, p, c);
      }
    }
  }
}

// -------------------------------------
// DROP
// -------------------------------------

class Drop {
  constructor(x, target, grow) {
    this.x = x;
    this.y = random(-220, -30);
    this.target = target;
    this.grow = grow;
    this.speed = random(8, 12);
    this.len = random(17, 29);
  }
}

// -------------------------------------
// FLOWER
// -------------------------------------

class Flower {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.h = random(
      height * 0.18,
      max(height * 0.2, min(height * 0.48, y - 40))
    );

    this.p = random([4, 5, 6]);
    this.r = floor(random(5, 8));
    this.c = random(COLORS);
    this.center = this.c === '#FFE537'
      ? '#8D542B' : '#FFE56A';

    this.type = floor(random(4));
    this.g = 0;
    this.b = 0;
    this.delay = 18;

    this.phase = random(TWO_PI);
    this.phase2 = random(TWO_PI);
    this.sway = random(12, 28);
    this.speed = random(0.009, 0.018);
  }

  wind(t) {
    return (
      sin(this.phase) + 0.15 * sin(this.phase2)
    ) * this.sway * sin(t * HALF_PI);
  }

  head() {
    return {
      x: this.x + this.wind(1),
      y: this.y - this.h * this.g
    };
  }

  update() {
    if (this.delay > 0) {
      this.delay--;
      return;
    }

    this.g = min(1, this.g + 0.012);

    if (this.g > 0.8) {
      this.b = min(1, this.b + 0.025);
    }

    this.phase += this.speed;
    this.phase2 += this.speed * 0.55;
  }

  show() {
    if (this.delay > 0) return;

    push();
    translate(this.x, this.y);

    let h = this.h * this.g;
    let n = floor(h / P);

    noStroke();
    fill('#39B96B');

    for (let i = 0; i <= n; i++) {
      let t = i / max(1, n);
      let x = round(this.wind(t) / P) * P;
      rect(x, -i * P, P, P);
    }

    // Leaves
    for (let [t, dir] of [
      [0.28, -1], [0.52, 1], [0.72, -1]
    ]) {
      if (this.g <= t + 0.08) continue;

      push();
      translate(this.wind(t), -this.h * t);

      fill('#238C50');
      rect(dir * P, -P, P * 2, P);
      rect(dir * P * 2, -P * 2, P * 2, P);

      fill('#62D987');
      rect(dir * P * 2, -P * 3, P * 2, P);
      rect(dir * P * 3, -P * 2, P, P);
      pop();
    }

    // Flower head
    if (this.b > 0) {
      push();
      translate(this.wind(1), -h);
      rotate(sin(this.phase) * 0.12);
      scale(this.b);
      this.drawHead();
      pop();
    }

    pop();
  }

  drawHead() {
    let p = this.p;
    let r = this.r;

    if (this.type <= 2) {
      let count = [5, 6, 8][this.type];

      for (let i = 0; i < count; i++) {
        let a = TWO_PI * i / count - HALF_PI;
        let d = r * (this.type === 2 ? 0.75 : 0.6);

        oval(
          round(cos(a) * d),
          round(sin(a) * d),
          this.type === 2 ? 1.7 : 2.5,
          this.type === 2 ? 2.6 : 2.5,
          p,
          this.c
        );
      }

      let centerR = this.type === 2 ? 2.5 : 2;
      oval(0, 0, centerR, centerR, p, this.center);
      block(0, 0, p, '#76502B');

    } else {
      // Tulip
      for (let y = -r; y <= 2; y++) {
        let spread = floor(map(y, -r, 2, r * 0.65, r));

        for (let x = -spread; x <= spread; x++) {
          block(x, y, p, this.c);
        }
      }

      for (let x of [-r + 1, 0, r - 1]) {
        block(x, -r - 1, p, this.c);
      }

      block(-2, -2, p, '#FFFFFF');
    }
  }
}

// -------------------------------------
// BUTTERFLY
// -------------------------------------

class Butterfly {
  constructor() {
    this.x = random(width);
    this.y = random(height * 0.2, height * 0.7);

    this.vx = random([-1, 1]) * random(0.6, 1.2);
    this.vy = random(-0.5, 0.5);

    this.c = random(BCOLORS);
    this.p = random([3, 4]);

    this.phase = random(TWO_PI);
    this.flap = random(0.18, 0.3);
    this.wander = random(TWO_PI);

    this.target = null;
    this.rest = 0;
    this.timer = floor(random(60, 180));
  }

  update() {
    this.phase += this.flap;
    this.wander += 0.018;

    // Rest on a flower
    if (this.rest > 0 && this.target) {
      let h = this.target.head();

      this.x = lerp(this.x, h.x, 0.18);
      this.y = lerp(this.y, h.y - 8, 0.18);
      this.rest--;

      if (frameCount % 12 === 0) {
        pollen.push({
          x: this.x + random(-8, 8),
          y: this.y + random(-8, 8),
          vx: random(-0.5, 0.5),
          vy: random(-1.2, -0.3),
          life: 255,
          size: random([2, 3, 4])
        });
      }

      if (this.rest <= 0) {
        this.target = null;
        this.timer = floor(random(80, 180));
        this.vy = -1.2;
      }
      return;
    }

    // Choose a flower
    this.timer--;

    if (this.timer <= 0) {
      let available = flowers.filter(f => f.b > 0.95);

      this.target =
        available.length > 0 && random() < 0.7
          ? random(available)
          : null;

      this.timer = floor(random(100, 220));
    }

    let ax = sin(this.wander) * 0.025;
    let ay = cos(this.wander * 0.8) * 0.025;

    if (this.target) {
      let h = this.target.head();
      let dx = h.x - this.x;
      let dy = h.y - 8 - this.y;
      let d = max(1, sqrt(dx * dx + dy * dy));

      ax += dx / d * 0.055;
      ay += dy / d * 0.055;

      if (d < 13) {
        this.rest = floor(random(45, 100));
        this.vx = 0;
        this.vy = 0;
      }
    }

    // Avoid mouse
    let dx = this.x - mouseX;
    let dy = this.y - mouseY;
    let d = max(1, sqrt(dx * dx + dy * dy));

    if (d < 65 && !mouseIsPressed) {
      ax += dx / d * 0.2;
      ay += dy / d * 0.2;
      this.target = null;
      this.rest = 0;
    }

    this.vx = constrain(this.vx + ax, -1.7, 1.7);
    this.vy = constrain(this.vy + ay, -1.4, 1.4);

    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 20) this.vx = abs(this.vx);
    if (this.x > width - 20) this.vx = -abs(this.vx);
    if (this.y < 30) this.vy = abs(this.vy);
    if (this.y > height * 0.85) this.vy = -abs(this.vy);
  }

  show() {
    push();
    translate(this.x, this.y);

    let p = this.p;
    let w = max(1, round(2 + abs(sin(this.phase)) * 2));

    noStroke();
    fill(this.c);

    for (let s of [-1, 1]) {
      // Upper wings
      for (let x = 1; x <= w; x++) {
        for (let y = -3; y <= -1; y++) {
          if (x + abs(y + 1) <= w + 2) {
            rect(s * x * p, y * p, p, p);
          }
        }
      }

      // Lower wings
      for (let x = 1; x <= max(1, w - 1); x++) {
        for (let y = 0; y <= 2; y++) {
          if (x + y <= w + 1) {
            rect(s * x * p, y * p, p, p);
          }
        }
      }
    }

    fill(255, 255, 255, 150);
    rect(-w * p, -2 * p, p, p);
    rect(w * p, -2 * p, p, p);

    // Body
    fill('#272033');
    rect(-p / 2, -2 * p, p, 5 * p);

    // Antennae
    fill('#D9D1E8');
    rect(-p, -3 * p, p, p);
    rect(p, -3 * p, p, p);

    pop();
  }
}

// -------------------------------------
// CONTROLS
// -------------------------------------

function keyPressed() {
  if (key === 'c' || key === 'C') {
    flowers = [];
    drops = [];
    ripples = [];
    events = [];
    butterflies = [];
    pollen = [];
    reserved = [];
  }

  if (key === 's' || key === 'S') {
    saveCanvas('PixelButterflyGarden', 'png');
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
