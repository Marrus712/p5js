let notes = [];
let isKeyHeld = false;
let keyTimer = 0;
let bgColor = 130;

function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("canvas-wrap");
  textFont("Georgia");
}

function draw() {
  background(bgColor);
  drawListener();

  if (isKeyHeld) {
    keyTimer++;
    if (keyTimer % 8 === 0) {
      addNote(random(60, 540), random(70, 350), random(24, 54));
    }
  }

  updateNotes();
  drawHint();
}

function drawListener() {
  fill(230);
  noStroke();
  rect(50, 330, 500, 120, 30);
  ellipse(300, 250, 250, 400);

  fill(255, 220, 180);
  stroke(0);
  strokeWeight(1);
  rect(260, 280, 80, 80, 20);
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
    fill(0);
    ellipse(260, 190, 15, 15);
    ellipse(340, 190, 15, 15);
  }

  stroke(0);
  strokeWeight(1);
  line(240, 170, 280, 170);
  line(320, 170, 360, 170);
  line(300, 200, 300, 240);

  noFill();
  arc(300, 260, 80, 40, 0, PI);

  noStroke();
  fill(255, 150, 150, 150);
  ellipse(240, 230, 30, 20);
  ellipse(360, 230, 30, 20);

  stroke(0);
  strokeWeight(4);
  noFill();
  arc(300, 170, 210, 230, PI, TWO_PI);
  fill(50);
  strokeWeight(2);
  rect(175, 170, 40, 80, 20);
  rect(385, 170, 40, 80, 20);
}

function addNote(x, y, size) {
  notes.push({
    x,
    y,
    size,
    alpha: 255,
    r: random(100, 255),
    g: random(100, 255),
    b: random(100, 255),
    symbol: random(["♪", "♫", "♩"])
  });
}

function updateNotes() {
  for (let i = notes.length - 1; i >= 0; i--) {
    const n = notes[i];
    n.y -= 1.5;
    n.alpha -= 3.5;

    fill(n.r, n.g, n.b, n.alpha);
    noStroke();
    textSize(n.size);
    textAlign(CENTER, CENTER);
    text(n.symbol, n.x, n.y);

    if (n.alpha <= 0) {
      notes.splice(i, 1);
    }
  }
}

function drawHint() {
  noStroke();
  fill(255, 235);
  rect(16, 16, 214, 30, 6);
  fill(25);
  textSize(13);
  textAlign(LEFT, CENTER);
  text("Click for one note. Hold any key for music.", 26, 31);
}

function mousePressed() {
  addNote(mouseX, mouseY, random(30, 60));
  bgColor = random(50, 200);
}

function keyPressed() {
  isKeyHeld = true;
}

function keyReleased() {
  isKeyHeld = false;
  keyTimer = 0;
}
