// actions.js — tembak, operan, ganti pemain, charge, dan rebut bola.
function controlledPlayer() { return G.players[G.controlled]; }

function startCharge() {
  var p = controlledPlayer();
  if (!p || !G.ball || G.ball.owner !== p) return;
  G.charging = true; G.charge = 0;
}

function releaseCharge() {
  if (!G.charging) return;
  G.charging = false;
  shootBall(controlledPlayer(), 9 + G.charge * 4);
  G.charge = 0;
}

// Tembakan: power 9-13, makin keras makin tinggi (melambung lalu mendarat).
function shootBall(p, power) {
  if (!p || !G.ball || G.ball.owner !== p) return false;
  var d = DIFFS[G.diff];
  var targetX = p.team === 'B' ? 946 : 14;
  var targetY = 300 + (Math.random() - 0.5) * 120 * (1 + d.shootErr);
  var dx = targetX - p.x, dy = targetY - p.y;
  var len = Math.hypot(dx, dy) || 1;
  G.ball.owner = null; G.ball.free = true;
  G.ball.gkWillSave = undefined;
  G.ball.shotDist = Math.abs(targetX - p.x);
  G.ball.vx = dx / len * power;
  G.ball.vy = dy / len * power;
  // Melambung secukupnya saja (puncak ~25px) agar kiper masih bisa melompat menepis.
  G.ball.vz = power >= 9 ? 2 + power * 0.2 : 0;
  G.ball.x = p.x; G.ball.y = p.y;
  if (G.stats) G.stats[p.team === 'B' ? 'shotsB' : 'shotsR']++;
  kickSound();
  return true;
}

function passBall(p) {
  if (!p || !G.ball || G.ball.owner !== p) return false;
  // Oper ke rekan dengan skor terbaik: maju, dekat, bukan kiper, bukan diri sendiri.
  var best = null, bestScore = -1e9;
  G.players.forEach(function (q, idx) {
    if (q.team !== p.team || q === p || q.role === 'GK') return;
    var fwd = p.team === 'B' ? (q.x - p.x) : (p.x - q.x);
    var dist = Math.hypot(q.x - p.x, q.y - p.y);
    var score = fwd * 1.2 - dist * 0.4;
    if (score > bestScore) { bestScore = score; best = q; }
  });
  if (!best) return false;
  var dx = best.x - p.x, dy = best.y - p.y;
  var len = Math.hypot(dx, dy) || 1;
  G.ball.owner = null; G.ball.free = true;
  G.ball.gkWillSave = undefined;
  G.ball.vx = dx / len * 7; G.ball.vy = dy / len * 7; G.ball.vz = 0;
  kickSound();
  return true;
}

function switchPlayer() {
  // Ganti ke rekan non-kiper terdekat bola.
  var ball = G.ball;
  var best = null, bestDist = 1e9;
  G.players.forEach(function (q, idx) {
    if (q.team !== 'B' || q.role === 'GK') return;
    var d = Math.hypot(q.x - ball.x, q.y - ball.y);
    if (d < bestDist) { bestDist = d; best = idx; }
  });
  if (best !== null) {
    G.controlled = best;
    G.charging = false; G.charge = 0;
  }
}

// Rebut bola: tempel dekat pembawa bola lawan selama tackleTime.
function trySteal(p, carrier) {
  if (G.kickoffTimer > 0) return false;
  var d = DIFFS[G.diff];
  var dist = Math.hypot(p.x - carrier.x, p.y - carrier.y);
  if (dist > d.tackleRange) return false;
  p.pressure = (p.pressure || 0) + 1 / 60;
  if (p.pressure >= d.tackleTime) {
    p.pressure = 0;
    G.ball.owner = p; G.ball.free = false;
    setMessage('Bola direbut! Kejar lagi.', 90);
    return true;
  }
  return false;
}
