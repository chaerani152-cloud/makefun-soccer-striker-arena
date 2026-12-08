// hud.js — scoreboard, jam, pesan, dan statistik.
function fmtClock(sec) {
  var s = Math.max(0, Math.ceil(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function setMessage(text, frames) {
  G.message = text;
  G.messageTimer = frames || 120;
}

function drawHUD(ctx) {
  ctx.fillStyle = '#0b1f14';
  ctx.fillRect(0, 0, W, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BIRU ' + G.scoreB + ' - ' + G.scoreR + ' MERAH', W / 2, 24);
  ctx.textAlign = 'left';
  ctx.fillText(fmtClock(G.time), 16, 24);
  ctx.textAlign = 'right';
  ctx.fillText(DIFFS[G.diff].label + ' • ' + G.formation, W - 16, 24);
  ctx.textAlign = 'center';
  // Bar stamina pemain yang dikendalikan.
  var p = G.players[G.controlled];
  if (p) {
    ctx.fillStyle = '#123524';
    ctx.fillRect(W / 2 - 60, 38, 120, 8);
    ctx.fillStyle = p.stamina > 0.5 ? '#7be495' : (p.stamina > 0.25 ? '#ffd23f' : '#ff8a7a');
    ctx.fillRect(W / 2 - 60, 38, 120 * p.stamina, 8);
  }
}

function drawBanner(ctx) {
  if (G.goalTimer > 0) {
    ctx.fillStyle = 'rgba(255,210,63,0.92)';
    ctx.fillRect(W / 2 - 110, 90, 220, 46);
    ctx.fillStyle = '#123524';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GOL!', W / 2, 122);
  }
  if (G.messageTimer > 0) {
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.fillText(G.message, W / 2, H - 24);
  }
  if (G.charging) {
    ctx.fillStyle = '#123524';
    ctx.fillRect(W / 2 - 60, 52, 120, 8);
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(W / 2 - 60, 52, 120 * G.charge, 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px sans-serif';
    ctx.fillText('CHARGE', W / 2, 50);
  }
}
