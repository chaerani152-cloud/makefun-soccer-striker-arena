// audio.js — suara sintetis WebAudio, tanpa file suara eksternal.
var AC = null;
function audioCtx() {
  if (G.muted) return null;
  try {
    if (!AC) {
      var Ctor = (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext));
      if (!Ctor) return null;
      AC = new Ctor();
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  } catch (e) { return null; }
}

function blip(freq, dur, type, vol) {
  var ac = audioCtx();
  if (!ac) return;
  try {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.value = vol || 0.08;
    o.connect(g); g.connect(ac.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (dur || 0.12));
    o.stop(ac.currentTime + (dur || 0.12));
  } catch (e) {}
}

function whistle() { blip(2200, 0.25, 'square', 0.05); blip(2200, 0.35, 'square', 0.05); }
function kickSound() { blip(180, 0.08, 'triangle', 0.12); }
function crowdCheer() {
  // Sorakan penonton: beberapa nada naik bertumpuk.
  blip(523, 0.3, 'sine', 0.06);
  blip(659, 0.3, 'sine', 0.05);
  blip(784, 0.4, 'sine', 0.05);
}
