// https://editor.p5js.org/jht9629-nyu/sketches/vpIiVT818N
// 2026-wk07-Fiona fish
// assignment 6: midterm - Fiona
// https://editor.p5js.org/jj4692/sketches/UTAS6mKti
let fishes = [];
let ripples = []

//variables for last ripple's position for setting the distance bettwen two ripples
let rx =0;
let ry =0;

function setup() {
  createCanvas(600, 700);

  // create 20 fishes
  for (let i = 0; i < 20; i++) {
    let f = {
      x: random(40, 560),
      y: random(40, 760),
      s: random(0.7, 1.3),
      angle: random(TWO_PI),
      speed: random(0.5, 1),
      turnSpeed: random(0.01,0.04)
    };

    fishes.push(f);
  }
}

function draw() {
  background(185, 224, 233);

  //these are create the move of the fishes and draw them
  for (let i = 0; i < fishes.length; i++) {
    let f = fishes[i];

    f.angle = f.angle + random(-f.turnSpeed, f.turnSpeed)

    // move
    f.x = f.x + cos(f.angle)* f.speed
    f.y = f.y + sin(f.angle)* f.speed
    
    //this control the fish to recreated in the canvas when it leave the screen
    if (f.x <-40) {
      f.x =width+10
    } else if(f.x >width + 40){
      f.x = -40;
    }
    
    if (f.y < -40) {
      f.y = height + 10;
    }else if (f.x > height + 40) {
      f.y = -40;
    }

    // draw
    push();
    translate(f.x, f.y);
    rotate(f.angle);
    scale(f.s);
    fish(0, 0);
    pop();
  }

  // now, create some ripples when the mouse moves
  if(dist(mouseX,mouseY,rx,ry)>50){
    let r = {
    x : mouseX,
    y : mouseY,
    size:5,
    t: 200,
  }
  ripples.push(r);

    rx = mouseX;
    ry = mouseY
  }
  

  // draw and update ripples
  noFill();
  strokeWeight(4)
  for ( let i = ripples.length-1; i>= 0; i--){
    let r = ripples[i];

    stroke(255,r.t)
    ellipse(r.x,r.y,r.size,r.size);

    // I want to make the ripple bigger and more transparent

    r.size = r.size + 4;
    r.t=r.t-3
    // disappears
    if(r.t <=0){
      ripples.splice(i,1)
    }
  }
  
}

function fish(x, y) {
  noStroke();

  fill(216, 74, 53);
  triangle(x - 15, y, x - 35, y - 12, x - 35, y + 12);
  fill(238, 73, 61);
  ellipse(x, y, 48, 17);
}
