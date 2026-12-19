
let px = 400;
let py = 230;
let sudut = 0;
let skala = 1;
let cermin = false;
let miring = false;

let tombol = {};

function setup() {
  createCanvas(800, 600);

  document.addEventListener("keydown", function(e) {
    let k = e.key.toLowerCase();

    if (["w","a","s","d","r","x","h","+","-","="].includes(k)) {
      e.preventDefault();
      tombol[k] = true;
    }

    if (e.repeat) return;

    if (k === "r") sudut += 15;
    if (k === "x") cermin = !cermin;
    if (k === "h") miring = !miring;
    if (k === "+" || k === "=") skala += 0.1;
    if (k === "-") skala = max(0.3, skala - 0.1);
  });

  document.addEventListener("keyup", function(e) {
    tombol[e.key.toLowerCase()] = false;
  });
}

function draw() {
  background(235, 244, 255);

  // Gerakan keyboard
  if (tombol["w"]) py -= 4;
  if (tombol["s"]) py += 4;
  if (tombol["a"]) px -= 4;
  if (tombol["d"]) px += 4;

  px = constrain(px, 100, 700);
  py = constrain(py, 120, 400);

  // Judul
  fill(25, 65, 110);
  noStroke();
  textAlign(CENTER);
  textSize(23);
  textStyle(BOLD);
  text("PESAWAT 2D", 400, 35);

  // Pesawat
  push();
  translate(px, py);
  rotate(sudut);

  if (cermin) scale(-skala, skala);
  else scale(skala);

  if (miring) shearX(radians(15));

  // Sayap kiri
  noStroke();
  fill(35, 110, 195);
  quad(-15, -10, -115, 20, -105, 40, -15, 30);

  // Sayap kanan
  quad(15, -10, 115, 20, 105, 40, 15, 30);

  // Tanda kuning pada sayap kiri
  fill(255, 190, 40);
  circle(-65, 25, 12);

  // Ekor
  fill(20, 75, 150);
  triangle(-12, 65, -48, 100, -12, 88);
  triangle(12, 65, 48, 100, 12, 88);

  // Badan pesawat
  fill(65, 150, 225);
  rectMode(CENTER);
  rect(0, 0, 38, 180, 18);

  // Hidung pesawat
  fill(20, 80, 160);
  triangle(-19, -75, 19, -75, 0, -125);

  // Kokpit
  fill(20, 65, 120);
  ellipse(0, -52, 17, 25);

  // Jendela penumpang
  fill(255);
  for (let i = 0; i < 4; i++) {
    circle(0, -20 + i * 20, 8);
  }

  pop();

  // Petunjuk
  fill(25, 65, 110);
  textStyle(NORMAL);
  textSize(14);
  text("Keyboard: W A S D | R | + - | X | H", 400, 445);

  // Tombol kontrol di layar
  gambarTombol(350, 470, "W", "Atas");
  gambarTombol(290, 515, "A", "Kiri");
  gambarTombol(350, 515, "S", "Bawah");
  gambarTombol(410, 515, "D", "Kanan");

  gambarTombol(500, 470, "R", "Putar");
  gambarTombol(560, 470, "+", "Besar");
  gambarTombol(620, 470, "-", "Kecil");
  gambarTombol(530, 515, "X", "Cermin");
  gambarTombol(610, 515, "H", "Miring");

  fill(25, 65, 110);
  textSize(12);
  text("Klik tombol di atas jika keyboard tidak merespons.", 400, 570);
}

function gambarTombol(x, y, huruf, keterangan) {
  rectMode(CENTER);
  stroke(35, 100, 170);
  strokeWeight(1);
  fill(255);
  rect(x, y, 48, 34, 8);

  noStroke();
  fill(25, 65, 110);
  textAlign(CENTER, CENTER);
  textSize(15);
  textStyle(BOLD);
  text(huruf, x, y);

  textStyle(NORMAL);
  textSize(9);
  text(keterangan, x, y + 27);
}

function mousePressed() {
  if (dalamTombol(350, 470)) py -= 15;
  if (dalamTombol(290, 515)) px -= 15;
  if (dalamTombol(350, 515)) py += 15;
  if (dalamTombol(410, 515)) px += 15;

  if (dalamTombol(500, 470)) sudut += 15;
  if (dalamTombol(560, 470)) skala += 0.1;
  if (dalamTombol(620, 470)) skala = max(0.3, skala - 0.1);

  // Refleksi horizontal
  if (dalamTombol(530, 515)) {
    cermin = !cermin;
  }

  // Shearing
  if (dalamTombol(610, 515)) {
    miring = !miring;
  }
}

function dalamTombol(x, y) {
  return mouseX >= x - 24 &&
         mouseX <= x + 24 &&
         mouseY >= y - 17 &&
         mouseY <= y + 17;
}
