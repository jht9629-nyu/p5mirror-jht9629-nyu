let balls = [];

function setup() {
  createCanvas(400, 400);

  // Create 20 balls
  for (let i = 0; i < 10; i++) {
    balls.push(new Ball(random(width), random(height)));
  }
}

function draw() {
  background(0);

  // Check collisions between balls
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      balls[i].checkCollision(balls[j]);
    }
  }

  // Move and display balls
  for (let i = 0; i < balls.length; i++) {
    balls[i].move();
    balls[i].display();
  }
}

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.size = 24;

    this.speedX = random([-3,-2,-1,1,2,3]);
    this.speedY = random([-3,-2,-1,1,2,3]);
    this.color = color(255);
  }

  display() {
    stroke(this.color);
    noFill();
    circle(this.x, this.y, this.size);
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Bounce off the left and right edges
    if (this.x > width - this.size / 2 || this.x < this.size / 2) {
      this.speedX = -this.speedX;
    }

    // Bounce off the top and bottom edges
    if (this.y > height - this.size / 2 || this.y < this.size / 2) {
      this.speedY = -this.speedY;
    }
  }

  // Check collision with another ball
  checkCollision(other) {
    let d = dist(this.x, this.y, other.x, other.y);

    if (d < (this.size + other.size) / 2) {
      this.color = color(random(255), random(255), random(255));
      other.color = color(random(255), random(255), random(255));
    }
  }
}