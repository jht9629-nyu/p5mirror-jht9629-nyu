// https://editor.p5js.org/jht9629-nyu/sketches/ep6jUPv5h
//ICM-Midterm-Jerome
//https://editor.p5js.org/yh6371/sketches/cl9-Q8POR

/*
Playboard

This sketch is a small "paintboard" in p5.js. Users place moving or static marks
(dots/shapes) by clicking the drawing board or by "stamping" along a drag path
in Paint mode. A sidebar hosts all UI controls, so the drawing area never overlaps
with buttons/sliders.

Key ideas:
- Arrays of objects (`dots` storing `Dot` instances)
- A simple class (`Dot`) with `update()` & `display()`
- On-board interaction modes: Add / Erase / Paint / Wind
- UI-only controls (no keyboard shortcuts)
- Board/Sidebar layout helpers (`computeLayout`, `positionUI`, `drawBoardFrame`)
*/

// ---------- Board layout + UI sidebar ----------
const SIDEBAR_W = 280; // fixed width reserved for the right UI area
const MARGIN = 16; // outer margin around board/sidebar
let board = { x: 0, y: 0, w: 0, h: 0 }; // drawing region rect (computed on setup/resize)

// --------------------------------
let dots = [];
let tool = "add"; // "add" | "erase" | "paint" | "wind"
let shapeType = "circle"; // "circle" | "square" | "triangle"

let sizeNow = 32; // Brush size (px)
let hueBase = 210; // Base hue (HSB)

// Paint tool parameters
let spacing = sizeNow * 0.5; // Distance between stamps (px) during painting
let jitter = 0; // Radial randomness (px) applied to each stamp
let paintActive = false; // True while mouse is down in Paint mode
let paintLastX = 0,
  paintLastY = 0; // Last processed point along the paint stroke
let paintRemainder = 0; // Unused distance carried across drag segments

// ---------- UI container (DOM) ----------
let ui = {
  panel: null, // Sidebar panel
  groups: {}, // Grouped buttons
  labels: {}, // Live text labels
  sliders: {}, // Sliders for size/spacing/jitter
};

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  textFont("monospace");

  computeLayout(); // Compute board rectangle given window + sidebar width
  buildUI(); // Create UI elements inside the panel
  positionUI(); // Place the panel inside the right sidebar
}

function draw() {
  background(0, 0, 8); // Page backdrop
  drawBoardFrame();
  //render all dots
  for (const d of dots) {
    d.update();
    d.display();
  }

  updateUILabels(); // Keep UI labels in sync
}

// ---------- Class ----------
/*Dot, a single mark with simple motion.
- Has position (x,y), size s, hue h, shape, opacity a, and rotation rot.
- update(): integrates velocity with drag and bounces within the board.
- display(): draws the current shape.
 */
class Dot {
  constructor(x, y, s, h, shape, opts = {}) {
    this.x = x;
    this.y = y;
    this.s = s;
    this.h = h + random(-10, 10); // Small hue jitter for variety
    this.shape = shape;
    this.a = 95;
    this.rot = random(TWO_PI); // Random rotation for non-circles

    // Motion
    this.drag = 0.995; // Air resistance
    this.bounce = 0.88; // Energy retained on edge bounce

    if (opts.staticStamp) {
      this.vx = 0;
      this.vy = 0;
    } else {
      const dir = p5.Vector.random2D().mult(random(0.4, 1.2));
      this.vx = dir.x;
      this.vy = dir.y;
    }
  }

  // Physics step: integrate, apply drag, and bounce inside the BOARD
  update() {
    this.x += this.vx;
    this.y += this.vy;

    this.vx *= this.drag;
    this.vy *= this.drag;

    // Clamp/bounce to the board rectangle
    const r = this.s * 0.5;
    const left = board.x + r;
    const right = board.x + board.w - r;
    const top = board.y + r;
    const bottom = board.y + board.h - r;

    if (this.x < left || this.x > right) {
      this.x = constrain(this.x, left, right);
      this.vx *= -this.bounce;
    }
    if (this.y < top || this.y > bottom) {
      this.y = constrain(this.y, top, bottom);
      this.vy *= -this.bounce;
    }
  }

