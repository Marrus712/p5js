let note1X, note1Y, note1Alpha, note1Size, note1R, note1G, note1B;
let note2X, note2Y, note2Alpha, note2Size, note2R, note2G, note2B;
let note3X, note3Y, note3Alpha, note3Size, note3R, note3G, note3B;
let showNote1 = false;
let showNote2 = false;
let showNote3 = false;
let isKeyHeld = false;
let keyTimer = 0;
let bgColor = 130;

function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("canvas-wrap");
  note1Alpha = 0;
  note2Alpha = 0;
  note3Alpha = 0;
}

function draw() {
  background(bgColor);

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
  if (isKeyHeld) {
    // 눈 감은 상태
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(260, 190, 34, 20, 0, PI);
    arc(340, 190, 34, 20, 0, PI);
  } else {
    // 눈 뜬 상태
    fill(255);
    noStroke();
    ellipse(260, 190, 40, 25);
    ellipse(340, 190, 40, 25);
    fill(0);
    ellipse(260, 190, 15, 15);
    ellipse(340, 190, 15, 15);
  }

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

  // 키보드 꾹 누르면 랜덤 위치에 음표 생성
  if (isKeyHeld) {
    keyTimer++;
    if (keyTimer % 15 === 0) {
      note2X = random(30, 570);
      note2Y = random(50, 370);
      note2Alpha = 255;
      note2Size = random(25, 55);
      note2R = random(100, 255);
      note2G = random(100, 255);
      note2B = random(100, 255);
      showNote2 = true;

      note3X = random(30, 570);
      note3Y = random(50, 370);
      note3Alpha = 255;
      note3Size = random(25, 55);
      note3R = random(100, 255);
      note3G = random(100, 255);
      note3B = random(100, 255);
      showNote3 = true;
    }
  }

  // 음표 1
  if (showNote1 && note1Alpha > 0) {
    note1Y -= 1.5;
    note1Alpha -= 3;
    fill(note1R, note1G, note1B, note1Alpha);
    noStroke();
    textSize(note1Size);
    textAlign(CENTER);
    text("♪", note1X, note1Y);
  }

  // 음표 2
  if (showNote2 && note2Alpha > 0) {
    note2Y -= 1.5;
    note2Alpha -= 4;
    fill(note2R, note2G, note2B, note2Alpha);
    noStroke();
    textSize(note2Size);
    textAlign(CENTER);
    text("♩", note2X, note2Y);
  }

  // 음표 3
  if (showNote3 && note3Alpha > 0) {
    note3Y -= 1.5;
    note3Alpha -= 4;
    fill(note3R, note3G, note3B, note3Alpha);
    noStroke();
    textSize(note3Size);
    textAlign(CENTER);
    text("♫", note3X, note3Y);
  }
}

function mousePressed() {
  if (mouseButton === LEFT) {
    note1X = mouseX;
    note1Y = mouseY;
    note1Alpha = 255;
    note1Size = random(30, 60);
    note1R = random(100, 255);
    note1G = random(100, 255);
    note1B = random(100, 255);
    showNote1 = true;
    bgColor = random(50, 200);
  }
}

function keyPressed() {
  isKeyHeld = true;
}

function keyReleased() {
  isKeyHeld = false;
  keyTimer = 0;
}
