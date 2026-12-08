// particles.js — konfeti saat gol.
var particles = [];

function burstConfetti(x, y) {
  var colors = ['#ffd23f', '#ff8a7a', '#6db8ff', '#7be495', '#ffffff'];
  for (var i = 0; i < 60; i++) {
    particles.push({
      x: x, y: y,
      vx: (Math.random() - 0.5) * 6,
      vy: -Math.random() * 5 - 1,
      c: colors[i % colors.length],
      life: 60 + Math.random() * 40
    });
  }
}

function updateParticles() {
  particles.forEach(function (p) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life--;
  });
  particles = particles.filter(function (p) { return p.life > 0; });
}