  // Draw the current shape at (x,y), using rotation for square/triangle
  display() {
    noStroke();
    fill(this.h, 70, 95, this.a);
    const s = this.s;

    if (this.shape === "circle") {
      circle(this.x, this.y, s);
    } else if (this.shape === "square") {
      push();
      translate(this.x, this.y);
      rotate(this.rot);
      rectMode(CENTER);
      rect(0, 0, s, s, s * 0.1);
      pop();
    } else if (this.shape === "triangle") {
      // Upright-ish equilateral triangle, then rotated
      push();
      translate(this.x, this.y);
      rotate(this.rot);
      const h = s * 0.577; // approx. inradius height
      triangle(-s / 2, h, s / 2, h, 0, -s / 1.15);
      pop();
    }
  }

  // Currently unused, but handy if you add dot selection in the future
  contains(mx, my) {
    return dist(mx, my, this.x, this.y) <= this.s * 0.5;
  }

  //Apply an impulse
  applyForce(fx, fy) {
    this.vx += fx;
    this.vy += fy;
  }
}

// ---------- Interaction ----------
function mousePressed() {
  // Only interact if the click is inside the board rectangle
  if (!isInBoard(mouseX, mouseY)) return;

  if (tool === "add") {
    addDot(mouseX, mouseY);
  } else if (tool === "erase") {
    eraseRadius(mouseX, mouseY, sizeNow * 0.6);
  } else if (tool === "paint") {
    // Start a new paint stroke: immediate stamp at press point
    stampAt(mouseX, mouseY);
    paintLastX = mouseX;
    paintLastY = mouseY;
    paintRemainder = 0;
    paintActive = true;
  }
}

function mouseDragged() {
  // Ignore drags outside the board
  if (!isInBoard(mouseX, mouseY)) return;

  if (tool === "wind") {
    // Push nearby dots along the mouse delta, with distance falloff
    const dx = mouseX - pmouseX;
    const dy = mouseY - pmouseY;
    const windScale = 0.06,
      radius = 120;
    for (const d of dots) {
      const dd = dist(mouseX, mouseY, d.x, d.y);
      if (dd < radius) {
        const falloff = (radius - dd) / radius;
        d.applyForce(dx * windScale * falloff, dy * windScale * falloff);
      }
    }
  } else if (tool === "erase") {
    eraseRadius(mouseX, mouseY, sizeNow * 0.6);
  } else if (tool === "paint" && paintActive) {
    paintDragStep(); // ← extracted for clarity
  }
}

function mouseReleased() {
  if (tool === "paint") paintActive = false;
}

function paintDragStep() {
  const dx = mouseX - paintLastX;
  const dy = mouseY - paintLastY;
  const segLen = Math.hypot(dx, dy);
  if (segLen <= 0) return;

  const ux = dx / segLen,
    uy = dy / segLen; // unit direction
  let distAvail = paintRemainder + segLen; // carry-over + this frame's segment
  let offset = spacing - paintRemainder; // distance to the next stamp from last point

  while (distAvail >= spacing) {
    const sx = paintLastX + ux * offset;
    const sy = paintLastY + uy * offset;
    if (isInBoard(sx, sy)) stampAt(sx, sy); // guard for jitter/edge cases
    distAvail -= spacing;
    offset += spacing;
  }
  paintRemainder = distAvail;
  paintLastX = mouseX;
  paintLastY = mouseY;
}

// ---------- Scene helpers ----------
function addDot(x, y, opts = {}) {
  dots.push(new Dot(x, y, sizeNow, hueBase, shapeType, opts));
}

//Place a static stamp with optional radial jitter
function stampAt(x, y) {
  const ang = random(TWO_PI);
  const jr = jitter > 0 ? random(-jitter, jitter) : 0;
  const sx = x + cos(ang) * jr;
  const sy = y + sin(ang) * jr;
  if (isInBoard(sx, sy)) addDot(sx, sy, { staticStamp: true });
}

