# Latihan TIU CPNS

Web latihan **TIU (Tes Intelegensia Umum) SKD CPNS**, gratis, tanpa login, bisa dibuka di HP, tablet, dan laptop.

## Fitur

- **Soal tak terbatas untuk 22 jenis soal TIU**, dibuat otomatis oleh program, jadi kunci jawabannya dihitung pasti dan setiap latihan soalnya baru.
  - **Verbal:** silogisme, penalaran induktif, analitis (posisi & urutan), analogi kata
  - **Numerik:** berhitung cepat, pecahan & desimal, deret angka, deret angka bentuk tabel (pola baris/kolom, Suku & Nilai, Kolom X–Y, pola kotak), deret huruf, perbandingan kuantitatif, persamaan, soal cerita, perbandingan senilai & tidak senilai, geometri, peluang & kaidah pencacahan, hari/tanggal/jam, penyajian data (tabel, diagram batang, diagram lingkaran), kecukupan data
  - **Figural:** serial gambar, analogi gambar, penalaran matriks, ketidaksamaan
- **Tryout TIU dengan timer** seperti CAT:
  - Penuh: 35 soal, 45 menit
  - Mini: 15 soal
  - Kustom: jumlah soal, waktu, dan kelompok soal bebas diatur
- **Paket Tryout Bersama:** 12 paket 35 soal yang soalnya selalu sama di perangkat mana pun, untuk dikerjakan bareng teman dan membandingkan skor.
- **Anti soal berulang:** soal yang sudah pernah keluar diingat (5.000 terakhir), jadi latihan & tryout berikutnya mengutamakan soal baru dan model soal yang beragam.
- **Bobot nilai sama seperti SKD:** TIU benar +5, salah 0, tidak dijawab 0 (tanpa pengurangan); 35 soal → maksimal 175, passing grade 80.
- **Skor & riwayat:** skor TIU (benar × 5), setara skala 35 soal, grafik perkembangan, dan analisis jenis soal terlemah.
- **Pembahasan langkah demi langkah** di setiap soal, plus **trik cepat** per jenis soal (langkah, jalan pintas, dan jebakan).
- **Format matematika rapi:** pecahan bersusun, pecahan campuran, akar, dan variabel *x*, *y*.
- **Corat-coret di atas soal** (Apple Pencil, stylus, atau jari), cocok untuk iPad.
- Log kesalahan, latihan hitung cepat, kalkulator skor SKD, dan mode gelap.

Semua progres disimpan di **browser perangkat masing-masing** (localStorage), tidak ada server atau akun.

> Soal di sini buatan program untuk latihan, **bukan soal asli BKN**. Untuk aturan resmi (passing grade, jadwal), selalu cek pengumuman di sscasn.bkn.go.id.

## Menjalankan di komputer sendiri

Tanpa instalasi apa pun: buka `index.html` di browser.

Supaya bisa dibuka dari HP/iPad di Wi-Fi yang sama, jalankan server kecil (butuh Python):

```bash
python -m http.server 8000
```

Setelah itu buka `http://<IP-komputer>:8000` di HP. Di Windows cukup klik dua kali `jalankan-server.bat`.

## Deploy ke Vercel

1. Import repo ini di [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other**. Build command dan output directory **dikosongkan** (ini situs statis).
3. Deploy.

## Struktur

```
index.html              halaman (single page, router pakai #hash)
css/style.css           tampilan
js/math.js              format pecahan/akar/variabel
js/gen-*.js             generator soal per kelompok
js/soal-data.js         paket soal tetap
js/trik.js              trik cepat per jenis soal
js/app.js               logika aplikasi (latihan, tryout, riwayat, dll.)
```
