function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("canvas-wrap");
}

function draw() {
  background(130);

  // 후드티
  fill(230);
  noStroke();
  rect(50, 330, 500, 120, 30);
  ellipse(300, 250, 250, 400);

  // 목
  fill(255, 220, 180);
  stroke(0);
  strokeWeight(1);
  rect(260, 280, 80, 80, 20);

  // 얼굴
  fill(255, 220, 180);
  stroke(0);
  ellipse(300, 200, 180, 220);

  // 머리
  fill(30);
  noStroke();
  arc(300, 160, 180, 180, PI, TWO_PI);

  // 눈
  fill(255);
  noStroke();
  ellipse(260, 190, 40, 25);
  ellipse(340, 190, 40, 25);

  fill(0);
  ellipse(260, 190, 15, 15);
  ellipse(340, 190, 15, 15);

  // 눈썹
  stroke(0);
  strokeWeight(1);
  line(240, 170, 280, 170);
  line(320, 170, 360, 170);

  // 코
  line(300, 200, 300, 240);

  // 입
  noFill();
  arc(300, 260, 80, 40, 0, PI);

  // 볼
  noStroke();
  fill(255, 150, 150, 150);
  ellipse(240, 230, 30, 20);
  ellipse(360, 230, 30, 20);

  // 헤드셋
  stroke(0);
  strokeWeight(4);
  noFill();
  arc(300, 170, 210, 230, PI, TWO_PI);

  fill(50);
  strokeWeight(2);
  rect(175, 170, 40, 80, 20);
  rect(385, 170, 40, 80, 20);
}
