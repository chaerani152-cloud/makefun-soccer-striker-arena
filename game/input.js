// input.js — keyboard, mouse, dan joystick analog 360° di HP.
var keys = {};
var joy = { x: 0, y: 0, active: false };
var mouseTarget = null;

function bindKeyboard() {
  if (typeof document === 'undefined') return;
  document.addEventListener('keydown', function (e) {
    keys[e.key.toLowerCase()] = true;
    if (e.key === ' ') { e.preventDefault(); if (!e.repeat) startCharge(); }
    if (e.key.toLowerCase() === 'x') passBall(controlledPlayer());
    if (e.key === 'Tab' || e.key.toLowerCase() === 'q') { e.preventDefault(); switchPlayer(); }
    if (e.key.toLowerCase() === 'p') pauseMatch();
    if (e.key.toLowerCase() === 'r') startMatch();
    if (e.key === 'Enter' && G.state === 'menu') startMatch();
  });
  document.addEventListener('keyup', function (e) {
    keys[e.key.toLowerCase()] = false;
    if (e.key === ' ') releaseCharge();
  });
}

// Gerakan pemain yang dikendalikan: keyboard atau joystick analog.
function applyInput(dt) {
  var p = controlledPlayer();
  if (!p || G.state !== 'playing') return;
  var mx = 0, my = 0;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;
  if (joy.active) { mx = joy.x; my = joy.y; }
  var len = Math.hypot(mx, my);
  if (len > 0.01) {
    var sprinting = !!keys['shift'];
    var speed = 3.1 * Math.min(1, len);
    if (sprinting && p.stamina > 0.05) speed = 4.3 * Math.min(1, len);
    if (p.stamina < 0.25) speed *= 0.8;
    p.sprinting = sprinting;
    p.x += mx / (len || 1) * speed;
    p.y += my / (len || 1) * speed;
    p.face = Math.atan2(my, mx);
    p.step += speed * 0.3;
    clampToField(p);
  } else {
    p.sprinting = false;
  }
  // Bola mengikuti pemiliknya.
  if (G.ball && G.ball.owner === p) {
    G.ball.x = p.x; G.ball.y = p.y;
  }
}

// Joystick analog: satu tuas bundar, geser ke arah mana pun termasuk diagonal.
function bindJoystick() {
  if (typeof document === 'undefined') return;
  var base = document.getElementById('joyBase');
  var knob = document.getElementById('joyKnob');
  if (!base || !knob) return;
  function setJoy(e) {
    var r = base.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var dx = (e.clientX - cx) / (r.width / 2);
    var dy = (e.clientY - cy) / (r.height / 2);
    var len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    if (len < 0.14) { dx = 0; dy = 0; } // zona mati
    joy.x = dx; joy.y = dy; joy.active = true;
    knob.style.transform = 'translate(' + (dx * 37) + 'px,' + (dy * 37) + 'px)';
  }
  base.addEventListener('pointerdown', function (e) {
    base.setPointerCapture(e.pointerId);
    setJoy(e);
  });
  base.addEventListener('pointermove', function (e) { if (joy.active) setJoy(e); });
  base.addEventListener('pointerup', function () {
    joy.x = 0; joy.y = 0; joy.active = false;
    knob.style.transform = 'translate(0px,0px)';
  });
  base.addEventListener('pointercancel', function () {
    joy.x = 0; joy.y = 0; joy.active = false;
    knob.style.transform = 'translate(0px,0px)';
  });
}

function bindButtons() {
  if (typeof document === 'undefined') return;
  function on(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  }
  on('btnStart', function () { startMatch(); });
  on('btnPause', function () { pauseMatch(); });
  on('btnRestart', function () { startMatch(); });
  on('btnMute', function () {
    G.muted = !G.muted;
    var el = document.getElementById('btnMute');
    if (el) el.textContent = G.muted ? 'Bisu: ON' : 'Bisu: OFF';
  });
  on('btnShoot', function () { startCharge(); setTimeout(releaseCharge, 300); });
  on('btnPass', function () { passBall(controlledPlayer()); });
  on('btnSwitch', function () { switchPlayer(); });
  var canvas = document.getElementById('gameCanvas');
  if (canvas) {
    canvas.addEventListener('click', function (e) {
      // Klik mouse: tembak ke arah kursor.
      var p = controlledPlayer();
      if (p && G.ball && G.ball.owner === p) {
        var r = canvas.getBoundingClientRect();
        var tx = (e.clientX - r.left) * (W / r.width);
        var ty = (e.clientY - r.top) * (H / r.height);
        var dx = tx - p.x, dy = ty - p.y;
        var len = Math.hypot(dx, dy) || 1;
        G.ball.owner = null; G.ball.free = true;
        G.ball.vx = dx / len * 11; G.ball.vy = dy / len * 11; G.ball.vz = 3;
        kickSound();
      }
    });
  }
}
