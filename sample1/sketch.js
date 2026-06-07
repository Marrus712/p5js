function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("canvas-wrap");
}

function draw() {
  background(48);
  noStroke();

  fill(135, 206, 235, 200);
  rect(0, 360, 600, 40);
  fill(135, 206, 235, 170);
  rect(0, 320, 600, 40);
  fill(135, 206, 235, 130);
  rect(0, 280, 600, 40);
  fill(135, 206, 235, 90);
  rect(0, 240, 600, 40);
  fill(135, 206, 235, 51);
  rect(0, 200, 600, 40);

  noFill();
  stroke(0, 180, 230);
  strokeWeight(14);
  ellipse(300, 330, 200, 50);

  stroke(180, 240, 255, 160);
  strokeWeight(6);
  ellipse(300, 330, 220, 58);

  noStroke();
  fill(255);
  rect(284, 240, 32, 60);
  triangle(255, 270, 345, 270, 300, 320);
  ellipse(260, 100, 50, 50);

  push();
  translate(265, 140);
  rotate(-0.6);
  rect(0, 0, 40, 60);
  pop();

  push();
  translate(270, 135);
  rotate(0.7);
  rect(0, 0, 16, 48, 8);
  pop();

  push();
  translate(290, 133);
  rotate(-1.4);
  rect(0, 0, 16, 46, 8);
  pop();

  push();
  translate(290, 175);
  rotate(-0.5);
  rect(0, 0, 16, 54, 8);
  pop();

  push();
  translate(315, 172);
  rotate(-0.8);
  rect(0, 0, 16, 44, 8);
  pop();
}
