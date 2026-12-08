// crowd.js — penonton di tribun atas dan bawah lapangan.
var CROWD_COLORS = ['#ffd23f', '#ff8a7a', '#6db8ff', '#7be495', '#ff9ff3', '#ffffff', '#ffa94d'];
var crowdDots = [];
var crowdCheerTimer = 0;

function initCrowd() {
  crowdDots = [];
  for (var i = 0; i < 116; i++) {
    var top = i < 58;
    crowdDots.push({
      x: 30 + (i % 58) * 15.5,
      y: top ? 2 : H - 8,
      c: CROWD_COLORS[i % CROWD_COLORS.length],
      phase: Math.random() * 6.28,
      jump: 0
    });
  }
}

function cheerCrowd() {
  crowdCheerTimer = 150; // ~2,5 detik
  crowdDots.forEach(function (d) { d.jump = 6 + Math.random() * 6; });
}

function updateCrowd() {
  if (crowdCheerTimer > 0) crowdCheerTimer--;
  crowdDots.forEach(function (d) {
    if (d.jump > 0) d.jump *= 0.94;
    d.phase += 0.05;
  });
}

function crowdJumping() { return crowdCheerTimer > 0; }
