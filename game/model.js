// model.js — pemain, bola, dan formasi Striker Arena.
function makePlayer(team, squad, i, x, y) {
  return {
    team: team, name: squad[i].name, num: squad[i].num, role: squad[i].role,
    x: x, y: y, vx: 0, vy: 0,
    speed: 3.1, stamina: 1, step: 0, face: team === 'B' ? 0 : Math.PI,
    homeX: x, homeY: y
  };
}

function makeBall() {
  return { x: 480, y: 300, z: 0, vz: 0, vx: 0, vy: 0, owner: null, free: true };
}

// Formasi dasar 5v5: kiper, dua bek, satu gelandang, satu penyerang.
function formationSpots(team) {
  if (team === 'B') {
    return [
      { x: 60, y: 300 },
      { x: 220, y: 180 }, { x: 220, y: 420 },
      { x: 380, y: 300 },
      { x: 520, y: 300 }
    ];
  }
  return [
    { x: 900, y: 300 },
    { x: 740, y: 180 }, { x: 740, y: 420 },
    { x: 580, y: 300 },
    { x: 440, y: 300 }
  ];
}

// Formasi bergeser mengikuti bola: tim maju saat menyerang, mundur saat bertahan.
function shiftSpots(team, ballX, ballY) {
  var spots = formationSpots(team);
  var shX = (ballX - 480) * 0.12;
  var shY = (ballY - 300) * 0.08;
  if (G.formation === 'Menyerang') shX += team === 'B' ? 40 : -40;
  if (G.formation === 'Bertahan') shX += team === 'B' ? -40 : 40;
  return spots.map(function (s) {
    return { x: s.x + shX, y: s.y + shY };
  });
}

function resetTeams() {
  // Pemain dikelompokkan per tim: indeks 0-4 Biru, 5-9 Merah,
  // supaya G.controlled = 4 benar-benar Galih (penyerang Biru).
  G.players = [];
  var b = formationSpots('B'), r = formationSpots('R');
  for (var i = 0; i < 5; i++) {
    G.players.push(makePlayer('B', BLUE_SQUAD, i, b[i].x, b[i].y));
  }
  for (var i = 0; i < 5; i++) {
    G.players.push(makePlayer('R', RED_SQUAD, i, r[i].x, r[i].y));
  }
  G.ball = makeBall();
  G.controlled = 4;
}

function clampToField(p) {
  p.x = Math.max(FIELD.x + 6, Math.min(FIELD.x + FIELD.w - 6, p.x));
  p.y = Math.max(FIELD.y + 6, Math.min(FIELD.y + FIELD.h - 6, p.y));
}
