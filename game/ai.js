// ai.js — AI rekan, lawan, dan kiper.
function moveToward(p, tx, ty, speed) {
  var dx = tx - p.x, dy = ty - p.y;
  var len = Math.hypot(dx, dy);
  if (len < 2) return;
  p.x += dx / len * speed;
  p.y += dy / len * speed;
  p.face = Math.atan2(dy, dx);
  p.step += speed * 0.3;
  clampToField(p);
}

function separatePlayers() {
  // Dorong pemain yang menumpuk agar jarak minimal 30px.
  for (var i = 0; i < G.players.length; i++) {
    for (var j = i + 1; j < G.players.length; j++) {
      var a = G.players[i], b = G.players[j];
      var dx = b.x - a.x, dy = b.y - a.y;
      var dist = Math.hypot(dx, dy);
      if (dist > 0.01 && dist < 30) {
        var push = (30 - dist) / 2;
        var nx = dx / dist, ny = dy / dist;
        a.x -= nx * push; a.y -= ny * push;
        b.x += nx * push; b.y += ny * push;
        clampToField(a); clampToField(b);
      }
    }
  }
}

// Kiper: jaga garis gawang, kejar bola lepas, dan bisa melompat menepis
// tembakan melambung (bukan hanya bola rendah).
function aiGoalkeeper(p, dt) {
  var d = DIFFS[G.diff];
  var ball = G.ball;
  var goalX = p.team === 'B' ? 40 : 920;
  var targetY = 300;
  if (ball) {
    // Prediksi tinggi bola saat tiba di garis gawang.
    var arriving = Math.abs(ball.x - goalX) < 120 && Math.abs(ball.vx) > 2;
    if (arriving) {
      // Keputusan tepis sekali per tembakan: kiper kadang salah menebak arah.
      // Tembakan jarak jauh lebih mudah ditepis (kiper punya waktu bereaksi).
      if (ball.gkWillSave === undefined) {
        var shotDist = ball.shotDist || Math.abs(ball.x - goalX);
        var saveChance = d.gkSave + (shotDist > 200 ? 0.3 : 0);
        ball.gkWillSave = Math.random() < Math.min(0.9, saveChance);
      }
      if (!ball.gkWillSave) { p.y += (300 - p.y) * 0.05; return; }
      var t = Math.abs(ball.x - goalX) / Math.abs(ball.vx || 1);
      var predY = ball.y + ball.vy * t;
      // z(t) = z0 + vz*t - 0.175*t^2 (gravitasi 0.35 per frame).
      var predZ = Math.max(0, (ball.z || 0) + (ball.vz || 0) * t - 0.175 * t * t);
      p.jumpZ = Math.min(60, predZ);
      targetY = predY + (Math.random() - 0.5) * d.gkErr;
      if (Math.abs(ball.y - p.y) < 42 + (p.jumpZ || 0) && (ball.z || 0) < 45 + (p.jumpZ || 0)) {
        gkClear(p);
        return;
      }
    } else {
      p.jumpZ = 0;
      targetY = Math.max(GOAL.y0 + 20, Math.min(GOAL.y1 - 20, ball.y * 0.7 + 90));
    }
    if (ball.free && Math.hypot(ball.x - p.x, ball.y - p.y) < 90) {
      moveToward(p, ball.x, ball.y, 3.0 * d.gkSpeed);
      return;
    }
  }
  var dy = targetY - p.y;
  p.y += Math.max(-3 * d.gkSpeed, Math.min(3 * d.gkSpeed, dy));
  p.x = goalX;
  clampToField(p);
}

// Sapuan kiper: operan ke rekan setim yang paling jauh dari penyerang lawan.
// Bukan tendangan liar ke tengah — rekan langsung menguasai bola, siklus
// tembak-tepis-tembak putus dan serangan berbalik arah.
function gkClear(p) {
  var ball = G.ball;
  var teammate = null, bestScore = -1e9;
  G.players.forEach(function (q) {
    if (q.team !== p.team || q.role === 'GK') return;
    var oppDist = 1e9;
    G.players.forEach(function (o) {
      if (o.team === p.team) return;
      oppDist = Math.min(oppDist, Math.hypot(o.x - q.x, o.y - q.y));
    });
    var score = oppDist + Math.abs(q.x - 480) * 0.2;
    if (score > bestScore) { bestScore = score; teammate = q; }
  });
  if (teammate) {
    ball.owner = teammate; ball.free = false;
    ball.gkWillSave = undefined;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.x = teammate.x; ball.y = teammate.y;
  } else {
    ball.owner = null; ball.free = true;
    ball.gkWillSave = undefined;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
  }
  setMessage('Kiper menyelamatkan!', 90);
  if (G.stats) G.stats[p.team === 'B' ? 'savesB' : 'savesR']++;
  kickSound();
}

function aiOutfield(p, dt) {
  var d = DIFFS[G.diff];
  var ball = G.ball;
  if (!ball) return;
  var spots = shiftSpots(p.team, ball.x, ball.y);
  var myIndex = G.players.filter(function (q) { return q.team === p.team; }).indexOf(p);
  var home = spots[myIndex] || { x: p.homeX, y: p.homeY };
  // Pemain terdekat bola mengejar; yang lain kembali ke formasi.
  var nearest = null, best = 1e9;
  G.players.forEach(function (q) {
    if (q.team !== p.team || q.role === 'GK') return;
    var dist = Math.hypot(q.x - ball.x, q.y - ball.y);
    if (dist < best) { best = dist; nearest = q; }
  });
  var speed = 2.6 * (p.team === 'R' ? d.cpuSpeed : 0.92);
  if (ball.owner === p) {
    // Bawa bola ke gawang lawan, tembak bila sudah dekat.
    // Bila ditekan lawan dari dekat, oper ke rekan agar bola tidak mudah direbut.
    var nearestOpp = null, oppDist = 1e9;
    G.players.forEach(function (o) {
      if (o.team === p.team) return;
      var dd = Math.hypot(o.x - p.x, o.y - p.y);
      if (dd < oppDist) { oppDist = dd; nearestOpp = o; }
    });
    if (nearestOpp && oppDist < 60 && Math.random() < 0.1) { passBall(p); return; }
    var gx = p.team === 'B' ? 940 : 20;
    moveToward(p, gx, 300 + (p.y - 300) * 0.3, speed * (p.team === 'R' ? d.cpuDribble : 1));
    var distGoal = Math.abs(gx - p.x);
    // AI menembak hanya bila sudah cukup dekat, dan jarang — supaya
    // pertandingan tidak jadi hujan tembakan.
    if (distGoal < 180 && Math.random() < 0.005) shootBall(p, 10 + Math.random() * 3);
    return;
  }
  if (nearest === p) {
    moveToward(p, ball.x, ball.y, speed * d.cpuChase);
    if (ball.owner && ball.owner.team !== p.team) trySteal(p, ball.owner);
    return;
  }
  if (ball.free) {
    if (Math.hypot(ball.x - p.x, ball.y - p.y) < 140) moveToward(p, ball.x, ball.y, speed);
    else moveToward(p, home.x, home.y, speed * 0.7);
  } else {
    moveToward(p, home.x, home.y, speed * 0.7);
  }
}
