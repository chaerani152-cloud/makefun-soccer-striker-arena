// loop.js — loop utama 60fps.
var lastTs = 0;
var rafId = 0;

function frame(ts) {
  var dt = 1 / 60;
  if (lastTs) dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;
  update(dt);
  if (typeof ctx2d !== 'undefined' && ctx2d) render(ctx2d);
  if (G.state !== 'ended' || true) {
    rafId = requestAnimationFrame(frame);
  }
}

function startLoop() {
  lastTs = 0;
  if (typeof requestAnimationFrame === 'function') {
    rafId = requestAnimationFrame(frame);
  }
}
