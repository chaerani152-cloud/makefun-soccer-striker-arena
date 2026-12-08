// config.js — konfigurasi dan state global Striker Arena.
// Pertandingan 5 lawan 5, 2 menit, Biru (kamu) vs Merah (CPU).
var W = 960, H = 600;
var FIELD = { x: 14, y: 14, w: 932, h: 572 };
var GOAL = { y0: 210, y1: 390, depth: 34 };
var MATCH_SECONDS = 120;

// Level kesulitan: Easy paling gampang, Medium seimbang, Hard paling sulit.
// Perbedaan harus terasa jelas: kecepatan lawan, jarak rebut, reaksi kiper.
var DIFFS = {
  Easy: {
    label: 'Mudah',
    cpuSpeed: 0.76, cpuChase: 0.78, cpuDribble: 0.7,
    tackleRange: 34, tackleTime: 0.16,
    gkSpeed: 0.80, gkReact: 0.30, gkErr: 30,
    shootErr: 0.18, passErr: 0.14, gkSave: 0.50
  },
  Medium: {
    label: 'Sedang',
    cpuSpeed: 0.95, cpuChase: 0.95, cpuDribble: 0.9,
    tackleRange: 26, tackleTime: 0.32,
    gkSpeed: 1.0, gkReact: 0.18, gkErr: 16,
    shootErr: 0.10, passErr: 0.08, gkSave: 0.60
  },
  Hard: {
    label: 'Sulit',
    cpuSpeed: 1.09, cpuChase: 1.09, cpuDribble: 1.1,
    tackleRange: 20, tackleTime: 0.55,
    gkSpeed: 1.14, gkReact: 0.10, gkErr: 7,
    shootErr: 0.05, passErr: 0.04, gkSave: 0.70
  }
};

// Nama dan nomor punggung asli Striker Arena.
var BLUE_SQUAD = [
  { name: 'Raka', num: 1, role: 'GK' },
  { name: 'Bimo', num: 4, role: 'DF' },
  { name: 'Damar', num: 5, role: 'DF' },
  { name: 'Fajar', num: 8, role: 'MF' },
  { name: 'Galih', num: 9, role: 'FW' }
];
var RED_SQUAD = [
  { name: 'Vito', num: 1, role: 'GK' },
  { name: 'Reno', num: 3, role: 'DF' },
  { name: 'Saka', num: 6, role: 'MF' },
  { name: 'Tegar', num: 7, role: 'FW' },
  { name: 'Yuda', num: 10, role: 'FW' }
];

// State global permainan.
var G = {
  state: 'menu', // menu | playing | goal | paused | ended
  diff: 'Medium',
  formation: 'Seimbang',
  stadium: 'Senja',
  time: MATCH_SECONDS,
  scoreB: 0, scoreR: 0,
  players: [], ball: null,
  controlled: 4, // indeks pemain Biru yang dikendalikan (Galih)
  kickoffTimer: 0, kickoffTeam: 'B',
  goalTimer: 0, goalMsg: '',
  charge: 0, charging: false,
  muted: false, stats: null,
  frame: 0, message: '', messageTimer: 0
};