// Hard eraser: remove any dot whose center falls within radius r of (x,y)
// (squared distance check avoids sqrt)
function eraseRadius(x, y, r) {
  const rr = r * r;
  dots = dots.filter((d) => {
    const dx = x - d.x,
      dy = y - d.y;
    return dx * dx + dy * dy > rr;
  });
}

// ---------- UI setters ----------
function setTool(t) {
  tool = t;
  refreshActiveStates();
}
function setShape(s) {
  shapeType = s;
  refreshActiveStates();
}

function setSize(v) {
  sizeNow = constrain(v, 6, 160);
  updateUILabels();
}
function setSpacing(v) {
  spacing = constrain(v, 2, 200);
  updateUILabels();
}
function setJitter(v) {
  jitter = constrain(v, 0, 50);
  updateUILabels();
}

function resetSpacing() {
  spacing = max(2, sizeNow * 0.5);
  syncSlidersFromState();
  updateUILabels();
}

function randomizePalette() {
  hueBase = floor(random(0, 360));
}
function undoOne() {
  if (dots.length > 0) dots.pop();
}
function clearAll() {
  dots = [];
}

// ---------- UI construction ----------
function buildUI() {
  // Panel container (position handled in positionUI)
  ui.panel = createDiv();
  ui.panel.style("background", "rgba(255,255,255,0.9)");
  ui.panel.style("padding", "10px");
  ui.panel.style("border-radius", "10px");
  ui.panel.style("font-family", "monospace");
  ui.panel.style("box-shadow", "0 4px 20px rgba(0,0,0,0.15)");
  ui.panel.style("user-select", "none");

  const title = createDiv("Controls");
  title.parent(ui.panel);
  title.style("font-weight", "bold");
  title.style("margin-bottom", "6px");

  // Small builders
  const makeGroup = (label) => {
    const g = createDiv();
    g.parent(ui.panel);
    g.style("margin-bottom", "8px");
    const cap = createSpan(label + ": ");
    cap.parent(g);
    cap.style("margin-right", "6px");
    return g;
  };
  const makeBtn = (parent, txt, handler) => {
    const b = createButton(txt);
    b.parent(parent);
    b.mousePressed(handler);
    b.style("margin", "2px");
    b.style("padding", "4px 8px");
    b.style("border", "1px solid #333");
    b.style("border-radius", "6px");
    b.style("background", "#fff");
    b.style("cursor", "pointer");
    b.style("font-size", "12px");
    return b;
  };
  const makeLabel = (parent, key) => {
    const sp = createSpan("");
    sp.parent(parent);
    sp.style("margin-left", "8px");
    sp.style("color", "#111");
    sp.style("font-size", "12px");
    ui.labels[key] = sp;
    return sp;
  };
  const makeSlider = (parent, min, max, val, step, oninput) => {
    const s = createSlider(min, max, val, step);
    s.parent(parent);
    s.style("width", "160px");
    s.input(() => oninput(Number(s.value())));
    return s;
  };

  // Tools
  const gTools = makeGroup("Tool");
  ui.groups.tools = {
    add: makeBtn(gTools, "Add", () => setTool("add")),
    erase: makeBtn(gTools, "Erase", () => setTool("erase")),
    paint: makeBtn(gTools, "Paint", () => setTool("paint")),
    wind: makeBtn(gTools, "Wind", () => setTool("wind")),
  };
  makeLabel(gTools, "tool");

  // Shapes
  const gShapes = makeGroup("Shape");
  ui.groups.shapes = {
    circle: makeBtn(gShapes, "Circle", () => setShape("circle")),
    square: makeBtn(gShapes, "Square", () => setShape("square")),
    triangle: makeBtn(gShapes, "Triangle", () => setShape("triangle")),
  };
  makeLabel(gShapes, "shape");

  // Size
  const gSize = makeGroup("Size");
  ui.sliders.size = makeSlider(gSize, 6, 160, sizeNow, 1, (v) => setSize(v));
  makeLabel(gSize, "size");

  // Spacing
  const gSpacing = makeGroup("Spacing");
  ui.sliders.spacing = makeSlider(gSpacing, 2, 200, spacing, 1, (v) =>
    setSpacing(v)
  );
  makeBtn(gSpacing, "Reset", () => resetSpacing());
  makeLabel(gSpacing, "spacing");

  // Jitter
  const gJitter = makeGroup("Jitter");
  ui.sliders.jitter = makeSlider(gJitter, 0, 50, jitter, 0.5, (v) =>
    setJitter(v)
  );
  makeLabel(gJitter, "jitter");

  // Scene
  const gScene = makeGroup("Scene");
  makeBtn(gScene, "Undo", () => undoOne());
  makeBtn(gScene, "Clear", () => clearAll());
  makeBtn(gScene, "Palette", () => randomizePalette());
  makeLabel(gScene, "count");

  refreshActiveStates();
  updateUILabels();
}

