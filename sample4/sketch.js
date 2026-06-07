let note1X, note1Y, note1Alpha, note1Size, note1R, note1G, note1B;
let note2X, note2Y, note2Alpha, note2Size, note2R, note2G, note2B;
let note3X, note3Y, note3Alpha, note3Size, note3R, note3G, note3B;
let showNote1 = false;
let showNote2 = false;
let showNote3 = false;
let isKeyHeld = false;
let keyTimer = 0;
let bgColor = 130;
let ambientNotes = [];

function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("canvas-wrap");
  note1Alpha = 0;
  note2Alpha = 0;
  note3Alpha = 0;
  textFont("serif");

  for (let i = 0; i < 5; i++) {
    ambientNotes.push(makeAmbientNote());
  }
}

function makeAmbientNote() {
  return {
    x: random(30, 570),
    y: random(50, 370),
    alpha: random(30, 120),
    size: random(20, 40),
    r: random(150, 255),
    g: random(100, 220),
    b: random(150, 255),
    speed: random(0.4, 1.2),
    symbol: random(["♪", "♫", "♬", "♩"]),
    phase: random(TWO_PI)
  };
}

function draw() {
  let baseBg = bgColor + sin(frameCount * 0.01) * 18;
  background(baseBg);

  let hoodPulse = sin(frameCount * 0.04) * 4;
  fill(220 + sin(frameCount * 0.03) * 15);
  noStroke();
  rect(50, 330, 500, 120, 30);
  ellipse(300, 250, 250 + hoodPulse, 400 + hoodPulse);

  fill(255, 220, 180);
  stroke(0);
  strokeWeight(1);
  rect(260, 280, 80, 80, 20);

  fill(255, 220, 180);
  stroke(0);
  ellipse(300, 200, 180, 220);

  fill(30);
  noStroke();
  arc(300, 160, 180, 180, PI, TWO_PI);

  if (isKeyHeld) {
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(260, 190, 34, 20, 0, PI);
    arc(340, 190, 34, 20, 0, PI);
  } else {
    fill(255);
    noStroke();
    ellipse(260, 190, 40, 25);
    ellipse(340, 190, 40, 25);
    let eyeOff = sin(frameCount * 0.05) * 2;
    fill(0);
    ellipse(260 + eyeOff, 190, 15, 15);
    ellipse(340 + eyeOff, 190, 15, 15);
  }

  stroke(0);
  strokeWeight(1);
  line(240, 170, 280, 170);
  line(320, 170, 360, 170);
  line(300, 200, 300, 240);

  noFill();
  let mouthOpen = isKeyHeld ? 50 : 40 + sin(frameCount * 0.06) * 5;
  arc(300, 260, 80, mouthOpen, 0, PI);

  let t = (sin(frameCount * 0.02) + 1) / 2;
  let c1 = color(255, 120, 120, 150);
  let c2 = color(255, 180, 80, 150);
  let cheekC = lerpColor(c1, c2, t);
  noStroke();
  fill(cheekC);
  ellipse(240, 230, 35, 22);
  ellipse(360, 230, 35, 22);

  let vibrate = sin(frameCount * 0.18) * 3;
  stroke(0);
  strokeWeight(4);
  noFill();
  arc(300, 170, 210, 230, PI, TWO_PI);

  let earC = lerpColor(color(50), color(80, 60, 120), (sin(frameCount * 0.05) + 1) / 2);
  fill(earC);
  strokeWeight(2);
  rect(175, 170 + vibrate, 40, 80, 20);
  rect(385, 170 - vibrate, 40, 80, 20);

  for (let n of ambientNotes) {
    n.y -= n.speed;
    n.x += sin(frameCount * 0.03 + n.phase) * 0.5;
    n.alpha -= 0.4;
    if (n.alpha <= 0) {
      Object.assign(n, makeAmbientNote());
    }
    noStroke();
    fill(n.r, n.g, n.b, n.alpha);
    textSize(n.size);
    textAlign(CENTER);
    text(n.symbol, n.x, n.y);
  }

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

  if (showNote1 && note1Alpha > 0) {
    note1Y -= 1.5;
    note1Alpha -= 3;
    note1Size += sin(frameCount * 0.2) * 0.5;
    fill(note1R, note1G, note1B, note1Alpha);
    noStroke();
    textSize(note1Size);
    textAlign(CENTER);
    text("♪", note1X, note1Y);
  }

  if (showNote2 && note2Alpha > 0) {
    note2Y -= 1.5;
    note2Alpha -= 4;
    fill(note2R, note2G, note2B, note2Alpha);
    noStroke();
    textSize(note2Size);
    textAlign(CENTER);
    text("♫", note2X, note2Y);
  }

  if (showNote3 && note3Alpha > 0) {
    note3Y -= 1.5;
    note3Alpha -= 4;
    fill(note3R, note3G, note3B, note3Alpha);
    noStroke();
    textSize(note3Size);
    textAlign(CENTER);
    text("♬", note3X, note3Y);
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
