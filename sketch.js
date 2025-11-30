// ------------------------------------------------------------
// Artistic Evolving Bifurcation Simulation
// ------------------------------------------------------------

let particles = [];
let numParticles = 2500;
let globalT = 0;

// Recording control
let recording = false;  // Set true to record frames
let frameCountRecord = 0;

function setup() {
  createCanvas(900, 600);
  colorMode(HSB, 360, 100, 100, 100);
  background(0);

  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle(random(), random(2.8, 4)));
  }
}

function logistic(x, r) {
  return r * x * (1 - x);
}

function draw() {
  // Fade trails slightly for dreamy effect
  fill(0, 0, 0, 7);
  rect(0, 0, width, height);

  globalT += 0.002;
  let chaosPulse = map(sin(globalT), -1, 1, -0.3, 0.3);

  for (let p of particles) {
    p.update(chaosPulse);
    p.show();
  }

  // Record frame if enabled
  if (recording) {
    saveFrame();
  }
}

// ------------------------------------------------------------
// Particle Class
// ------------------------------------------------------------
class Particle {
  constructor(x, r) {
    this.x = x;
    this.r = r;
    this.cycles = 0;
    this.hueShift = random(360);
  }

  update(chaosPulse) {
    let breathing = map(noise(this.r * 0.5 + globalT), 0, 1, -0.15, 0.15);
    let rDynamic = this.r + breathing + chaosPulse;
    rDynamic = constrain(rDynamic, 2.5, 4.05);
    this.x = logistic(this.x, rDynamic);
    this.cycles++;
  }

  show() {
    if (this.cycles < 30) return;

    let px = map(this.r, 2.5, 4.05, 0, width);
    let py = map(this.x, 0, 1, height, 0);

    let localNoise = noise(this.r * 0.5, this.x * 3, globalT * 0.5);
    let hue = (this.hueShift + localNoise * 180 + sin(globalT * 2) * 20) % 360;
    let bright = map(localNoise, 0, 1, 40, 100);

    noStroke();
    fill(hue, 90, bright, 60);
    ellipse(px, py, 1.6);
  }
}

// ------------------------------------------------------------
// Recording helper
// ------------------------------------------------------------
function saveFrame() {
  // Save every frame as an image
  let filename = `frame_${nf(frameCountRecord, 4)}.png`;
  saveCanvas(filename);
  frameCountRecord++;
}

// Toggle recording with key 'r'
function keyPressed() {
  if (key === 'r' || key === 'R') {
    recording = !recording;
    console.log("Recording:", recording);
  }
}
