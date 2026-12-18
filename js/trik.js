/* =========================================================
   Trik & cara cepat per jenis soal TIU
   langkah: urutan kerja singkat · cepat: jalan pintas · jebakan: yang sering bikin salah
   ========================================================= */
const TRIK = {
  silogisme: {
    inti: "Ubah kalimat jadi simbol, lalu pakai rumus. Jangan pakai pengetahuan umum, cukup dari premis.",
    langkah: ["Tulis \"jika p maka q\" sebagai p → q.", "Sambungkan rantai: p → q dan q → r jadi p → r.", "Cocokkan dengan rumus: ada p ⇒ q (ponens); ada ~q ⇒ ~p (tollens).", "Tidak ada opsi yang cocok? Cari bentuk kontraposisi (~r → ~p) atau \"~p atau r\"."],
    cepat: ["Negasi \"dan\" jadi \"atau\" (dan sebaliknya), lalu kedua bagian diingkari.", "Negasi \"jika p maka q\" = \"p <b>dan</b> tidak q\". Opsi negasi yang masih pakai \"jika\" pasti salah.", "Negasi \"semua\" = \"ada/beberapa … tidak\"; negasi \"ada\" = \"semua … tidak\".", "Silogisme kategoris: gambar lingkaran (Venn). Kesimpulan harus benar di semua kemungkinan gambar."],
    jebakan: ["p → q, lalu q terjadi ⇒ p belum tentu (mengiyakan akibat).", "p → q, lalu ~p ⇒ ~q belum tentu (mengingkari sebab).", "Dua premis \"sebagian\" → tidak bisa disimpulkan."],
  },
  induktif: {
    inti: "Pilih kesimpulan yang PALING MUNGKIN dan tidak melampaui data.",
    langkah: ["Baca pertanyaannya dulu: kesimpulan, penyebab, memperkuat, atau memperlemah?", "Garis bawahi data inti di teks (siapa, berapa, di mana).", "Coret opsi yang memakai kata absolut atau membahas hal di luar data."],
    cepat: ["Kata di jawaban benar: <b>cenderung, kemungkinan besar, sebagian besar</b>.", "Kata di jawaban salah: <b>pasti, semua, selalu, satu-satunya, tidak pernah</b>.", "Memperlemah = ada <b>penyebab lain</b> yang terjadi bersamaan.", "Memperkuat = <b>pembanding</b> dengan kondisi sama atau menutup penyebab lain."],
    jebakan: ["Opsi yang benar secara umum tapi tidak nyambung dengan data.", "Data 1 daerah lalu disimpulkan untuk seluruh Indonesia."],
  },
  analitis: {
    inti: "Gambar kotak/kursi, isi dari info paling pasti ke paling longgar.",
    langkah: ["Gambar kursi 1 sampai n (atau rantai > untuk urutan).", "Isi info pasti dulu (\"paling kiri\", \"kursi nomor 3\").", "Lalu info \"tepat di sebelah\" (blok 2 orang).", "Terakhir info \"tidak\" untuk mencoret kemungkinan.", "Masih 2 kemungkinan? Cek opsi, sering sudah cukup."],
    cepat: ["Urutan: ubah semua kalimat ke tanda &gt;, lalu gabung jadi satu rantai.", "Kalau soal panjang (≥ 6 info), kerjakan di putaran 2 agar tidak menghabiskan waktu."],
    jebakan: ["\"Di sebelah kiri\" ≠ \"tepat di sebelah kiri\".", "Duduk melingkar menghadap pusat: kanan = berlawanan jarum jam."],
  },
  analogiKata: {
    inti: "Buat kalimat penghubung dari pasangan pertama, uji ke tiap opsi.",
    langkah: ["Buat kalimat: \"Petani bekerja <b>menggunakan</b> cangkul\".", "Ganti dengan kata soal kedua: \"Penjahit bekerja menggunakan … → jarum\".", "Lebih dari satu opsi cocok? Buat kalimat yang lebih spesifik."],
    cepat: ["Pola populer: sinonim, antonim, alat–pekerja, bahan–hasil, bagian–keseluruhan, tempat–profesi, tingkatan, golongan."],
    jebakan: ["Paus itu mamalia, bukan ikan; kelelawar mamalia, bukan burung.", "Urutan harus sama: A : B = C : D, jangan terbalik."],
  },
  deret: {
    inti: "Cek dengan urutan tetap, maksimal 30 detik.",
    langkah: ["Selisih tingkat 1 (+/−).", "Tidak tetap? Selisih tingkat 2.", "Naik cepat? Cek rasio (× / ÷).", "Naik-turun atau ≥ 8 suku? Pisahkan suku ganjil & genap (deret loncat).", "Cek pola khusus: ×2+1, n², n³, Fibonacci, prima."],
    cepat: ["Hafal kuadrat 1–30 dan kubik 1–10.", "Deret pecahan: pisahkan pola pembilang dan pola penyebut.", "Tanda tanya di tengah: cek dengan suku sebelum dan sesudahnya."],
    jebakan: ["Satu deret bisa punya 2 pola bergantian (+3, ×2, +3, ×2).", "Jangan berhenti di selisih tingkat 1 kalau selisihnya membentuk pola juga."],
  },
  deretTabel: {
    inti: "Cari aturan di satu baris/kolom yang lengkap, cocokkan di baris kedua, baru hitung x.",
    langkah: ["Cek dulu arah polanya: per baris, per kolom, atau per kotak.", "Coba operasi sederhana dulu: tambah, kali, (a + b) × k, a × b ± k, a².", "Pastikan aturan berlaku di <b>semua</b> baris lengkap, baru terapkan ke baris yang ada x.", "Tabel Suku/Urutan & Nilai: cari beda = selisih nilai ÷ selisih urutan, lalu U<sub>n</sub> = beda × n + b."],
    cepat: ["Tabel 4×4 yang tiap barisnya bertambah tetap: x = angka di kirinya + beda.", "Urutan loncat (2, 4, 7, 9): beda = (39 − 31) ÷ (9 − 7) = 4, bukan 8.", "Kolom X–Y: Y = mX + c; m = selisih Y ÷ selisih X."],
    jebakan: ["Aturan yang cocok di baris 1 belum tentu cocok di baris 2: selalu cek dua baris.", "Jangan menulis deret sampai suku ke-50; pakai rumus U<sub>n</sub>."],
  },
  deretHuruf: {
    inti: "Ubah huruf jadi angka, kerjakan seperti deret angka.",
    langkah: ["Tulis nomor urut huruf (A=1 … Z=26).", "Cari pola angkanya.", "Ubah kembali ke huruf."],
    cepat: ["Jembatan keledai <b>E-J-O-T-Y</b> = 5, 10, 15, 20, 25.", "Lewat Z? kurangi 26 (28 → B)."],
    jebakan: ["Campuran huruf-angka: pisahkan dulu baru cari pola masing-masing."],
  },
  berhitung: {
    inti: "Jangan hitung panjang. Ubah ke pecahan, coret, atau taksir.",
    langkah: ["Ubah persen & desimal ke pecahan (25% = 1/4, 0,125 = 1/8).", "Kerjakan kali/bagi dulu, baru tambah/kurang.", "Cek angka satuan untuk mencoret opsi."],
    cepat: ["× 5 = × 10 ÷ 2; × 25 = × 100 ÷ 4; × 125 = × 1000 ÷ 8.", "a² − b² = (a + b)(a − b).", "Kuadrat akhiran 5: 75² → 7 × 8 = 56 → 5625.", "\"Paling mendekati\" = bulatkan dulu, jangan hitung persis."],
    jebakan: ["Urutan operasi: 2 + 3 × 4 = 14, bukan 20."],
  },
  pecahan: {
    inti: "Samakan penyebut pakai KPK, lalu sederhanakan.",
    langkah: ["Cari KPK semua penyebut.", "Ubah tiap pecahan ke penyebut KPK.", "Jumlah/kurangkan pembilangnya.", "Sederhanakan atau ubah ke pecahan campuran."],
    cepat: ["Pecahan campuran 2 1/3 = (2 × 3 + 1)/3 = 7/3.", "Bagi pecahan = kali kebalikannya.", "Desimal ÷ desimal: geser koma sampai pembagi bulat."],
    jebakan: ["Penyebut tidak boleh langsung dijumlah: 1/2 + 1/3 ≠ 2/5."],
  },
  pk: {
    inti: "Bandingkan P dan Q tanpa menghitung penuh kalau bisa.",
    langkah: ["Tulis P dan Q dalam bentuk yang sama (pecahan/desimal/pangkat).", "Ada variabel? Uji beberapa nilai: positif, negatif, 0, pecahan.", "Hasilnya berubah-ubah? Jawab \"tidak dapat ditentukan\"."],
    cepat: ["a% dari b = b% dari a.", "Pecahan: kali silang (7/9 vs 8/11 → 77 vs 72).", "Pangkat: samakan basis (4 = 2², 8 = 2³)."],
    jebakan: ["x² = 49 → x bisa 7 atau −7.", "Bilangan antara 0 dan 1 kalau dikuadratkan jadi lebih kecil."],
  },
  aljabar: {
    inti: "Sering lebih cepat memasukkan opsi daripada menyelesaikan dari nol.",
    langkah: ["Linear: pindahkan x ke kiri, angka ke kanan.", "SPLDV: eliminasi (samakan koefisien) atau substitusi.", "Kuadrat: faktorkan (cari dua bilangan: dikali = c, dijumlah = −b)."],
    cepat: ["Ditanya x + y? Coba jumlahkan atau kurangkan kedua persamaan langsung.", "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.", "Eksponen: samakan basis, lalu samakan pangkatnya."],
    jebakan: ["Pertidaksamaan dikali/dibagi bilangan negatif → tanda dibalik.", "Perhatikan yang ditanya: x, y, atau bentuk lain seperti 2x + y."],
  },
  cerita: {
    inti: "Tulis yang DITANYA dulu, baru data, baru rumus.",
    langkah: ["Garis bawahi yang ditanya (jam? hari? rupiah?).", "Tulis data singkat.", "Pilih rumus, hitung, cocokkan ke opsi (atau substitusi opsi)."],
    cepat: ["Berpapasan: t = jarak ÷ (v₁ + v₂). Menyusul: t = selisih jarak ÷ (v₂ − v₁).", "Kerja bersama 2 orang: T = ab ÷ (a + b).", "Diskon a% lalu b% = a + b − ab/100.", "Rata-rata pergi-pulang = 2v₁v₂ ÷ (v₁ + v₂).", "KPK → \"bersamaan lagi\"; FPB → \"dibagi sama banyak\"."],
    jebakan: ["Untung/rugi persen dihitung dari harga BELI.", "Bunga n bulan ≠ n tahun (bagi 12).", "Diskon bertingkat tidak boleh dijumlah langsung."],
  },
  tabel: {
    inti: "Baca judul & satuan tabel dulu, baru hitung yang diminta saja.",
    langkah: ["Lihat satuan (ribu, ton, orang).", "Ambil hanya baris/kolom yang ditanya.", "Persentase perubahan = selisih ÷ data AWAL × 100%."],
    cepat: ["Kenaikan terbesar: hitung selisih tiap periode, tidak perlu persen.", "Rata-rata: jumlahkan, bagi banyak data; taksir dulu untuk mencoret opsi."],
    jebakan: ["Persen kenaikan dibagi data tahun awal, bukan tahun akhir."],
  },
  geometri: {
    inti: "Gambar sketsa, tulis rumus, hafalkan angka-angka populer.",
    langkah: ["Gambar bangunnya dan tulis ukuran yang diketahui.", "Pilih rumus (luas, keliling, volume).", "Samakan satuan dulu (cm ↔ m, cm³ ↔ liter)."],
    cepat: ["Tripel Pythagoras: 3-4-5, 5-12-13, 8-15-17, 7-24-25 (dan kelipatannya).", "r kelipatan 7 → pakai π = 22/7 dan coret 7 dulu.", "1 liter = 1 dm³ = 1.000 cm³.", "Sudut dalam segi-n = (n − 2) × 180°."],
    jebakan: ["Tiang di sekeliling (tertutup) = keliling ÷ jarak; di garis lurus = panjang ÷ jarak + 1.", "Jarak tempuh ≠ jarak terpendek dari titik awal."],
  },
  peluang: {
    inti: "Peluang = banyak kejadian yang diinginkan ÷ banyak semua kemungkinan.",
    langkah: ["Hitung semua kemungkinan (2 dadu = 36, 3 koin = 8).", "Hitung kejadian yang diminta (daftar kalau sedikit).", "Bagi, lalu sederhanakan."],
    cepat: ["Urutan/jabatan penting → permutasi; sekadar memilih → kombinasi.", "Jabat tangan n orang = n(n − 1)/2.", "Susunan huruf dengan huruf kembar: n! ÷ (k! untuk tiap huruf kembar).", "\"Paling sedikit satu\" = 1 − peluang tidak sama sekali.", "Frekuensi harapan = peluang × banyak percobaan."],
    jebakan: ["Diambil \"sekaligus\" → pakai kombinasi C(n, k) untuk kejadian dan semesta.", "Peluang tidak pernah lebih dari 1. Opsi di atas 1 pasti salah."],
  },
  perbandingan: {
    inti: "Tentukan dulu: SENILAI (sama-sama naik) atau BERBALIK NILAI (satu naik, satu turun).",
    langkah: ["Senilai (makin banyak kue, makin banyak tepung): a₁/b₁ = a₂/b₂.", "Berbalik nilai (makin banyak pekerja, makin cepat selesai): a₁ × b₁ = a₂ × b₂.", "Hitung, lalu cek: yang ditanya total atau tambahan?"],
    cepat: ["Skala 1 : 500.000 → coret 5 nol → 1 cm = 5 km.", "Campuran larutan: zat terlarut tetap, yang berubah total larutannya.", "Perbandingan bertingkat A : B dan B : C → samakan nilai B dengan KPK."],
    jebakan: ["Ditanya \"tambahan pekerja\", bukan jumlah pekerja total.", "Rata-rata kadar hanya boleh dirata-rata biasa kalau volumenya sama."],
  },
  waktu: {
    inti: "Hari berulang tiap 7, jam berulang tiap 12/24. Cukup hitung sisanya.",
    langkah: ["Hari ke-n: n ÷ 7, pakai sisanya saja.", "Kalender: jumlahkan hari tiap bulan (Feb 28/29).", "Sudut jam: |30 × jam − 5,5 × menit|, kalau > 180° kurangi dari 360°."],
    cepat: ["WIB → WITA +1 jam → WIT +2 jam dari WIB.", "Istirahat \"di antara\" n sesi hanya terjadi n − 1 kali."],
    jebakan: ["Jarum pendek ikut bergerak 0,5° per menit.", "Tiba di kota lain: ubah ke jam setempat."],
  },
  kecukupan: {
    inti: "Tidak perlu menghitung jawabannya, cukup tahu BISA dihitung atau tidak.",
    langkah: ["Cek pernyataan (1) sendiri: cukup? (A/D mungkin)", "Cek pernyataan (2) sendiri: cukup? (B/D mungkin)", "Dua-duanya tidak cukup sendiri? Gabungkan: cukup → C, tidak → E."],
    cepat: ["Satu persamaan dengan dua variabel = tidak cukup.", "Dua persamaan tapi yang satu hanya kelipatan yang lain = tetap tidak cukup (E).", "Info berupa batas (\"lebih dari\", \"ganjil\") biasanya tidak cukup."],
    jebakan: ["x² = 16 belum cukup (x bisa 4 atau −4).", "Jangan pakai pengetahuan di luar pernyataan."],
  },
  serial: {
    inti: "Pecah gambar jadi elemen, cek satu per satu.",
    langkah: ["Cek elemen termudah dulu: warna, jumlah.", "Lalu posisi/rotasi (berapa derajat, searah atau berlawanan jarum jam).", "Terapkan ke gambar berikutnya, coret opsi yang tidak cocok."],
    cepat: ["Rotasi panah: hitung per 45°.", "Sel hitam di kisi: lacak satu sel dulu sampai jelas polanya."],
    jebakan: ["Satu gambar bisa punya 2 pola sekaligus (sisi bertambah + warna berganti)."],
  },
  analogiGambar: {
    inti: "Cari perubahan gambar 1 → 2, terapkan ke gambar 3.",
    langkah: ["Bandingkan posisi, warna, jumlah, ukuran.", "Bedakan rotasi dan pencerminan lewat bagian yang tidak simetris.", "Terapkan perubahan yang sama persis ke gambar 3."],
    cepat: ["Cek warna dulu (paling cepat mencoret 2 opsi)."],
    jebakan: ["Rotasi 180° ≠ cermin atas-bawah untuk bentuk yang tidak simetris."],
  },
  matriks: {
    inti: "Cek per baris dulu, uji di baris kedua, terapkan ke baris ketiga.",
    langkah: ["Lihat baris 1, tebak polanya.", "Uji di baris 2. Cocok? Pakai.", "Tidak cocok per baris? Coba per kolom, lalu diagonal."],
    cepat: ["Latin square: tiap baris/kolom punya 3 bentuk berbeda; cari yang belum muncul.", "XOR: bagian yang sama di kolom 1 & 2 hilang. OR: gabungan. AND: hanya yang sama.", "Hitung titik: kolom 1 + kolom 2 = kolom 3 (atau selisih)."],
    jebakan: ["Bentuk dan isian (warna) bisa punya pola berbeda; cek terpisah."],
  },
  ketidaksamaan: {
    inti: "Empat gambar punya satu aturan sama; cari yang melanggar.",
    langkah: ["Bandingkan dua gambar dulu, temukan kesamaannya.", "Uji aturan itu ke gambar lain.", "Gambar yang tidak memenuhi = jawaban."],
    cepat: ["Cek jumlah unsur (garis, titik, sisi) dulu.", "Cek rotasi vs cerminan untuk bentuk tidak simetris."],
    jebakan: ["Ukuran/posisi bisa berbeda-beda tapi bukan aturannya."],
  },
};
