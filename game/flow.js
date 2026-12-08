// flow.js — mulai, jeda, akhir pertandingan.
function resetMatch() {
  G.time = MATCH_SECONDS;
  G.scoreB = 0; G.scoreR = 0;
  G.goalTimer = 0; G.netHit = 0;
  G.stats = { shotsB: 0, shotsR: 0, savesB: 0, savesR: 0 };
  G.message = ''; G.messageTimer = 0;
  resetTeams();
  initCrowd();
  particles = [];
}

function startMatch() {
  resetMatch();
  G.state = 'playing';
  G.kickoffTimer = 132;
  G.kickoffTeam = 'B';
  // Operan pertama kick-off ke bek terdekat.
  var back = G.players.filter(function (p) { return p.team === 'B'; })[1];
  if (back && G.ball) { G.ball.owner = back; G.ball.free = false; }
  whistle();
  setMessage('Pertandingan dimulai! Rebut bola dan cetak gol.', 180);
}

function pauseMatch() {
  if (G.state === 'playing') { G.state = 'paused'; }
  else if (G.state === 'paused') { G.state = 'playing'; }
}

function showEndPanel() {
  var el = null;
  if (typeof document !== 'undefined') el = document.getElementById('endPanel');
  var result = G.scoreB > G.scoreR ? 'MENANG!' : (G.scoreB < G.scoreR ? 'KALAH' : 'SERI');
  var text = result + '  Biru ' + G.scoreB + ' - ' + G.scoreR + ' Merah';
  if (G.stats) {
    text += ' | Tembakan ' + G.stats.shotsB + '-' + G.stats.shotsR;
    text += ' | Penyelamatan ' + G.stats.savesB + '-' + G.stats.savesR;
  }
  if (el) {
    el.style.display = 'block';
    var t = document.getElementById('endText');
    if (t) t.textContent = text;
  }
  G.endText = text;
}
