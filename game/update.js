// update.js — logika per frame, gol, kick-off, dan akhir pertandingan.
function updateBall(dt) {
  var ball = G.ball;
  if (!ball) return;
  if (ball.owner) {
    ball.x = ball.owner.x;
    ball.y = ball.owner.y;
    ball.z = 0; ball.vx = 0; ball.vy = 0; ball.vz = 0;
    return;
  }
  ball.x += ball.vx; ball.y += ball.vy;
  ball.vx *= 0.985; ball.vy *= 0.985;
  // Bola melambung: naik lalu jatuh karena gravitasi.
  if (ball.z > 0 || ball.vz !== 0) {
    ball.z += ball.vz;
    ball.vz -= 0.35;
    if (ball.z <= 0) { ball.z = 0; ball.vz = 0; }
  }
  // Pantul di tepi lapangan, kecuali di mulut gawang.
  var inMouth = ball.y > GOAL.y0 && ball.y < GOAL.y1;
  if (ball.x < FIELD.x && !inMouth) { ball.x = FIELD.x; ball.vx = Math.abs(ball.vx) * 0.7; }
  if (ball.x > FIELD.x + FIELD.w && !inMouth) { ball.x = FIELD.x + FIELD.w; ball.vx = -Math.abs(ball.vx) * 0.7; }
  if (ball.y < FIELD.y) { ball.y = FIELD.y; ball.vy = Math.abs(ball.vy) * 0.7; }
  if (ball.y > FIELD.y + FIELD.h) { ball.y = FIELD.y + FIELD.h; ball.vy = -Math.abs(ball.vy) * 0.7; }
  // Bola lepas bisa dikuasai pemain yang menyentuhnya — tapi hanya bila
  // bola sudah pelan. Tembakan cepat tidak bisa dikoleksi di tengah jalan.
  if (ball.free) {
    var spd = Math.hypot(ball.vx, ball.vy);
    if (spd < 4) {
      G.players.forEach(function (p) {
        if (p.role === 'GK') return;
        if (Math.hypot(p.x - ball.x, p.y - ball.y) < 22 && (ball.z || 0) < 20) {
          ball.owner = p; ball.free = false;
          ball.vx = 0; ball.vy = 0; ball.vz = 0;
        }
      });
    }
  }
  checkGoal();
}

function checkGoal() {
  // Gol hanya dihitung saat state playing — sekali per gol, tidak berulang.
  if (G.state !== 'playing') return;
  var ball = G.ball;
  if (!ball || ball.owner) return;
  var inMouth = ball.y > GOAL.y0 && ball.y < GOAL.y1;
  if (!inMouth) return;
  if (ball.x < FIELD.x - 4) onGoal('R');
  else if (ball.x > FIELD.x + FIELD.w + 4) onGoal('B');
}

function onGoal(team) {
  if (G.state !== 'playing') return;
  if (team === 'B') G.scoreB++; else G.scoreR++;
  G.lastGoal = team;
  G.state = 'goal';
  G.goalTimer = 144; // 2,4 detik perayaan, jam berhenti
  G.goalMsg = team === 'B' ? 'Gol Biru!' : 'Gol Merah!';
  G.netHit = 84;
  var gx = team === 'B' ? 930 : 30;
  burstConfetti(gx, 300);
  cheerCrowd();
  crowdCheer();
  setMessage('Penonton bersorak!', 150);
}

function kickoff(team) {
  // Kick-off dilindungi 2,2 detik: lawan di luar lingkaran tengah,
  // operan pertama ke belakang ke bek terdekat.
  resetTeams();
  G.kickoffTeam = team;
  G.kickoffTimer = 132;
  G.state = 'playing';
  var spots = formationSpots(team);
  var kicker = G.players.filter(function (p) { return p.team === team; })[4];
  var back = G.players.filter(function (p) { return p.team === team; })[1];
  if (kicker && back) {
    G.ball.owner = kicker; G.ball.free = false;
    // Operan pertama langsung ke belakang.
    G.ball.owner = back; G.ball.free = false;
    G.ball.x = back.x; G.ball.y = back.y;
  }
}

function update(dt) {
  G.frame++;
  if (G.state === 'goal') {
    G.goalTimer--;
    updateParticles();
    updateCrowd();
    if (G.netHit > 0) G.netHit--;
    if (G.goalTimer <= 0) kickoff(G.scoreB + G.scoreR > 0 ? (G.lastGoal === 'B' ? 'R' : 'B') : 'B');
    return;
  }
  if (G.state !== 'playing') return;
  // Jam berjalan mundur; pertandingan berakhir saat jam habis.
  G.time -= dt;
  if (G.time <= 0) { G.time = 0; endMatch(); return; }
  if (G.kickoffTimer > 0) G.kickoffTimer--;
  if (G.messageTimer > 0) G.messageTimer--;
  if (G.netHit > 0) G.netHit--;
  // Charge tembakan mengisi 0-1 dalam 0,9 detik.
  if (G.charging) G.charge = Math.min(1, G.charge + dt / 0.9);
  // Stamina pemain yang dikendalikan.
  var cp = controlledPlayer();
  if (cp) {
    if (cp.sprinting) cp.stamina = Math.max(0, cp.stamina - 0.007);
    else cp.stamina = Math.min(1, cp.stamina + 0.002);
  }
  // Input user untuk pemain yang dikendalikan.
  if (typeof applyInput === 'function') applyInput(dt);
  // AI untuk semua pemain kecuali yang dikendalikan user.
  G.players.forEach(function (p) {
    if (p.role === 'GK') aiGoalkeeper(p, dt);
    else if (p !== cp) aiOutfield(p, dt);
  });
  separatePlayers();
  separatePlayers();
  updateBall(dt);
  updateParticles();
  updateCrowd();
}

function endMatch() {
  G.state = 'ended';
  G.lastGoal = null;
  whistle();
  if (typeof showEndPanel === 'function') showEndPanel();
}
