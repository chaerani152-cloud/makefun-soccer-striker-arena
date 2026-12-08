// render.js — tampilan miring ~85° pseudo-3D, pemain tegak, jaring 3D.
// Proyeksi: sisi jauh terkompresi dan lebih gelap, sisi dekat meregang.
function viewY(y) {
  var t = (y - FIELD.y) / FIELD.h; // 0 jauh, 1 dekat
  return FIELD.y + FIELD.h * Math.pow(t, 1.22) * 0.92 + 18;
}
function depthScale(y) {
  var t = (y - FIELD.y) / FIELD.h;
  return (0.78 + t * 0.52) * 1.18;
}

function drawPitch(ctx) {
  // Rumput belang 12 garis.
  for (var i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#2f8f4a' : '#2a8343';
    var x0 = FIELD.x + i * (FIELD.w / 12);
    ctx.fillRect(x0, viewY(FIELD.y), FIELD.w / 12 + 1, viewY(FIELD.y + FIELD.h) - viewY(FIELD.y));
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(FIELD.x, viewY(FIELD.y), FIELD.w, viewY(FIELD.y + FIELD.h) - viewY(FIELD.y));
  // Garis tengah dan lingkaran tengah.
  ctx.beginPath();
  ctx.moveTo(480, viewY(FIELD.y));
  ctx.lineTo(480, viewY(FIELD.y + FIELD.h));
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(480, viewY(300), 70, 70 * 0.62, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Kotak penalti kiri dan kanan.
  ctx.strokeRect(FIELD.x, viewY(150), 120, viewY(450) - viewY(150));
  ctx.strokeRect(FIELD.x + FIELD.w - 120, viewY(150), 120, viewY(450) - viewY(150));
  // Kotak gawang kecil.
  ctx.strokeRect(FIELD.x, viewY(230), 46, viewY(370) - viewY(230));
  ctx.strokeRect(FIELD.x + FIELD.w - 46, viewY(230), 46, viewY(370) - viewY(230));
}

// Jaring gawang 3D: kotak jala yang terdorong dan bergetar saat gol.
function drawGoal3D(ctx, left) {
  var gx = left ? FIELD.x : FIELD.x + FIELD.w;
  var gy0 = viewY(GOAL.y0), gy1 = viewY(GOAL.y1);
  var bulge = G.netHit > 0 ? (G.netHit / 84) * 14 : 0;
  var dir = left ? -1 : 1;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  // Bingkai gawang.
  ctx.beginPath();
  ctx.moveTo(gx, gy0); ctx.lineTo(gx, gy1);
  ctx.moveTo(gx, gy0); ctx.lineTo(gx + dir * (GOAL.depth + bulge), gy0 - 18);
  ctx.moveTo(gx, gy1); ctx.lineTo(gx + dir * (GOAL.depth + bulge), gy1 + 18);
  ctx.stroke();
  // Jala kotak-kotak.
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  for (var i = 0; i <= 6; i++) {
    var yy = gy0 + (gy1 - gy0) * i / 6;
    ctx.beginPath();
    ctx.moveTo(gx, yy);
    ctx.quadraticCurveTo(gx + dir * (GOAL.depth + bulge) / 2, yy, gx + dir * (GOAL.depth + bulge), yy + (i % 2 ? -6 : 6));
    ctx.stroke();
  }
  ctx.fillStyle = left ? '#6db8ff' : '#ff8a7a';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(left ? 'GAWANG KAMU' : 'GAWANG LAWAN', gx + dir * 10, gy0 - 26);
}

// Pemain tegak berdiri dari titik tanah: kepala, badan, lengan, kaki berayun.
function drawPlayer(ctx, p) {
  var sy = viewY(p.y);
  var s = depthScale(p.y);
  var h = 34 * s;
  var lift = (p.jumpZ || 0) * 0.25;
  var bodyY = sy - h - lift;
  // Bayangan tetap di tanah.
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(p.x, sy + 4, 12 * s, 4 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  // Kaki berayun mengikuti langkah.
  var swing = Math.sin(p.step) * 5 * s;
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(p.x - 3 * s, bodyY + h * 0.75); ctx.lineTo(p.x - 3 * s + swing, sy);
  ctx.moveTo(p.x + 3 * s, bodyY + h * 0.75); ctx.lineTo(p.x + 3 * s - swing, sy);
  ctx.stroke();
  // Badan jersey.
  ctx.fillStyle = p.team === 'B' ? '#2f7fe0' : '#e04536';
  ctx.fillRect(p.x - 8 * s, bodyY + h * 0.35, 16 * s, h * 0.45);
  // Lengan mengayun.
  ctx.strokeStyle = p.team === 'B' ? '#1f5cb8' : '#b32a20';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(p.x - 8 * s, bodyY + h * 0.4); ctx.lineTo(p.x - 12 * s, bodyY + h * 0.6 - swing * 0.5);
  ctx.moveTo(p.x + 8 * s, bodyY + h * 0.4); ctx.lineTo(p.x + 12 * s, bodyY + h * 0.6 + swing * 0.5);
  ctx.stroke();
  // Kepala dan rambut.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(p.x, bodyY + h * 0.18, 7 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222222';
  ctx.beginPath();
  ctx.arc(p.x, bodyY + h * 0.12, 7 * s, Math.PI, Math.PI * 2);
  ctx.fill();
  // Nomor punggung dan nama + peran.
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold ' + Math.max(9, 11 * s) + 'px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(p.num), p.x, bodyY + h * 0.62);
  ctx.fillStyle = '#ffffff';
  ctx.font = '10px sans-serif';
  ctx.fillText(p.name + ' · ' + p.role, p.x, bodyY - 4);
  // Cincin kuning untuk pemain yang dikendalikan.
  if (G.players[G.controlled] === p) {
    ctx.strokeStyle = '#ffd23f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(p.x, sy + 4, 18 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawBall(ctx) {
  var ball = G.ball;
  if (!ball) return;
  var sy = viewY(ball.y);
  var s = depthScale(ball.y);
  // Bayangan tetap di tanah, bola membesar saat meninggi.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(ball.x, sy + 4, 8 * s, 3 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  var r = (7 + (ball.z || 0) * 0.12) * s;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(ball.x, sy - (ball.z || 0) * 0.8, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawCrowdRender(ctx) {
  crowdDots.forEach(function (d) {
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.arc(d.x, d.y - d.jump, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawParticlesRender(ctx) {
  particles.forEach(function (p) {
    ctx.fillStyle = p.c;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  });
}

function render(ctx) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = G.stadium === 'Malam' ? '#0e2a18' : (G.stadium === 'Senja' ? '#3a2a1a' : '#1d5c33');
  ctx.fillRect(0, 0, W, H);
  drawCrowdRender(ctx);
  drawPitch(ctx);
  drawGoal3D(ctx, true);
  drawGoal3D(ctx, false);
  // Gambar pemain dari jauh ke dekat agar yang dekat menutupi yang jauh.
  var sorted = G.players.slice().sort(function (a, b) { return a.y - b.y; });
  sorted.forEach(function (p) { drawPlayer(ctx, p); });
  drawBall(ctx);
  drawParticlesRender(ctx);
  drawHUD(ctx);
  drawBanner(ctx);
}
