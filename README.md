[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/chaerani152-cloud/makefun-soccer-striker-arena/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/chaerani152-cloud/makefun-soccer-striker-arena/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
Bounty: https://make.fun/bounty/best-soccer-game-20261207-1600

# ⚽ Striker Arena — Make the best soccer game (make.fun)

## Bounty
- **Nama:** Make the best soccer game
- **Hadiah:** 100 USDC — 50 tempat berbayar
  - 1st $20 · 2nd $11 · 3rd $7 · 4th $5 · 5th $3 · 6th–14th $2 · 15th–50th $1
- **Penutupan:** Selasa, 8 Desember 2026, 23.00 WIB (16.00 UTC)
- **Halaman bounty:** https://make.fun/bounty/best-soccer-game-20261207-1600
- **Escrow:** $100 USDC terkunci di Solana sejak 6 Des 2026, 16.06 UTC
  (akun escrow `4pXsTpuh7AueqEsZn6yJBtaMzU9paY1uibi81XxepgJa`)

## Status submit (jujur, per 8 Des 2026 ~18.00 WIB)
| Syarat | Status |
|---|---|
| Game lengkap: lapangan, 2 gawang, 2 tim, bola, scoreboard, jam, pertandingan bisa berakhir | ✅ Siap |
| Main offline, tanpa network, keyboard + mouse (+ sentuh di HP) | ✅ Siap |
| `vendor/makefun-game.ts` resmi kit, tanpa diubah | ✅ Siap (sha256 `dc671875…`, 56.282 byte) |
| `main.ts` kit resmi, tanpa diubah | ✅ Siap (sha256 `a49a31dd…`, 9.972 byte) |
| Source dipecah per fungsi (kriteria juri 5) | ✅ Siap — 14 file di `game/` (lihat bawah) |
| `main.ts` menulis `dossier.json` | ✅ Lolos uji di /tmp dengan 3 PNG fixture (bukan screenshot submit); di folder ini masih gagal karena `screenshots/` belum berisi gambar asli |
| Screenshot asli 3–4 buah | ❌ **Belum ada** — harus diambil dari play-test Chrome desktop (lihat `screenshots/README.md`) |
| Transkrip agen resmi (bundle kit) | ❌ **Belum ada** — `bundle` kit menolak karena folder ini bukan git repo; lihat `TEST_LOG.md` bagian 9 |
| Repo GitHub publik | ❌ **Belum dibuat** — folder ini hanya struktur siap-unggah, belum di-commit/push |
| Lisensi OSI | ✅ MIT (`LICENSE`) |

**Belum di-submit.** Tidak ada pengiriman, pendaftaran, login, atau koneksi
wallet yang dilakukan saat menyiapkan folder ini.

## Game: Striker Arena
Pertandingan sepak bola 5 lawan 5, kamera miring ±85° ala siaran TV
(pseudo-3D: sisi jauh terkompresi, sisi dekat meregang), Canvas 2D.
Pemain digambar tegak berdiri dengan kepala, badan, lengan, dan kaki
berayun — lebih besar dan natural daripada tampilan atas. Jaring gawang
digambar sebagai kotak jaring 3D yang jelas dan bergetar saat gol.
Kamu tim **Biru** (menyerang ke gawang kanan), lawan **Merah (CPU)**.
Durasi 2 menit. Kesulitan Mudah / Sedang / Sulit (kecepatan, agresivitas,
dan kemampuan kiper CPU makin kuat dari Mudah ke Sulit).

- **Pemain bernama:** Biru — Raka (GK), Bimo, Damar, Fajar, Galih; Merah —
  Vito (GK), Reno, Saka, Tegar, Yuda. Nama dan nomor punggung digambar di
  lapangan; peran GK/DF/MF ditandai.
- **Kontrol:** pemain yang dikendalikan ditandai cincin kuning; kontrol
  otomatis pindah ke pemain Biru terdekat bola, atau manual dengan Tab/Q
  (atau tombol GANTI di HP).
- **Fitur:** kiper AI yang bisa melompat menepis tembakan melambung
  dan menyapu bola ke sayap (bukan ke tengah), operan (X), tembakan charge
  (tahan Spasi makin lama makin keras dan tinggi, lepas untuk menembak),
  tembakan klik mouse ke arah kursor, sprint (Shift), perebutan bola,
  gol + konfeti + selebrasi 2 detik, kick-off ulang oleh tim yang
  kebobolan dengan perlindungan 2,2 detik tanpa tekel dan operan pertama
  ke belakang ke bek terdekat, jeda (P), mulai ulang (R), bunyi WebAudio (tendangan, gol,
  peluit — dibuat oleh kode, tanpa file suara), rekor selisih gol terbaik
  (localStorage), papan skor & jam live, panel akhir dengan statistik
  tembakan dan tombol Main Lagi.
- **Stamina (kriteria juri 2):** sprint (Shift) menguras stamina; pemain
  lelah (stamina < 25%) bergerak 20% lebih lambat dan tidak bisa sprint
  sampai pulih. Jalan biasa memulihkan stamina. Bar stamina
  hijau–kuning–merah di bawah pemain yang dikendalikan + label
  "Stamina: %" di bawah lapangan. Lari cepat AI juga menguras stamina,
  jadi pressing terus-menerus ada harganya — menyusun serangan dengan
  operan lebih menguntungkan daripada mengejar bola terus.
- **Tembakan meninggi (kriteria juri 3):** tembakan keras (power ≥ 9)
  membuat bola naik lalu jatuh kembali (gravitasi), bola membesar saat
  meninggi, bayangannya tetap di lapangan. Aturan gol tidak berubah —
  operan tidak meninggi.
- **Penonton (kriteria juri 3):** 116 titik warna-warni di tribun tepi
  atas dan bawah lapangan. Saat gol mereka melompat dan warnanya berubah,
  plus pesan "Penonton bersorak!" di bar pesan.
- **Sentuh (HP):** joystick analog 360 derajat (geser ke arah mana pun,
  termasuk diagonal; geser sedikit = jalan pelan) + tombol TEMBAK
  (tahan = charge), OPER, GANTI. Muncul otomatis di layar sentuh / layar
  kecil.
- **Teknologi:** HTML/CSS/JS standar, tanpa framework, tanpa CDN, tanpa
  library, tanpa gambar/file eksternal, tanpa network request. Semua
  gambar dan bunyi dibuat oleh kode di file-file `game/` ini sendiri.

## Struktur kode (kriteria juri 5)
Sejak 8 Des 2026 ~18.00 WIB, JS yang tadinya inline satu file di
`game/index.html` sudah dipecah menjadi 14 file, satu tugas jelas per
file, dimuat berurutan oleh `game/index.html` (script klasik, bukan
modul — supaya tetap jalan langsung dari file tanpa build step):

| File | Isi |
|---|---|
| `game/config.js` | Konfigurasi, konstanta, state global, utilitas |
| `game/audio.js` | Audio WebAudio buatan sendiri |
| `game/model.js` | Model pemain & bola + stamina, nama pemain |
| `game/crowd.js` | Penonton (tribun) |
| `game/particles.js` | Partikel (konfeti gol) |
| `game/hud.js` | HUD (skor, jam, pesan, banner) |
| `game/actions.js` | Aksi bola: tembak, operan, ganti pemain, tembakan charge |
| `game/ai.js` | AI (rekan, lawan, kiper) + pemisah pemain |
| `game/update.js` | Logika per-frame (update, gol, akhir) |
| `game/render.js` | Gambar (lapangan, penonton, pemain, bola) |
| `game/loop.js` | Loop utama |
| `game/flow.js` | Alur permainan (mulai, jeda, akhir) |
| `game/input.js` | Input keyboard + mouse + sentuh & tombol |
| `game/main.js` | Init |
| `game/index.html` | Halaman game (HTML + CSS + 14 tag `<script src>`) |

`game.html` di root folder adalah salinan satu-file **lama** (sebelum
pemecahan) — bukan game submit; game submit adalah `game/index.html` +
14 file JS di atas. `dossier.json` di root adalah manifest **lama** dari
validator lokal, BUKAN dossier kit — jangan dipakai sebagai dossier
submit; dossier resmi hanya ditulis `node main.ts` ke folder output.

## Struktur folder (siap-unggah ke GitHub)

| File | Keterangan |
|---|---|
| `main.ts` | Program kit resmi (Node 22): menyalin `game/` + `screenshots/` ke output dan menulis `dossier.json` via `buildDossier`. Tanpa diubah. |
| `LICENSE` | MIT (OSI-approved). |
| `README.md` | File ini. |
| `game/` | Game yang bisa dimainkan (`index.html` + 14 file JS). |
| `game.html` | Salinan satu-file lama (pra-pemecahan), bukan bagian submit. |
| `screenshots/` | Hanya `README.md` penjelasan — screenshot asli 3–4 buah belum ada; hapus README.md dari folder ini sebelum submit. |
| `vendor/makefun-game.ts` | File kit resmi, tanpa diubah. |
| `TEST_LOG.md` | Perintah uji dan hasil jujur (termasuk pemecahan file & status transkrip). |
| `TRANSCRIPT.md` | Ringkasan kerja lokal — diberi label jelas BUKAN transkrip resmi make.fun. |
| `dossier.json` | Manifest lama validator lokal, BUKAN dossier kit. |

## Cara main
| Input | Aksi |
|---|---|
| W A S D / panah | Gerakkan pemain (cincin kuning) |
| Shift | Sprint (menguras stamina; pemain lelah lebih lambat) |
| Spasi (tahan, lalu lepas) | Isi daya tembakan, lepas untuk menembak ke gawang lawan |
| X | Oper ke teman setim |
| Klik mouse di lapangan | Tembak ke arah kursor |
| Tab / Q | Ganti pemain yang dikendalikan |
| P | Jeda / lanjut |
| R | Mulai ulang pertandingan |
| Enter (di menu) | Mulai pertandingan |
| Joystick + TEMBAK / OPER / GANTI (HP) | Kontrol sentuh analog 360° |

## Cara menjalankan offline
1. Buka folder ini di komputer.
2. Double-click `game/index.html` — game terbuka di browser desktop (Chrome disarankan).
3. Pilih kesulitan, klik **MULAI PERTANDINGAN**.
4. Tidak butuh internet, server, atau instalasi apa pun.

## Cara validasi lokal
```sh
cd ~/workspace/makefun_submissions/soccer_game
for f in game/*.js; do node --check "$f"; done   # sintaks 14 file JS
node /tmp/test_soccer_split.js                    # harness: 21 cek simulasi + fitur
MAKEFUN_OUTPUT_DIR=out node main.ts              # tulis out/dossier.json (butuh screenshot asli di screenshots/)
```
Catatan: `node main.ts` akan menolak selama `screenshots/` belum berisi
3–4 PNG/JPEG asli (dan menolak `screenshots/README.md` karena bukan
gambar — pindahkan/hapus file itu dari folder screenshots/ sebelum
menjalankan).

## Yang masih kurang sebelum submit
1. **Screenshot asli 3–4 buah** dari play-test Chrome desktop
   (`1-start.jpg`, `2-play.jpg`, `3-end.jpg`, `4-goal.jpg`; maks 256 KiB,
   sisi panjang maks 1280 px, sisi pendek min 480 px) — lihat
   `screenshots/README.md`.
2. **Transkrip resmi (bundle kit)** — `node cli/makefun.mjs bundle`
   menolak karena folder ini bukan git repo; session yang membangun game
   ada (lihat `TEST_LOG.md` bagian 9), tapi bundle baru bisa dibuat
   setelah repo GitHub dibuat dan pekerjaan dicatat di dalam clone repo
   itu. Jangan buat bundle dari ringkasan — itu transkrip palsu dan
   didiskualifikasi.
3. **Repo GitHub publik** milik akun GitHub user, dibuat setelah kompetisi
   dibuka, berisi folder ini (tanpa `game.html` lama dan tanpa
   `dossier.json` lama bila memungkinkan), lalu submit via make.fun
   sebelum **Selasa, 8 Desember 2026, 23.00 WIB**.
4. Batas submit: maks. 10 submit/hari, 20 total; submit terakhir sebelum
   deadline adalah entri final (kecuali memilih entri final lebih awal).
5. **Perhatian:** folder ini BUKAN entri yang sudah disubmit — tidak ada
   pengiriman, pendaftaran, atau koneksi wallet yang dilakukan saat
   membuatnya. Klaim hadiah (bila menang) butuh wallet Solana sendiri,
   dan entri ditandatangani wallet di browser/aplikasi wallet user
   (browser cloud tidak punya wallet Solana).

## Lisensi
Karya orisinal untuk bounty ini. Semua nama, gambar, dan bunyi dibuat oleh
kode di `game/`; tidak menyalin aset atau kode game komersial. Lisensi MIT.
