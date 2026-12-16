// One dancer. It can be used in another p5 sketch without the dance floor.
class AngsarDancer {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;
    this.time = startX * 0.03;
    this.bounce = 0;
    this.sway = 0;
    this.armAngle = 0;
    this.legAngle = 0;
    this.headAngle = 0;
  }

  update() {
    this.time += 0.075;
    this.bounce = abs(sin(this.time * 2)) * 8;
    this.sway = sin(this.time) * 8;
    this.armAngle = sin(this.time * 2) * 0.65;
    this.legAngle = sin(this.time * 2) * 0.26;
    this.headAngle = sin(this.time) * 0.13;
  }

  display() {
    push();
    translate(this.x, this.y);
    rectMode(CENTER);
    ellipseMode(CENTER);
    strokeCap(ROUND);
    noStroke();
    fill(15, 16, 29, 100);
    ellipse(this.sway, 86, 112, 17);
    translate(this.sway, -this.bounce);

    // Legs and shoes.
    this.leg(-20, this.legAngle);
    this.leg(20, -this.legAngle);
    // Arms rotate separately around the shoulders.
    this.arm(-35, 0.78 + this.armAngle);
    this.arm(35, -0.78 + this.armAngle);

    // Cassette-shaped body.
    stroke(38, 42, 56);
    strokeWeight(3);
    fill(84, 181, 164);
    rect(0, 9, 66, 62, 10);
    fill(38, 42, 56);
    rect(0, 4, 46, 23, 4);
    noStroke();
    fill(244, 197, 113);
    circle(-12, 4, 12);
    circle(12, 4, 12);
    fill(38, 42, 56);
    circle(-12, 4, 4);
    circle(12, 4, 4);
    fill(238, 232, 211);
    rect(0, 25, 26, 5, 2);

    // Head and antenna.
    push();
    translate(0, -39);
    rotate(this.headAngle);
    stroke(38, 42, 56);
    strokeWeight(3);
    line(0, -27, 0, -39);
    fill(255, 125, 104);
    circle(0, -41, 10);
    fill(241, 170, 101);
    ellipse(0, 0, 70, 54);
    fill(36, 42, 56);
    rect(0, 0, 49, 25, 9);
    noStroke();
    fill(255, 237, 184);
    // The two eyes blink briefly.
    let eyeHeight = 11;
    if (sin(this.time * 0.85) > 0.98) eyeHeight = 3;
    rect(-12, -2, 7, eyeHeight, 3);
    rect(12, -2, 7, eyeHeight, 3);
    stroke(255, 237, 184);
    strokeWeight(2);
    line(-5, 7, 5, 7);
    pop();
    pop();
  }

  arm(x, angle) {
    push();
    translate(x, -5);
    rotate(angle);
    stroke(38, 42, 56);
    strokeWeight(3);
    fill(241, 170, 101);
    rect(0, 12, 14, 33, 5);
    fill(255, 125, 104);
    circle(0, 33, 18);
    pop();
  }

  leg(x, angle) {
    push();
    translate(x, 35);
    rotate(angle);
    stroke(38, 42, 56);
    strokeWeight(3);
    fill(241, 170, 101);
    rect(0, 15, 17, 34, 5);
    fill(255, 125, 104);
    rect(0, 34, 29, 16, 5);
    pop();
  }
}
