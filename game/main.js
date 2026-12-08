// main.js — init Striker Arena.
var ctx2d = null;

function initGame() {
  resetMatch();
  G.state = 'menu';
  if (typeof document !== 'undefined') {
    var canvas = document.getElementById('gameCanvas');
    if (canvas) {
      canvas.width = W; canvas.height = H;
      ctx2d = canvas.getContext('2d');
    }
    bindKeyboard();
    bindJoystick();
    bindButtons();
    // Pilihan kesulitan di menu.
    document.querySelectorAll('[data-diff]').forEach(function (el) {
      el.addEventListener('click', function () {
        G.diff = el.getAttribute('data-diff');
        setMessage('Kesulitan: ' + DIFFS[G.diff].label, 120);
      });
    });
    document.querySelectorAll('[data-formation]').forEach(function (el) {
      el.addEventListener('click', function () {
        G.formation = el.getAttribute('data-formation');
      });
    });
    document.querySelectorAll('[data-stadium]').forEach(function (el) {
      el.addEventListener('click', function () {
        G.stadium = el.getAttribute('data-stadium');
      });
    });
    startLoop();
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }
}
