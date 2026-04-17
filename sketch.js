let fragment1;
let fragment2;
let fragment3;
let fragment4;
let state = 0;
let dustX = [];
let dustY = [];
let dustS = [];
let dustV = [];

function setup() {
  createCanvas(800, 500);
  fragment1 = new Fragment(150, 250, 80, 40, 255, 220, 80, 1);
  fragment2 = new Fragment(300, 180, 80, 40, 220, 80, 80, 2);
  fragment3 = new Fragment(470, 300, 80, 40, 100, 170, 255, 3);
  fragment4 = new Fragment(650, 220, 80, 40, 120, 200, 120, 4);
  for (let i = 0; i < 60; i++) {
    dustX[i] = random(width);
    dustY[i] = random(height);
    dustS[i] = random(1, 4);
    dustV[i] = random(0.15, 0.4);
  }
}

function draw() {
  if (state == 0) {
    background(10);
    drawLight();
    drawDust();
    fragment1.update();
    fragment1.display();
    fragment2.update();
    fragment2.display();
    fragment3.update();
    fragment3.display();
    fragment4.update();
    fragment4.display();
  }

  if (state == 1) {
    background(255, 240, 180);
  }

  if (state == 2) {
    background(255, 180, 180);
  }

  if (state == 3) {
    background(180, 220, 255);
  }

  if (state == 4) {
    background(190, 240, 190);
  }
}

function drawLight() {
  noStroke();
  fill(255, 255, 255, 18);
  triangle(30, 0, 220, 0, 120, 260);
  fill(255, 255, 255, 10);
  triangle(250, 0, 430, 0, 340, 250);
  fill(255, 255, 255, 14);
  triangle(520, 0, 760, 0, 640, 300);
}

function drawDust() {
  noStroke();
  for (let i = 0; i < 60; i++) {
    fill(255, 255, 255, 70);
    circle(dustX[i], dustY[i], dustS[i]);
    dustY[i] = dustY[i] + dustV[i];
    if (dustY[i] > height) {
      dustY[i] = 0;
      dustX[i] = random(width);
    }
  }
}

function mousePressed() {
  if (state == 0) {
    fragment1.checkClick();
    fragment2.checkClick();
    fragment3.checkClick();
    fragment4.checkClick();
  } else {
    state = 0;
  }
}

class Fragment {
  constructor(x, y, w, h, r, g, b, nextState) {
    this.x = x;
    this.baseY = y;
    this.y = y;
    this.w = w;
    this.h = h;
    this.r = r;
    this.g = g;
    this.b = b;
    this.nextState = nextState;
    this.phase = random(500);
  }

  update() {
    this.y = this.baseY + sin(frameCount / 100 + this.phase) * 15;
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b, 180);
    rect(this.x, this.y, this.w, this.h);
  }

  checkClick() {
    if (
      mouseX > this.x &&
      mouseX < this.x + this.w &&
      mouseY > this.y &&
      mouseY < this.y + this.h
    ) {
      state = this.nextState;
    }
  }
}
