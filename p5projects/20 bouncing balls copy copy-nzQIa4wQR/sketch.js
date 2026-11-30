//code from dan schiffman bouncing ball: 
//https://www.youtube.com/watch?v=LO3Awjn_gyU
//then i used arrays to create 20 
//for this, i used The Coding Train / Daniel Shiffman again on this video: https://youtu.be/tA_ZgruFF9k
let balls = [];

function setup() {
  createCanvas(400, 400);

  for (let i = 0; i < 20; i++) {
    balls.push({
      x: random(width), // 20,
      y: 10 + i * 20,
      speed: 3
    });
  }
}

// NEW FUNCTION
function mousePressed() {
  for (let i = balls.length - 1; i >= 0; i--) {
    let d = dist(mouseX, mouseY, balls[i].x, balls[i].y);

    if (d < 7.5) {
      balls.splice(i, 1);
    }
  }
}

function draw() {
  background(0);
  stroke(255);
  strokeWeight(2);
  noFill();

  for (let i = 0; i < balls.length; i++) {
    let ball = balls[i];

    ellipse(ball.x, ball.y, 15, 15);

    if (ball.x > width - 7.5 || ball.x < 7.5) {
      ball.speed = -ball.speed;
    }

    ball.x = ball.x + ball.speed;
  }
}
