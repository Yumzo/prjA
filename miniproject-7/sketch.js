let dancer;
let dancerLeft;
let dancerRight;
let trio = false;
let paused = false;

function setup() {
  let canvas = createCanvas(720, 390);
  canvas.parent("stage");
  dancer = new AngsarDancer(width / 2, 190);
  dancerLeft = new AngsarDancer(145, 190);
  dancerRight = new AngsarDancer(575, 190);

  document.getElementById("solo").onclick = function() {
    trio = false;
    updateButtons();
    redraw();
  };
  document.getElementById("trio").onclick = function() {
    trio = true;
    updateButtons();
    redraw();
  };
  document.getElementById("pause").onclick = togglePause;
}

function draw() {
  background(29, 31, 52);
  noStroke();
  fill(54, 52, 78);
  ellipse(width / 2, 190, 500, 280);
  fill(44, 47, 73);
  ellipse(width / 2, 190, 370, 246);
  stroke(76, 76, 104);
  strokeWeight(1);
  line(0, 278, width, 278);
  for (let x = -180; x <= 900; x += 60) {
    line(width / 2 + (x - width / 2) * 0.48, 278, x, height);
  }
  for (let y = 294; y < height; y += 24) {
    line(0, y, width, y);
  }
  noStroke();
  for (let x = 38; x < width; x += 36) {
    fill(255, 187, 122, 125);
    circle(x, 30, 4);
  }

  if (!paused) {
    dancer.update();
    if (trio) {
      dancerLeft.update();
      dancerRight.update();
    }
  }
  if (trio) {
    dancerLeft.display();
    dancerRight.display();
  }
  dancer.display();
}

function updateButtons() {
  document.getElementById("solo").setAttribute("aria-pressed", !trio);
  document.getElementById("trio").setAttribute("aria-pressed", trio);
}

function togglePause() {
  paused = !paused;
  let button = document.getElementById("pause");
  button.textContent = paused ? "Play" : "Pause";
  button.setAttribute("aria-pressed", paused);
  if (paused) {
    noLoop();
  } else {
    loop();
  }
}

function keyPressed(event) {
  if (key === " " && event && event.target.tagName !== "BUTTON" && event.target.tagName !== "A") {
    togglePause();
    return false;
  }
}