// Keep sliders in sync after programmatic changes
function syncSlidersFromState() {
  if (ui.sliders.size) ui.sliders.size.value(sizeNow);
  if (ui.sliders.spacing) ui.sliders.spacing.value(spacing);
  if (ui.sliders.jitter) ui.sliders.jitter.value(jitter);
}

// Highlight active tool/shape buttons
function refreshActiveStates() {
  styleActiveGroup(ui.groups.tools, tool);
  styleActiveGroup(ui.groups.shapes, shapeType);
}
function styleActiveGroup(group, activeKey) {
  if (!group) return;
  for (const k in group) setActiveStyle(group[k], k === activeKey);
}
function setActiveStyle(btn, active) {
  btn.style("background", active ? "#111" : "#fff");
  btn.style("color", active ? "#fff" : "#111");
}

// Update UI text labels
function updateUILabels() {
  const map = {
    tool: `now: ${tool}`,
    shape: `now: ${shapeType}`,
    size: `size: ${nf(sizeNow, 1, 0)}`,
    spacing: `spacing: ${nf(spacing, 1, 1)}`,
    jitter: `jitter: ${nf(jitter, 1, 1)}`,
    count: `count: ${dots.length}  hue: ${hueBase}`,
  };
  for (const k in map) if (ui.labels[k]) ui.labels[k].html(map[k]);
}

// ---------- Layout utilities ----------

// True if (x,y) lies inside the board rectangle
function isInBoard(x, y) {
  return (
    x >= board.x &&
    x <= board.x + board.w &&
    y >= board.y &&
    y <= board.y + board.h
  );
}

// Compute the board rect from the window size and reserved sidebar width
function computeLayout() {
  board.x = MARGIN;
  board.y = MARGIN;
  board.w = max(220, width - SIDEBAR_W - MARGIN * 3); // left area minus sidebar + margins
  board.h = max(180, height - MARGIN * 2);
}

// Position the UI panel in the right sidebar area
function positionUI() {
  if (!ui.panel) return;
  const panelX = board.x + board.w + MARGIN; // sidebar starts after board + margin
  const panelY = board.y;
  ui.panel.position(panelX, panelY);
  ui.panel.style("width", SIDEBAR_W - MARGIN * 2 + "px");
}

// Draw a subtle background and border for the board
function drawBoardFrame() {
  push();
  noStroke();
  // Outer cushion
  fill(0, 0, 100, 92);
  rect(board.x - 2, board.y - 2, board.w + 4, board.h + 4, 10);
  // Board surface
  fill(0, 0, 96);
  rect(board.x, board.y, board.w, board.h, 8);
  // Border
  noFill();
  stroke(210, 20, 70, 50);
  strokeWeight(2);
  rect(board.x, board.y, board.w, board.h, 8);
  pop();
}

// Keep the canvas full-window and responsive
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  computeLayout(); // recompute board bounds on resize
  positionUI(); // keep the UI aligned in the sidebar
}
