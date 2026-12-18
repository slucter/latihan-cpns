/* Bank soal latihan TIU
   Format: { kat, sub, t: teks soal (HTML), o: [opsi], k: "A".."E", b: pembahasan (HTML), fig: opsi berupa gambar? } */

const PK_OPSI = ["P &gt; Q", "P &lt; Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan"];
const PK_INFO = `<p class="small muted">Pilih: A. P &gt; Q · B. P &lt; Q · C. P = Q · D. tidak dapat ditentukan</p>`;
const F = FIG;

const SOAL_SETS = [
  {
    id: "set01",
    nama: "TIU Set 01 — Campuran",
    desk: "30 soal: verbal (1–9), numerik (10–26), figural (27–30). Pola mirip SKD.",
    menit: 30,
    soal: [
      // ================= VERBAL =================
      {
        kat: "verbal", sub: "Silogisme",
        t: `<p>Semua pegawai bagian data mengikuti pelatihan analisis data. Sebagian peserta pelatihan analisis data adalah lulusan SMA.</p><p>Kesimpulan yang tepat adalah …</p>`,
        o: ["Sebagian pegawai bagian data adalah lulusan SMA", "Semua lulusan SMA adalah pegawai bagian data", "Sebagian peserta pelatihan analisis data adalah pegawai bagian data", "Semua peserta pelatihan analisis data adalah pegawai bagian data", "Tidak ada pegawai bagian data yang lulusan SMA"],
        k: "C",
        b: `<p>"Semua pegawai bagian data ⊂ peserta pelatihan" boleh dibalik menjadi "<b>sebagian</b> peserta pelatihan adalah pegawai bagian data".</p><p>❌ A adalah jebakan: lulusan SMA hanya <i>sebagian</i> peserta, bisa saja bukan pegawai bagian data. Pola <b>semua + sebagian</b> di tengah = tidak bisa menghubungkan ujung-ujungnya.</p>`
      },
      {
        kat: "verbal", sub: "Silogisme",
        t: `<p>Jika hujan turun, jalan licin. Jika jalan licin, banyak terjadi kecelakaan. Hari ini tidak banyak terjadi kecelakaan.</p><p>Kesimpulan yang tepat adalah …</p>`,
        o: ["Hari ini hujan turun", "Hari ini jalan licin", "Hari ini hujan, tetapi jalan tidak licin", "Hari ini tidak hujan", "Tidak dapat ditarik kesimpulan"],
        k: "D",
        b: `<p>p = hujan, q = licin, r = kecelakaan. p → q → r ⇒ p → r. Diketahui ~r ⇒ <b>~p</b> (modus tollens) = tidak hujan.</p><p>(Jalan tidak licin juga benar, tapi tidak ada di opsi.)</p>`
      },
      {
        kat: "verbal", sub: "Silogisme (negasi)",
        t: `<p>Negasi dari pernyataan <i>"Semua dokumen sudah diarsipkan dan surat undangan sudah dikirim"</i> adalah …</p>`,
        o: ["Semua dokumen belum diarsipkan dan surat undangan belum dikirim", "Ada dokumen yang belum diarsipkan atau surat undangan belum dikirim", "Ada dokumen yang belum diarsipkan dan surat undangan belum dikirim", "Semua dokumen belum diarsipkan atau surat undangan belum dikirim", "Tidak ada dokumen yang diarsipkan atau surat undangan sudah dikirim"],
        k: "B",
        b: `<p>Negasi (p <b>dan</b> q) = ~p <b>atau</b> ~q. Negasi "semua dokumen sudah" = "<b>ada</b> dokumen yang belum".</p><p>Coret opsi yang pakai "dan" (A, C) dan "semua … belum" (D).</p>`
      },
      {
        kat: "verbal", sub: "Silogisme",
        t: `<p>Tidak ada petani yang malas. Sebagian warga desa adalah petani.</p><p>Kesimpulan yang tepat adalah …</p>`,
        o: ["Semua warga desa tidak malas", "Sebagian warga desa malas", "Tidak ada warga desa yang malas", "Sebagian petani bukan warga desa", "Sebagian warga desa tidak malas"],
        k: "E",
        b: `<p>Pola: Tidak ada A yang B + Sebagian C adalah A ⇒ <b>Sebagian C bukan B</b>.</p><p>❌ A/C terlalu luas: warga desa yang bukan petani tidak diketahui sifatnya.</p>`
      },
      {
        kat: "verbal", sub: "Penalaran induktif",
        t: `<p>Dalam tiga musim tanam terakhir di Kabupaten X, desa yang memakai benih padi varietas unggul rata-rata mengalami kenaikan hasil panen 20%, sedangkan desa yang tidak memakainya hanya naik 3%.</p><p>Kesimpulan yang paling tepat adalah …</p>`,
        o: ["Benih varietas unggul pasti menaikkan hasil panen di seluruh Indonesia", "Penggunaan benih varietas unggul kemungkinan berkontribusi pada kenaikan hasil panen di Kabupaten X", "Desa yang tidak memakai benih unggul mengalami gagal panen", "Benih varietas unggul lebih mahal daripada benih biasa", "Pemerintah harus mewajibkan semua petani memakai benih unggul"],
        k: "B",
        b: `<p>Data hanya Kabupaten X dan 3 musim, jadi kesimpulan harus terbatas dan memakai kata "kemungkinan".</p><p>A ("pasti", "seluruh Indonesia") melampaui data. C, D tidak ada di data. E itu saran, bukan kesimpulan.</p>`
      },
      {
        kat: "verbal", sub: "Penalaran induktif",
        t: `<p><i>"Sejak aplikasi e-office diterapkan, rata-rata waktu proses surat turun dari 5 hari menjadi 2 hari. Jadi, aplikasi e-office adalah penyebab turunnya waktu proses surat."</i></p><p>Pernyataan yang paling <b>memperlemah</b> argumen tersebut adalah …</p>`,
        o: ["Pegawai menyukai tampilan aplikasi e-office", "Aplikasi e-office juga dipakai di kementerian lain", "Pada periode yang sama, jumlah surat masuk turun hampir separuh akibat kebijakan pembatasan surat fisik", "Biaya pengadaan aplikasi e-office cukup besar", "Sebelum e-office diterapkan, waktu proses surat kadang mencapai 6 hari"],
        k: "C",
        b: `<p>Memperlemah = tunjukkan <b>penyebab lain</b>. Surat masuk turun separuh, jadi wajar prosesnya lebih cepat walau tanpa e-office.</p>`
      },
      {
        kat: "verbal", sub: "Analitis",
        t: `<p>Lima pegawai (Ani, Budi, Citra, Dedi, Eka) duduk berjajar di kursi nomor 1–5 dari kiri ke kanan.</p><ul><li>Citra duduk di kursi tengah.</li><li>Ani duduk tepat di sebelah kiri Citra.</li><li>Eka tidak duduk di ujung.</li><li>Budi tidak duduk bersebelahan dengan Ani.</li></ul><p>Siapa yang duduk di kursi paling kanan?</p>`,
        o: ["Ani", "Citra", "Dedi", "Eka", "Budi"],
        k: "E",
        b: `<p>Citra = 3, Ani = 2. Eka tidak di ujung → tinggal kursi 4. Kursi 1 & 5 untuk Budi & Dedi; kursi 1 bersebelahan dengan Ani → Budi = <b>5</b>.</p><pre class="teks">[Dedi][Ani][Citra][Eka][Budi]</pre>`
      },
      {
        kat: "verbal", sub: "Analitis",
        t: `<p>Dalam lomba lari: Rina lebih cepat dari Sari. Tono lebih lambat dari Sari, tetapi lebih cepat dari Umi. Vina lebih cepat dari Rina.</p><p>Siapa yang finis di urutan ketiga?</p>`,
        o: ["Rina", "Tono", "Sari", "Vina", "Umi"],
        k: "C",
        b: `<p>Rantai: Vina &gt; Rina &gt; Sari &gt; Tono &gt; Umi → ke-3 = <b>Sari</b>.</p>`
      },
      {
        kat: "verbal", sub: "Analogi (cadangan)",
        t: `<p>PETANI : CANGKUL = PENJAHIT : …</p>`,
        o: ["Kain", "Benang", "Baju", "Jarum", "Butik"],
        k: "D",
        b: `<p>Kalimat penghubung: "Petani bekerja <b>menggunakan alat</b> cangkul" → penjahit menggunakan <b>jarum</b>. Kain/benang = bahan, bukan alat.</p>`
      },

      // ================= NUMERIK =================
      {
        kat: "numerik", sub: "Berhitung",
        t: `<p>25% × 480 + 0,125 × 640 − 3/8 × 96 = …</p>`,
        o: ["156", "164", "172", "180", "196"], k: "B",
        b: `<p>25% × 480 = 120 · 0,125 × 640 = 640 ÷ 8 = 80 · 3/8 × 96 = 36 → 120 + 80 − 36 = <b>164</b>.</p>`
      },
      {
        kat: "numerik", sub: "Berhitung",
        t: `<p>65² − 35² = …</p>`,
        o: ["2.500", "2.800", "3.000", "3.200", "3.600"], k: "C",
        b: `<p>a² − b² = (a + b)(a − b) = 100 × 30 = <b>3.000</b>. Tidak perlu menghitung 65².</p>`
      },
      {
        kat: "numerik", sub: "Berhitung",
        t: `<p>98 × 97 = …</p>`,
        o: ["9.406", "9.506", "9.516", "9.606", "9.496"], k: "B",
        b: `<p>Dekat 100: 98 kurang 2, 97 kurang 3 → 98 − 3 = 95 | 2 × 3 = 06 → <b>9.506</b>.</p><p>Cek satuan: 8 × 7 = 56 → akhiran 6.</p>`
      },
      {
        kat: "numerik", sub: "Berhitung",
        t: `<p>√0,0144 + (1,2)² = …</p>`,
        o: ["1,56", "1,32", "2,64", "0,156", "15,6"], k: "A",
        b: `<p>√0,0144 = 0,12 (√144 = 12; 4 desimal → 2 desimal). 1,2² = 1,44 → <b>1,56</b>.</p>`
      },
      {
        kat: "numerik", sub: "Deret",
        t: `<p>3, 5, 9, 15, 23, …</p>`,
        o: ["31", "32", "33", "35", "37"], k: "C",
        b: `<p>Selisih +2, +4, +6, +8 → berikutnya +10 → <b>33</b>.</p>`
      },
      {
        kat: "numerik", sub: "Deret",
        t: `<p>2, 10, 4, 15, 8, 20, 16, …</p>`,
        o: ["32", "22", "30", "25", "24"], k: "D",
        b: `<p>Deret loncat. Suku ganjil: 2, 4, 8, 16 (×2). Suku genap: 10, 15, 20, <b>25</b> (+5). Yang ditanya suku ke-8 (genap).</p>`
      },
      {
        kat: "numerik", sub: "Deret",
        t: `<p>1, 3, 7, 15, 31, …</p>`,
        o: ["62", "64", "47", "61", "63"], k: "E",
        b: `<p>Pola ×2 + 1: 31 × 2 + 1 = <b>63</b>.</p>`
      },
      {
        kat: "numerik", sub: "Deret huruf",
        t: `<p>A, C, F, J, O, …</p>`,
        o: ["S", "T", "U", "V", "W"], k: "C",
        b: `<p>A1, C3, F6, J10, O15 → selisih +2, +3, +4, +5 → +6 → 21 = <b>U</b>.</p>`
      },
      {
        kat: "numerik", sub: "Perbandingan kuantitatif",
        t: `<p>P = 15% dari 60<br>Q = 60% dari 15</p>${PK_INFO}`,
        o: PK_OPSI, k: "C",
        b: `<p>a% dari b = b% dari a → keduanya <b>9</b>. P = Q.</p>`
      },
      {
        kat: "numerik", sub: "Perbandingan kuantitatif",
        t: `<p>x² = 49<br>P = x<br>Q = 7</p>${PK_INFO}`,
        o: PK_OPSI, k: "D",
        b: `<p>x bisa 7 atau −7 → P bisa = Q atau &lt; Q → <b>tidak dapat ditentukan</b>.</p>`
      },
      {
        kat: "numerik", sub: "Perbandingan kuantitatif",
        t: `<p>P = 7/9<br>Q = 8/11</p>${PK_INFO}`,
        o: PK_OPSI, k: "A",
        b: `<p>Kali silang: 7 × 11 = 77 vs 8 × 9 = 72 → <b>P &gt; Q</b>.</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (kecepatan)",
        t: `<p>Jarak kota A–B 230 km. Andi berangkat dari A menuju B pukul 07.00 dengan kecepatan 60 km/jam. Budi berangkat dari B menuju A pukul 07.30 dengan kecepatan 40 km/jam. Mereka berpapasan pukul …</p>`,
        o: ["09.00", "09.18", "09.30", "09.45", "10.00"], k: "C",
        b: `<p>07.00–07.30 Andi sudah menempuh 30 km → sisa 200 km. Lalu 200 ÷ (60 + 40) = 2 jam → <b>09.30</b>.</p><p>Cek: Andi 2,5 × 60 = 150; Budi 2 × 40 = 80; total 230 ✓</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (pekerjaan)",
        t: `<p>Ani dapat menyelesaikan pengarsipan dokumen dalam 6 hari, sedangkan Beni dalam 12 hari. Jika dikerjakan bersama, pekerjaan selesai dalam … hari.</p>`,
        o: ["3", "4", "5", "8", "9"], k: "B",
        b: `<p>T = (6 × 12) ÷ (6 + 12) = 72 ÷ 18 = <b>4 hari</b>.</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (diskon)",
        t: `<p>Harga sebuah printer Rp400.000 mendapat diskon 25% lalu diskon lagi 10%. Harga yang dibayar adalah …</p>`,
        o: ["Rp260.000", "Rp265.000", "Rp270.000", "Rp280.000", "Rp300.000"], k: "C",
        b: `<p>400.000 × 0,75 = 300.000 → × 0,9 = <b>270.000</b>.</p><p>Diskon total 25 + 10 − 2,5 = 32,5%, bukan 35%.</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (rata-rata)",
        t: `<p>Rata-rata nilai 8 pegawai adalah 75. Setelah 2 pegawai baru bergabung, rata-rata menjadi 78. Rata-rata nilai 2 pegawai baru adalah …</p>`,
        o: ["84", "86", "88", "90", "92"], k: "D",
        b: `<p>Total lama 600, total baru 10 × 78 = 780 → 2 pegawai baru = 180 → rata-rata <b>90</b>.</p><p>Trik: rata-rata naik 3 × 10 orang = +30 → (75 + 75 + 30) ÷ 2 = 90.</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (KPK)",
        t: `<p>Lampu A berkedip tiap 6 detik, lampu B tiap 8 detik, lampu C tiap 10 detik. Ketiganya berkedip bersamaan pukul 08.00.00. Mereka akan berkedip bersamaan lagi pukul …</p>`,
        o: ["08.01.00", "08.01.20", "08.02.00", "08.04.00", "08.08.00"], k: "C",
        b: `<p>KPK(6, 8, 10) = 2³ × 3 × 5 = 120 detik = 2 menit → <b>08.02.00</b>.</p>`
      },
      {
        kat: "numerik", sub: "Soal cerita (perbandingan)",
        t: `<p>Perbandingan uang Dina dan Eko adalah 3 : 5. Selisih uang mereka Rp60.000. Jumlah uang mereka adalah …</p>`,
        o: ["Rp300.000", "Rp240.000", "Rp180.000", "Rp480.000", "Rp200.000"], k: "B",
        b: `<p>Selisih 2 bagian = 60.000 → 1 bagian = 30.000 → total 8 bagian = <b>240.000</b>.</p>`
      },

      // ================= FIGURAL =================
      {
        kat: "figural", sub: "Penalaran matriks", fig: true,
        t: `<p>Gambar yang tepat untuk mengisi tanda tanya adalah …</p>` +
          F.matrix([F.S("circle"), F.S("triangle"), F.S("square"), F.S("triangle"), F.S("square"), F.S("circle"), F.S("square"), F.S("circle"), null]),
        o: [F.opt(F.S("circle")), F.opt(F.S("square")), F.opt(F.S("triangle")), F.opt(F.S("diamond")), F.opt(F.S("circle", { fill: true }))],
        k: "C",
        b: `<p>Latin square: tiap baris & kolom berisi lingkaran, segitiga, persegi masing-masing sekali. Baris 3 sudah ada persegi & lingkaran → <b>segitiga</b>.</p>`
      },
      {
        kat: "figural", sub: "Serial", fig: true,
        t: `<p>Gambar selanjutnya adalah …</p>` + F.row([F.A(0), F.A(45), F.A(90), F.A(135), null]),
        o: [F.opt(F.A(270)), F.opt(F.A(225)), F.opt(F.A(0)), F.opt(F.A(315)), F.opt(F.A(180))],
        k: "E",
        b: `<p>Panah berputar 45° searah jarum jam tiap langkah → setelah kanan-bawah adalah <b>bawah</b>.</p>`
      },
      {
        kat: "figural", sub: "Analogi", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.analogy(F.S("triangle"), F.S("triangle", { rot: 180 }), F.S("triangle", { rot: 270 })),
        o: [F.opt(F.S("triangle", { rot: 270 })), F.opt(F.S("triangle")), F.opt(F.S("triangle", { rot: 180 })), F.opt(F.S("triangle", { rot: 90 })), F.opt(F.S("diamond"))],
        k: "D",
        b: `<p>Gambar 1 → 2 diputar 180°. Segitiga menghadap kiri diputar 180° → <b>menghadap kanan</b>.</p>`
      },
      {
        kat: "figural", sub: "Penalaran matriks", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.matrix([F.D(2), F.D(3), F.D(5), F.D(1), F.D(4), F.D(5), F.D(3), F.D(1), null], 84),
        o: [F.opt(F.D(2), 70), F.opt(F.D(3), 70), F.opt(F.D(4), 70), F.opt(F.D(5), 70), F.opt(F.D(6), 70)],
        k: "C",
        b: `<p>Kolom 3 = kolom 1 + kolom 2. Baris 1: 2 + 3 = 5. Baris 2: 1 + 4 = 5. Baris 3: 3 + 1 = <b>4 titik</b>.</p>`
      },
    ],
  },

  {
    id: "fig01",
    nama: "Figural Set 01 — Bergambar",
    desk: "8 soal figural bergambar: serial, analogi, penalaran matriks (materi baru 2026).",
    menit: 8,
    soal: [
      {
        kat: "figural", sub: "Serial", fig: true,
        t: `<p>Gambar selanjutnya adalah …</p>` + F.row([F.K("tl"), F.K("tr"), F.K("br"), F.K("bl"), null]),
        o: [F.opt(F.K("tr")), F.opt(F.K("tl")), F.opt(F.K("br")), F.opt(F.K("c")), F.opt(F.K("bl"))],
        k: "B",
        b: `<p>Titik berpindah sudut <b>searah jarum jam</b>: kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali ke <b>kiri-atas</b>.</p>`
      },
      {
        kat: "figural", sub: "Serial", fig: true,
        t: `<p>Gambar selanjutnya adalah …</p>` + F.row([F.A(0), F.A(45), F.A(135), F.A(270), null]),
        o: [F.opt(F.A(0)), F.opt(F.A(180)), F.opt(F.A(225)), F.opt(F.A(90)), F.opt(F.A(315))],
        k: "D",
        b: `<p>Putaran <b>bertambah</b>: +45°, +90°, +135°, berikutnya +180°. 270° + 180° = 450° = 90° → panah ke <b>kanan</b>.</p><p>Trik: kalau putaran tidak tetap, cek apakah besarnya bertambah teratur.</p>`
      },
      {
        kat: "figural", sub: "Serial", fig: true,
        t: `<p>Gambar selanjutnya adalah …</p>` + F.row([F.P(3), F.P(4, true), F.P(5), null]),
        o: [F.opt(F.P(6)), F.opt(F.P(6, true)), F.opt(F.P(5, true)), F.opt(F.P(7, true)), F.opt(F.P(4))],
        k: "B",
        b: `<p>Dua pola sekaligus: (1) jumlah sisi +1: 3, 4, 5 → <b>6</b>; (2) warna selang-seling: kosong, hitam, kosong → <b>hitam</b>. Jawaban: segienam hitam.</p>`
      },
      {
        kat: "figural", sub: "Serial", fig: true,
        t: `<p>Gambar selanjutnya adalah …</p>` + F.row([F.M("circle", 1), F.M("square", 2), F.M("circle", 3), F.M("square", 4), null]),
        o: [F.opt(F.M("square", 5)), F.opt(F.M("circle", 4)), F.opt(F.M("circle", 6)), F.opt(F.M("circle", 5)), F.opt(F.M("square", 6))],
        k: "D",
        b: `<p>Jumlah +1 (1, 2, 3, 4 → <b>5</b>) dan bentuk selang-seling lingkaran/persegi (→ <b>lingkaran</b>).</p>`
      },
      {
        kat: "figural", sub: "Analogi", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.analogy(F.S("triangle"), F.S("triangle", { rot: 180, fill: true }), F.S("triangle", { rot: 270 })),
        o: [F.opt(F.S("triangle", { rot: 90 })), F.opt(F.S("triangle", { rot: 90, fill: true })), F.opt(F.S("triangle", { rot: 270, fill: true })), F.opt(F.S("triangle", { fill: true })), F.opt(F.S("triangle", { rot: 180, fill: true }))],
        k: "B",
        b: `<p>Gambar 1 → 2 mengalami <b>dua</b> perubahan: diputar 180° <b>dan</b> diwarnai hitam. Segitiga kiri → diputar 180° (menghadap kanan) + hitam.</p><p>Jebakan: opsi A hanya memenuhi satu perubahan.</p>`
      },
      {
        kat: "figural", sub: "Penalaran matriks", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.matrix([F.S("circle"), F.S("triangle", { fill: true }), F.S("square"), F.S("triangle"), F.S("square"), F.S("circle", { fill: true }), F.S("square", { fill: true }), F.S("circle"), null]),
        o: [F.opt(F.S("triangle")), F.opt(F.S("triangle", { fill: true })), F.opt(F.S("square")), F.opt(F.S("circle")), F.opt(F.S("diamond"))],
        k: "A",
        b: `<p>Bentuk: tiap baris berisi lingkaran, segitiga, persegi → yang kurang <b>segitiga</b>.</p><p>Warna: tiap baris & kolom tepat satu yang hitam. Baris 3 sudah ada persegi hitam → segitiga <b>putih</b>.</p>`
      },
      {
        kat: "figural", sub: "Penalaran matriks", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.matrix([F.L("h"), F.L("v"), F.L("h", "v"), F.L("h", "d1"), F.L("h", "d2"), F.L("d1", "d2"), F.L("v", "d1"), F.L("d1", "h"), null]),
        o: [F.opt(F.L("h", "v")), F.opt(F.L("v", "d1", "h")), F.opt(F.L("d1")), F.opt(F.L("v")), F.opt(F.L("d1", "d2"))],
        k: "A",
        b: `<p>Pola <b>XOR</b>: garis yang ada di kolom 1 <i>dan</i> kolom 2 <b>hilang</b>, garis yang hanya ada di salah satu <b>tetap</b>.</p><p>Baris 2 membuktikan: garis mendatar ada di keduanya → hilang. Baris 3: garis miring ada di keduanya → hilang, sisa tegak + mendatar = <b>tanda plus</b>.</p><p>Jebakan: opsi B = sekadar digabung (OR), tidak cocok dengan baris 2.</p>`
      },
      {
        kat: "figural", sub: "Penalaran matriks", fig: true,
        t: `<p>Gambar yang tepat untuk tanda tanya adalah …</p>` +
          F.matrix([F.D(1), F.D(2), F.D(3), F.D(2), F.D(3), F.D(4), F.D(3), F.D(4), null], 84),
        o: [F.opt(F.D(4), 70), F.opt(F.D(6), 70), F.opt(F.D(5), 70), F.opt(F.D(3), 70), F.opt(F.D(7), 70)],
        k: "C",
        b: `<p>Progresi: ke kanan +1, ke bawah +1. Baris 3: 3, 4, <b>5</b>.</p>`
      },
    ],
  },
];
