/* =========================================================
   Generator soal VERBAL (kisi-kisi TIU 2026: silogisme,
   penalaran induktif, analitis)
   ========================================================= */
(() => {
  const { ri, pick, chance, shuffle, sample, opts } = GEN.U;
  const R = GEN.reg;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const TDK = "Tidak dapat ditarik kesimpulan yang pasti";

  // ===================================================== SILOGISME
  // Rantai sebab-akibat: [pernyataan, negasinya]
  const RANTAI = [
    [["hujan turun deras", "hujan tidak turun deras"], ["sungai meluap", "sungai tidak meluap"], ["sawah terendam banjir", "sawah tidak terendam banjir"]],
    [["harga pupuk naik", "harga pupuk tidak naik"], ["biaya produksi meningkat", "biaya produksi tidak meningkat"], ["harga beras naik", "harga beras tidak naik"]],
    [["pegawai disiplin", "pegawai tidak disiplin"], ["pekerjaan selesai tepat waktu", "pekerjaan tidak selesai tepat waktu"], ["kinerja kantor meningkat", "kinerja kantor tidak meningkat"]],
    [["Rani belajar dengan tekun", "Rani tidak belajar dengan tekun"], ["Rani lulus SKD", "Rani tidak lulus SKD"], ["Rani mengikuti SKB", "Rani tidak mengikuti SKB"]],
    [["jaringan internet terputus", "jaringan internet tidak terputus"], ["pengunggahan data gagal", "pengunggahan data berhasil"], ["laporan terlambat dikirim", "laporan tidak terlambat dikirim"]],
    [["panen raya berlangsung", "panen raya tidak berlangsung"], ["pasokan gabah melimpah", "pasokan gabah tidak melimpah"], ["harga gabah turun", "harga gabah tidak turun"]],
    [["listrik padam", "listrik tidak padam"], ["server berhenti bekerja", "server tidak berhenti bekerja"], ["layanan daring terganggu", "layanan daring tidak terganggu"]],
    [["petani menggunakan benih unggul", "petani tidak menggunakan benih unggul"], ["hasil panen meningkat", "hasil panen tidak meningkat"], ["pendapatan petani bertambah", "pendapatan petani tidak bertambah"]],
    [["Budi bangun kesiangan", "Budi tidak bangun kesiangan"], ["Budi terlambat ke kantor", "Budi tidak terlambat ke kantor"], ["tunjangan Budi dipotong", "tunjangan Budi tidak dipotong"]],
    [["musim kemarau panjang", "musim kemarau tidak panjang"], ["debit air irigasi berkurang", "debit air irigasi tidak berkurang"], ["produksi padi menurun", "produksi padi tidak menurun"]],
    [["anggaran disetujui", "anggaran tidak disetujui"], ["pelatihan dilaksanakan", "pelatihan tidak dilaksanakan"], ["kompetensi pegawai meningkat", "kompetensi pegawai tidak meningkat"]],
  ];
  const BENDA = ["pegawai bagian data", "peserta pelatihan", "pemegang sertifikat komputer", "anggota koperasi", "penerima beasiswa", "pengguna aplikasi e-office", "petani milenial", "penyuluh pertanian", "pembaca koran", "pemain bulu tangkis", "penggemar kopi", "pengendara sepeda", "lulusan SMK", "pegawai teladan", "peserta rapat", "pemilik kebun"];

  const jika = (a, b) => `Jika ${a}, maka ${b}.`;
  const prem = arr => `<ol class="premis">${arr.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const qSilo = (premis, tanya = "Kesimpulan yang tepat dari pernyataan-pernyataan di atas adalah …") => `<p>Perhatikan pernyataan berikut.</p>${prem(premis)}<p>${tanya}</p>`;

  R("silogisme", { nama: "Silogisme & logika", kat: "verbal", grup: "Verbal", desc: "Modus ponens/tollens, silogisme berantai, negasi, ekuivalensi, silogisme kategoris (semua/sebagian/tidak ada)", gen() {
    const tipe = pick(["ponens", "tollens", "hipotetis", "salah", "disjungsi", "negasi", "negasi", "ekuivalen", "kategori", "kategori", "kategori"]);
    const [[p, np], [q, nq], [r, nr]] = pick(RANTAI);
    if (tipe === "ponens") {
      const op = opts(cap(r) + ".", [cap(nr) + ".", cap(nq) + ".", `${cap(q)}, tetapi ${nr}.`, cap(np) + ".", TDK + "."]);
      return { sub: "Silogisme (modus ponens)", t: qSilo([jika(p, q), jika(q, r), cap(p) + "."]), ...op,
        b: `<p>p = ${p}, q = ${q}, r = ${r}.</p><p>p → q dan q → r ⇒ p → r. Diketahui p (terjadi) ⇒ <b>r</b> (modus ponens).</p><p>Jadi: <b>${cap(r)}</b>.</p>` };
    }
    if (tipe === "tollens") {
      const op = opts(cap(np) + ".", [cap(p) + ".", cap(q) + ".", cap(r) + ".", `${cap(p)}, tetapi ${nq}.`, TDK + "."]);
      return { sub: "Silogisme (modus tollens)", t: qSilo([jika(p, q), jika(q, r), cap(nr) + "."]), ...op,
        b: `<p>p → q → r ⇒ p → r. Diketahui ~r (${nr}) ⇒ <b>~p</b> (modus tollens).</p><p>Jadi: <b>${cap(np)}</b>.</p><p class="small muted">Ingat: kesimpulan diambil dari premis saja, bukan dari pengetahuan umum.</p>` };
    }
    if (tipe === "hipotetis") {
      const kontra = chance(0.4);
      const right = kontra ? jika(nr, np) : jika(p, r);
      const op = opts(cap(right), [cap(jika(r, p)), cap(jika(np, nr)), cap(jika(p, nr)), cap(jika(q, p)), cap(jika(nq, r))]);
      return { sub: "Silogisme (hipotetis)", t: qSilo([jika(p, q), jika(q, r)]), ...op,
        b: `<p>p → q, q → r ⇒ <b>p → r</b>: "${jika(p, r)}"</p>${kontra ? `<p>Opsi itu tidak ada, jadi cari bentuk <b>kontraposisinya</b> (~r → ~p): "<b>${cap(right)}</b>"</p>` : ""}<p class="small muted">Jebakan: "Jika r maka p" (konvers) dan "Jika ~p maka ~r" (invers) tidak setara.</p>` };
    }
    if (tipe === "salah") {
      const afirm = chance(0.5);
      const op = opts(TDK + ".", [cap(p) + ".", cap(np) + ".", cap(afirm ? nq : q) + ".", `${cap(p)} dan ${q}.`, `${cap(np)} dan ${nq}.`]);
      return { sub: "Silogisme (jebakan)", t: qSilo([jika(p, q), cap(afirm ? q : np) + "."]), ...op,
        b: `<p>Pola: p → q, lalu diketahui ${afirm ? "<b>q</b>" : "<b>~p</b>"}.</p><p>${afirm ? "Mengiyakan akibat (q) tidak membuktikan sebab (p), karena q bisa terjadi karena hal lain." : "Mengingkari sebab (~p) tidak membuktikan ~q, karena q bisa terjadi karena hal lain."} → <b>${TDK}</b>.</p>` };
    }
    if (tipe === "disjungsi") {
      const op = opts(cap(q) + ".", [cap(nq) + ".", cap(p) + ".", `${cap(p)} dan ${q}.`, TDK + ".", `${cap(np)} dan ${nq}.`]);
      return { sub: "Silogisme (disjungsi)", t: qSilo([`${cap(p)} atau ${q}.`, cap(np) + "."]), ...op,
        b: `<p>p ∨ q, dan ~p ⇒ <b>q</b> (silogisme disjungtif): salah satu harus benar, p sudah salah, jadi q benar.</p><p>Jadi: <b>${cap(q)}</b>.</p>` };
    }
    if (tipe === "negasi") {
      const f = pick(["dan", "atau", "jika", "semua", "ada"]);
      if (f === "dan") {
        const op = opts(cap(`${np} atau ${nq}.`), [cap(`${np} dan ${nq}.`), cap(`${np} dan ${q}.`), cap(`${p} atau ${q}.`), cap(`${np} atau ${q}.`), cap(`${p} dan ${nq}.`)]);
        return { sub: "Negasi", t: `<p>Negasi (ingkaran) dari pernyataan "<i>${cap(p)} dan ${q}</i>" adalah …</p>`, ...op,
          b: `<p>~(p ∧ q) ≡ <b>~p ∨ ~q</b>: "dan" berubah jadi "atau", lalu kedua bagian diingkari.</p><p>Jadi: <b>${cap(np)} atau ${nq}</b>.</p>` };
      }
      if (f === "atau") {
        const op = opts(cap(`${np} dan ${nq}.`), [cap(`${np} atau ${nq}.`), cap(`${p} dan ${q}.`), cap(`${np} dan ${q}.`), cap(jika(np, q)), cap(`${p} atau ${nq}.`)]);
        return { sub: "Negasi", t: `<p>Negasi (ingkaran) dari pernyataan "<i>${cap(p)} atau ${q}</i>" adalah …</p>`, ...op,
          b: `<p>~(p ∨ q) ≡ <b>~p ∧ ~q</b>: "atau" berubah jadi "dan", lalu kedua bagian diingkari.</p><p>Jadi: <b>${cap(np)} dan ${nq}</b>.</p>` };
      }
      if (f === "jika") {
        const op = opts(cap(`${p} dan ${nq}.`), [cap(jika(p, nq)), cap(jika(np, nq)), cap(`${np} dan ${q}.`), cap(`${np} atau ${q}.`), cap(jika(q, p))]);
        return { sub: "Negasi", t: `<p>Negasi (ingkaran) dari pernyataan "<i>${jika(p, q).slice(0, -1)}</i>" adalah …</p>`, ...op,
          b: `<p>~(p → q) ≡ <b>p ∧ ~q</b>: sebab tetap terjadi, tetapi akibat tidak terjadi.</p><p>Jadi: <b>${cap(p)} dan ${nq}</b>.</p><p class="small muted">Trik: opsi negasi yang masih memakai "jika" pasti salah.</p>` };
      }
      const [A, B] = sample(BENDA, 2);
      if (f === "semua") {
        const op = opts(`Ada ${A} yang bukan ${B}.`, [`Semua ${A} bukan ${B}.`, `Tidak ada ${A} yang merupakan ${B}.`, `Ada ${A} yang merupakan ${B}.`, `Semua ${B} adalah ${A}.`, `Semua ${B} bukan ${A}.`]);
        return { sub: "Negasi", t: `<p>Negasi dari pernyataan "<i>Semua ${A} adalah ${B}</i>" adalah …</p>`, ...op,
          b: `<p>~(Semua A adalah B) ≡ <b>Ada (beberapa) A yang bukan B</b>.</p><p>Jadi: <b>Ada ${A} yang bukan ${B}</b>.</p>` };
      }
      const op = opts(`Semua ${A} bukan ${B}.`, [`Ada ${A} yang bukan ${B}.`, `Semua ${A} adalah ${B}.`, `Ada ${B} yang merupakan ${A}.`, `Semua ${B} adalah ${A}.`, `Beberapa ${B} bukan ${A}.`]);
      return { sub: "Negasi", t: `<p>Negasi dari pernyataan "<i>Ada ${A} yang merupakan ${B}</i>" adalah …</p>`, ...op,
        b: `<p>~(Ada A yang B) ≡ <b>Semua A bukan B</b> (tidak ada A yang B).</p><p>Jadi: <b>Semua ${A} bukan ${B}</b>.</p>` };
    }
    if (tipe === "ekuivalen") {
      const bentuk = chance(0.5);
      const right = bentuk ? cap(jika(nq, np)) : cap(`${np} atau ${q}.`);
      const op = opts(right, [cap(jika(q, p)), cap(jika(np, nq)), cap(`${p} atau ${nq}.`), cap(`${p} dan ${nq}.`), cap(`${nq} atau ${p}.`)]);
      return { sub: "Ekuivalensi", t: `<p>Pernyataan yang setara (ekuivalen) dengan "<i>${jika(p, q).slice(0, -1)}</i>" adalah …</p>`, ...op,
        b: `<p>p → q ≡ ~q → ~p (kontraposisi) ≡ ~p ∨ q.</p><p>Jadi: <b>${right}</b></p><p class="small muted">Konvers (q → p) dan invers (~p → ~q) tidak setara.</p>` };
    }
    // kategoris
    const [A, B, C] = sample(BENDA, 3);
    const F = pick(["bbb", "bnn", "bsb", "nsb", "bss", "bcb", "ncn"]);
    const T = {
      bbb: { pr: [`Semua ${A} adalah ${B}.`, `Semua ${B} adalah ${C}.`], ok: `Semua ${A} adalah ${C}.`, d: [`Semua ${C} adalah ${A}.`, `Tidak ada ${A} yang merupakan ${C}.`, `Sebagian ${A} bukan ${C}.`, `Semua ${B} adalah ${A}.`, `Tidak ada ${C} yang merupakan ${B}.`], why: "Semua A ⊂ B dan semua B ⊂ C ⇒ semua A ⊂ C." },
      bnn: { pr: [`Semua ${A} adalah ${B}.`, `Tidak ada ${B} yang merupakan ${C}.`], ok: `Tidak ada ${A} yang merupakan ${C}.`, d: [`Sebagian ${A} adalah ${C}.`, `Semua ${A} adalah ${C}.`, `Semua ${C} adalah ${B}.`, `Sebagian ${C} adalah ${B}.`, `Semua ${C} adalah ${A}.`], why: "A di dalam B, sedangkan B terpisah dari C ⇒ A juga terpisah dari C." },
      bsb: { pr: [`Semua ${A} adalah ${B}.`, `Sebagian ${C} adalah ${A}.`], ok: `Sebagian ${C} adalah ${B}.`, d: [`Semua ${C} adalah ${B}.`, `Sebagian ${C} bukan ${B}.`, `Semua ${B} adalah ${C}.`, `Tidak ada ${C} yang merupakan ${B}.`, `Semua ${A} adalah ${C}.`], why: "C yang merupakan A pasti juga B (karena semua A adalah B) ⇒ sebagian C adalah B." },
      nsb: { pr: [`Tidak ada ${A} yang merupakan ${B}.`, `Sebagian ${C} adalah ${A}.`], ok: `Sebagian ${C} bukan ${B}.`, d: [`Tidak ada ${C} yang merupakan ${B}.`, `Semua ${C} adalah ${B}.`, `Sebagian ${C} adalah ${B}.`, `Semua ${A} adalah ${C}.`, `Semua ${C} bukan ${A}.`], why: "C yang merupakan A pasti bukan B ⇒ sebagian C bukan B. Sisa C lainnya tidak diketahui." },
      bss: { pr: [`Semua ${A} adalah ${B}.`, `Sebagian ${B} adalah ${C}.`], ok: TDK + ".", d: [`Sebagian ${A} adalah ${C}.`, `Semua ${A} adalah ${C}.`, `Sebagian ${C} adalah ${A}.`, `Tidak ada ${A} yang merupakan ${C}.`, `Semua ${C} adalah ${B}.`], why: "B yang merupakan C belum tentu termasuk A. Hubungan A dan C tidak pasti." },
      bcb: { pr: [`Semua ${A} adalah ${B}.`, `Semua ${C} adalah ${B}.`], ok: TDK + ".", d: [`Semua ${A} adalah ${C}.`, `Sebagian ${A} adalah ${C}.`, `Semua ${C} adalah ${A}.`, `Tidak ada ${A} yang merupakan ${C}.`, `Sebagian ${C} bukan ${A}.`], why: "A dan C sama-sama di dalam B, tetapi bisa beririsan atau terpisah. Tidak ada yang pasti." },
      ncn: { pr: [`Tidak ada ${A} yang merupakan ${B}.`, `Semua ${C} adalah ${A}.`], ok: `Tidak ada ${C} yang merupakan ${B}.`, d: [`Semua ${C} adalah ${B}.`, `Sebagian ${C} adalah ${B}.`, `Semua ${B} adalah ${C}.`, `Sebagian ${B} adalah ${A}.`, `Semua ${A} adalah ${C}.`], why: "C di dalam A, dan A terpisah dari B ⇒ C juga terpisah dari B." },
    }[F];
    const op = opts(cap(T.ok), T.d.map(cap));
    return { sub: "Silogisme kategoris", t: qSilo(T.pr.map(cap)), ...op,
      b: `<p>${T.why}</p><p>Jadi: <b>${cap(T.ok)}</b></p><p class="small muted">Trik: gambar diagram lingkaran. Kesimpulan harus benar di <b>semua</b> kemungkinan gambar.</p>` };
  } });

  // ===================================================== PENALARAN INDUKTIF (bank soal)
  const IND = [
    { s: "Generalisasi", t: "Hasil survei di lima kantor dinas menunjukkan bahwa pegawai yang mengikuti pelatihan digital menyelesaikan laporan rata-rata 30% lebih cepat daripada pegawai yang tidak mengikutinya.", q: "Kesimpulan yang paling tepat adalah …",
      ok: "Pelatihan digital cenderung mempercepat penyelesaian laporan pegawai di kantor-kantor tersebut",
      no: ["Semua pegawai yang tidak ikut pelatihan bekerja lambat", "Pelatihan digital pasti meningkatkan seluruh aspek kinerja pegawai", "Kantor dinas lain tidak memerlukan pelatihan digital", "Pegawai yang cepat menyelesaikan laporan pasti pernah ikut pelatihan digital"],
      b: "Data hanya dari lima kantor dan hanya tentang kecepatan laporan, jadi kesimpulan harus terbatas dan memakai kata \"cenderung\". Opsi lain melampaui data atau memakai kata absolut (semua, pasti)." },
    { s: "Sebab-akibat", t: "Dalam sebulan terakhir harga cabai di pasar naik tajam. Pada periode yang sama, curah hujan tinggi menyebabkan banyak lahan cabai di sentra produksi terendam.", q: "Penyebab yang paling mungkin dari kenaikan harga cabai adalah …",
      ok: "Pasokan cabai berkurang karena lahan produksi terendam", no: ["Permintaan cabai di pasar menurun", "Pedagang sepakat menaikkan harga semua sayuran", "Cabai impor harganya lebih murah", "Konsumen beralih ke cabai kering"],
      b: "Satu-satunya fakta di teks yang berhubungan dengan harga adalah lahan terendam → pasokan turun → harga naik. Permintaan turun justru membuat harga turun." },
    { s: "Memperkuat argumen", t: "Desa A yang menerapkan irigasi tetes mengalami kenaikan produksi tomat 25% dalam satu musim. Kepala desa menyimpulkan bahwa irigasi tetes meningkatkan produksi tomat.", q: "Pernyataan yang paling memperkuat kesimpulan tersebut adalah …",
      ok: "Desa tetangga dengan tanah, cuaca, dan bibit yang sama tetapi tanpa irigasi tetes tidak mengalami kenaikan produksi", no: ["Harga tomat naik pada tahun tersebut", "Irigasi tetes menghemat penggunaan air", "Petani Desa A juga mengganti bibit dengan varietas unggul pada musim itu", "Desa A memiliki jumlah penduduk terbanyak di kecamatan"],
      b: "Memperkuat = menutup kemungkinan penyebab lain. Pembanding dengan kondisi sama tanpa irigasi tetes menunjukkan bedanya memang dari irigasi. Penggantian bibit justru memperlemah (ada penyebab lain)." },
    { s: "Memperlemah argumen", t: "Sejak kantin kantor menyediakan menu sayur setiap hari, jumlah pegawai yang izin sakit turun 40%. Maka menu sayur membuat pegawai lebih sehat.", q: "Pernyataan yang paling memperlemah argumen tersebut adalah …",
      ok: "Pada periode yang sama, kantor mewajibkan vaksinasi flu bagi seluruh pegawai", no: ["Menu sayur di kantin harganya terjangkau", "Kantin buka mulai pukul 07.00", "Pegawai yang makan sayur merasa lebih segar", "Menu sayur juga disediakan di kantin kantor lain"],
      b: "Memperlemah = ada penyebab lain yang bisa menjelaskan hasilnya. Vaksinasi flu pada waktu yang sama bisa menjadi penyebab turunnya izin sakit." },
    { s: "Analogi induktif", t: "Kota P dan Kota Q memiliki jumlah penduduk, luas wilayah, dan tingkat pendapatan yang hampir sama. Setelah menerapkan layanan perizinan daring, waktu pengurusan izin di Kota P turun dari 14 hari menjadi 3 hari.", q: "Kesimpulan yang paling mungkin adalah …",
      ok: "Jika Kota Q menerapkan layanan serupa, waktu pengurusan izin di Kota Q kemungkinan besar juga turun", no: ["Kota Q pasti dapat menyelesaikan izin dalam 3 hari", "Penduduk Kota Q tidak membutuhkan layanan perizinan daring", "Waktu pengurusan izin di Kota Q saat ini pasti 14 hari", "Layanan perizinan daring hanya cocok diterapkan di Kota P"],
      b: "Analogi induktif: dua hal yang mirip cenderung menghasilkan akibat yang mirip, tetapi tidak pasti sama persis. Kata \"kemungkinan besar\" tepat; \"pasti\" melampaui data." },
    { s: "Generalisasi", t: "Data lima tahun terakhir menunjukkan setiap kali musim kemarau berlangsung lebih dari lima bulan, produksi jagung di Kabupaten Y turun lebih dari 15%. Tahun ini musim kemarau diperkirakan berlangsung enam bulan.", q: "Kesimpulan yang paling tepat adalah …",
      ok: "Produksi jagung Kabupaten Y tahun ini kemungkinan besar turun", no: ["Produksi jagung Kabupaten Y tahun ini pasti turun tepat 15%", "Produksi jagung Kabupaten Y tahun ini pasti naik", "Musim kemarau tidak berpengaruh pada produksi jagung", "Produksi jagung di seluruh kabupaten lain pasti turun"],
      b: "Pola masa lalu memberi dugaan kuat, bukan kepastian. Jawaban yang tepat memakai \"kemungkinan besar\" dan tetap membahas Kabupaten Y saja." },
    { s: "Sebab-akibat", t: "Layanan aplikasi pelaporan sering lambat setiap hari kerja pukul 08.00–09.00. Di luar jam tersebut dan pada hari libur, aplikasi berjalan lancar.", q: "Penyebab yang paling mungkin adalah …",
      ok: "Banyak pengguna mengakses aplikasi secara bersamaan pada awal jam kerja", no: ["Server aplikasi rusak permanen", "Jaringan internet di seluruh Indonesia lambat", "Aplikasi tidak pernah diperbarui", "Pengguna aplikasi hanya bekerja pada hari libur"],
      b: "Lambat hanya di jam tertentu pada hari kerja → penyebab yang cocok adalah beban akses tinggi di jam itu. Rusak permanen tidak cocok karena di jam lain lancar." },
    { s: "Memperkuat argumen", t: "Peneliti menyimpulkan bahwa pupuk organik X meningkatkan kesuburan tanah, karena lahan yang diberi pupuk X memiliki kadar unsur hara lebih tinggi setelah enam bulan dibanding lahan pembanding.", q: "Pernyataan yang paling memperkuat kesimpulan peneliti adalah …",
      ok: "Sebelum percobaan, kadar unsur hara lahan yang diberi pupuk X dan lahan pembanding sama", no: ["Pupuk X harganya lebih mahal dari pupuk biasa", "Lahan yang diberi pupuk X juga lebih sering disiram", "Pupuk X memiliki bau yang menyengat", "Pupuk X dijual di seluruh provinsi"],
      b: "Kondisi awal yang sama memastikan perbedaan hasil berasal dari pupuk X. \"Lebih sering disiram\" justru memperlemah." },
    { s: "Memperlemah argumen", t: "Jumlah pengunjung perpustakaan daerah naik 50% setelah perpustakaan memasang Wi-Fi gratis. Pengelola menyimpulkan Wi-Fi gratis adalah penyebab naiknya pengunjung.", q: "Pernyataan yang paling memperlemah kesimpulan tersebut adalah …",
      ok: "Pada bulan yang sama, sekolah-sekolah di sekitar perpustakaan mewajibkan siswa mengerjakan tugas di perpustakaan", no: ["Kecepatan Wi-Fi perpustakaan mencapai 50 Mbps", "Perpustakaan sudah buka pada hari Sabtu sejak lama", "Sebagian besar pengunjung membawa ponsel", "Perpustakaan di kota lain juga memasang Wi-Fi"],
      b: "Kewajiban dari sekolah adalah penyebab lain yang terjadi bersamaan, sehingga kenaikan pengunjung belum tentu karena Wi-Fi." },
    { s: "Generalisasi", t: "Dari 200 petani responden di Jawa Barat yang menggunakan aplikasi informasi harga, 170 orang menyatakan dapat menjual hasil panen dengan harga lebih baik.", q: "Kesimpulan yang paling tepat adalah …",
      ok: "Sebagian besar petani responden merasa terbantu aplikasi informasi harga saat menjual hasil panen", no: ["Semua petani di Indonesia menggunakan aplikasi informasi harga", "Aplikasi tersebut pasti menaikkan harga gabah nasional", "Sebanyak 30 petani responden menjual hasil panen dengan rugi", "Petani yang tidak memakai aplikasi selalu menjual dengan harga murah"],
      b: "170 dari 200 = 85% → \"sebagian besar responden\". Sisa 30 orang hanya tidak menyatakan harga lebih baik, bukan berarti rugi." },
    { s: "Sebab-akibat", t: "Setelah jalan desa diperbaiki, waktu angkut hasil panen ke pasar kecamatan berkurang dari 2 jam menjadi 40 menit dan jumlah sayur yang rusak selama pengangkutan menurun.", q: "Akibat yang paling mungkin terjadi selanjutnya adalah …",
      ok: "Kerugian petani akibat sayur rusak berkurang", no: ["Harga sayur di seluruh provinsi turun", "Petani berhenti menanam sayur", "Jumlah pasar kecamatan bertambah", "Petani tidak lagi membutuhkan kendaraan angkut"],
      b: "Sayur rusak berkurang → kerugian karena sayur rusak berkurang. Opsi lain terlalu jauh dari data." },
    { s: "Analogi induktif", t: "Benih padi varietas M terbukti tahan wereng di lima kabupaten dataran rendah di Jawa Tengah.", q: "Kesimpulan yang paling kuat adalah …",
      ok: "Benih varietas M kemungkinan juga tahan wereng di kabupaten dataran rendah lain yang kondisinya serupa", no: ["Benih varietas M pasti tahan terhadap semua jenis hama", "Benih varietas M pasti cocok ditanam di dataran tinggi", "Wereng tidak ditemukan di Jawa Tengah", "Benih varietas lain tidak ada yang tahan wereng"],
      b: "Perluasan yang wajar hanya ke daerah dengan kondisi serupa (dataran rendah), dengan kata \"kemungkinan\". Dataran tinggi dan \"semua hama\" melampaui data." },
    { s: "Memperkuat argumen", t: "Kepala dinas berpendapat bahwa penyuluhan langsung lebih efektif daripada brosur untuk meningkatkan penggunaan pupuk berimbang.", q: "Data yang paling memperkuat pendapat tersebut adalah …",
      ok: "Di desa yang mendapat penyuluhan langsung, penggunaan pupuk berimbang naik 40%, sedangkan di desa serupa yang hanya mendapat brosur naik 5%", no: ["Biaya mencetak brosur lebih murah", "Jumlah penyuluh lapangan terbatas", "Brosur dicetak dengan desain berwarna", "Pupuk berimbang lebih mahal daripada pupuk biasa"],
      b: "Pendapat tentang efektivitas paling kuat didukung data perbandingan hasil pada kondisi serupa." },
    { s: "Memperlemah argumen", t: "Kantor X mencatat penggunaan kertas turun 60% setelah menerapkan tanda tangan elektronik. Pimpinan menyimpulkan tanda tangan elektronik adalah penyebab utama penurunan itu.", q: "Pernyataan yang paling memperlemah kesimpulan tersebut adalah …",
      ok: "Pada tahun yang sama, separuh pegawai Kantor X dipindahkan ke kantor cabang lain", no: ["Tanda tangan elektronik sudah diatur dalam peraturan", "Kertas dibeli dari pemasok yang sama setiap tahun", "Pegawai mengikuti pelatihan tanda tangan elektronik", "Kantor lain belum menerapkan tanda tangan elektronik"],
      b: "Pegawai berkurang separuh → kebutuhan kertas wajar turun drastis. Ini penyebab lain yang bersaing." },
    { s: "Sebab-akibat", t: "Tiga minggu setelah pemupukan, daun tanaman di petak A menguning, sedangkan petak B yang tidak dipupuk tetap hijau. Semua kondisi lain di kedua petak sama.", q: "Kesimpulan yang paling mungkin adalah …",
      ok: "Pupuk yang diberikan di petak A berpengaruh terhadap menguningnya daun", no: ["Petak B diberi air lebih banyak daripada petak A", "Semua jenis pupuk menyebabkan daun menguning", "Tanaman di petak A tertular penyakit dari petak B", "Daun menguning karena musim kemarau"],
      b: "Satu-satunya perbedaan kedua petak adalah pemupukan, jadi pupuk paling mungkin berpengaruh. \"Semua jenis pupuk\" terlalu luas; opsi lain bertentangan dengan \"kondisi lain sama\"." },
    { s: "Generalisasi", t: "Dari 10 hari ketika hujan turun sebelum pukul 06.00, kereta pagi terlambat 8 kali. Dari 10 hari tanpa hujan, kereta pagi hanya terlambat 1 kali.", q: "Kesimpulan yang paling tepat adalah …",
      ok: "Hujan sebelum pukul 06.00 cenderung berkaitan dengan keterlambatan kereta pagi", no: ["Kereta pagi pasti terlambat jika hujan turun", "Keterlambatan kereta hanya disebabkan oleh hujan", "Kereta pagi tidak pernah terlambat pada hari cerah", "Hujan tidak berpengaruh terhadap jadwal kereta"],
      b: "8 dari 10 vs 1 dari 10 → ada kecenderungan kuat, tetapi tidak \"pasti\" (2 kali tidak terlambat) dan bukan satu-satunya sebab (1 kali terlambat tanpa hujan)." },
    { s: "Pernyataan paling mungkin benar", t: "Di sebuah balai penyuluhan, setiap petani yang mengikuti sekolah lapang selama satu musim mampu menyusun rencana tanam. Sebagian besar petani yang mampu menyusun rencana tanam memperoleh hasil panen di atas rata-rata desa.", q: "Pernyataan yang paling mungkin benar adalah …",
      ok: "Banyak peserta sekolah lapang berpeluang memperoleh hasil panen di atas rata-rata desa", no: ["Semua peserta sekolah lapang pasti panen di atas rata-rata desa", "Petani yang panen di atas rata-rata pasti mengikuti sekolah lapang", "Petani yang tidak ikut sekolah lapang tidak bisa menyusun rencana tanam", "Sekolah lapang tidak berhubungan dengan hasil panen"],
      b: "Peserta → mampu menyusun rencana; sebagian besar yang mampu → panen di atas rata-rata. Maka peserta <i>berpeluang</i> besar, tetapi tidak pasti semuanya." },
  ];
  R("induktif", { nama: "Penalaran induktif", kat: "verbal", grup: "Verbal", desc: "Generalisasi, sebab-akibat, memperkuat/memperlemah argumen, analogi induktif (materi disorot 2026)", gen() {
    const it = IND[ri(0, IND.length - 1)];
    const op = opts(it.ok, it.no);
    return { sub: "Penalaran induktif (" + it.s.toLowerCase() + ")", t: `<p>${it.t}</p><p>${it.q}</p>`, ...op, b: `<p>${it.b}</p><p>Jawaban: <b>${it.ok}</b>.</p>` };
  } });

  // ===================================================== ANALITIS (dengan pemecah otomatis)
  const ORANG = ["Ani", "Budi", "Citra", "Dedi", "Eka", "Fajar", "Gita", "Hadi", "Indah", "Joko", "Lina", "Rudi", "Sari", "Tono", "Vina", "Wawan"];
  function perms(a) { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x, ...p]))); return out; }
  const pos = (perm, x) => perm.indexOf(x);

  function solve(names, allClues, askFn, minClues = 3, maxClues = 6) {
    const all = perms(names);
    const ok = (perm, cl) => cl.every(c => c.f(perm));
    const answers = (cl) => new Set(all.filter(p => ok(p, cl)).map(askFn));
    let chosen = [];
    let cand = all;
    for (const c of shuffle(allClues)) {
      const next = cand.filter(c.f);
      if (next.length < cand.length) { chosen.push(c); cand = next; }
      if (new Set(cand.map(askFn)).size === 1) break;
    }
    if (new Set(cand.map(askFn)).size !== 1) throw 0;
    for (let i = chosen.length - 1; i >= 0; i--) {
      const tryCl = chosen.slice(0, i).concat(chosen.slice(i + 1));
      if (answers(tryCl).size === 1) chosen = tryCl;
    }
    if (chosen.length < minClues || chosen.length > maxClues) throw 0;
    return { clues: chosen, sols: all.filter(p => ok(p, chosen)) };
  }

  R("analitis", { nama: "Analitis (posisi & urutan)", kat: "verbal", grup: "Verbal", desc: "Duduk berjajar, urutan peringkat; dibuat dengan pemecah otomatis sehingga jawaban pasti tunggal", gen() {
    const n = pick([5, 5, 6]);
    const names = sample(ORANG, n);
    const real = shuffle(names);
    if (chance(0.6)) {
      // ---- duduk berjajar
      const P = x => pos(real, x);
      const C = [];
      names.forEach(x => {
        const px = P(x);
        if (px === 0) C.push({ t: `${x} duduk paling kiri.`, f: p => pos(p, x) === 0, fix: 1, seat: 0 });
        else if (px === n - 1) C.push({ t: `${x} duduk paling kanan.`, f: p => pos(p, x) === n - 1, fix: 1, seat: n - 1 });
        else { C.push({ t: `${x} tidak duduk di ujung.`, f: p => pos(p, x) > 0 && pos(p, x) < n - 1 }); C.push({ t: `${x} duduk di kursi nomor ${px + 1}.`, f: p => pos(p, x) === px, fix: 1, seat: px }); }
        names.forEach(y => {
          if (x === y) return;
          const py = P(y);
          if (px === py - 1) C.push({ t: `${x} duduk tepat di sebelah kiri ${y}.`, f: p => pos(p, x) === pos(p, y) - 1, pair: [x, y] });
          if (px < py && x < y) C.push({ t: `${x} duduk di sebelah kiri ${y} (tidak harus bersebelahan).`, f: p => pos(p, x) < pos(p, y) });
          if (x < y && Math.abs(px - py) > 1) C.push({ t: `${x} tidak duduk bersebelahan dengan ${y}.`, f: p => Math.abs(pos(p, x) - pos(p, y)) > 1 });
          if (x < y && Math.abs(px - py) === 2) C.push({ t: `Ada tepat satu orang di antara ${x} dan ${y}.`, f: p => Math.abs(pos(p, x) - pos(p, y)) === 2 });
        });
        if (px > 0 && px < n - 1) { const a = real[px - 1], b = real[px + 1]; C.push({ t: `${x} duduk di antara ${a} dan ${b}.`, f: p => { const q = pos(p, x); return q > 0 && q < n - 1 && [p[q - 1], p[q + 1]].sort().join() === [a, b].sort().join(); } }); }
      });
      const clues0 = C.filter(c => !c.fix).concat(shuffle(C.filter(c => c.fix)).slice(0, 1));
      const qt = pick(["kursi", "kanan", "ujungKanan"]);
      let ask, tanya, right, seatAsked = -1, X = null;
      if (qt === "kursi") { const k = ri(0, n - 1); seatAsked = k; ask = p => p[k]; tanya = `Siapa yang duduk di kursi nomor ${k + 1}?`; right = real[k]; }
      else if (qt === "ujungKanan") { seatAsked = n - 1; ask = p => p[n - 1]; tanya = "Siapa yang duduk paling kanan?"; right = real[n - 1]; }
      else { const xi = ri(0, n - 2); X = real[xi]; ask = p => (pos(p, X) < n - 1 ? p[pos(p, X) + 1] : "-"); tanya = `Siapa yang duduk tepat di sebelah kanan ${X}?`; right = real[xi + 1]; }
      // jangan pakai petunjuk yang langsung membocorkan jawaban
      const usable = clues0.filter(c => !(c.seat === seatAsked) && !(c.pair && c.pair[0] === X && c.pair[1] === right));
      const { clues, sols } = solve(names, usable, ask);
      const others = names.filter(x => x !== right);
      const op = opts(right, shuffle(others));
      const kotak = s => s.map(x => `[${x}]`).join("");
      return { sub: "Analitis (posisi duduk)", t: `<p>${n} orang pegawai, yaitu ${names.slice().sort().join(", ")}, duduk berjajar pada kursi nomor 1 sampai ${n} dari kiri ke kanan.</p><ul>${clues.map(c => `<li>${c.t}</li>`).join("")}</ul><p>${tanya}</p>`, ...op,
        b: `<p>Langkah: tulis informasi pasti dulu, lalu informasi "tepat di sebelah", terakhir informasi "tidak" untuk mencoret kemungkinan.</p><p>Susunan yang memenuhi semua syarat${sols.length > 1 ? ` (ada ${sols.length} kemungkinan, jawabannya tetap sama)` : ""}:</p><pre class="teks">${sols.slice(0, 4).map(kotak).join("\n")}</pre><p>Jawaban: <b>${right}</b>.</p>` };
    }
    // ---- urutan peringkat
    const ATR = pick([
      { lebih: "lebih tinggi daripada", top: "paling tinggi", bot: "paling pendek", ke: k => `tertinggi ke-${k}`, judul: "tinggi badan" },
      { lebih: "datang lebih awal daripada", top: "datang paling awal", bot: "datang paling akhir", ke: k => `datang ke-${k}`, judul: "waktu kedatangan di kantor" },
      { lebih: "memperoleh nilai lebih besar daripada", top: "nilainya paling besar", bot: "nilainya paling kecil", ke: k => `peringkat ke-${k}`, judul: "nilai tes" },
    ]);
    const P = x => pos(real, x);
    const C = [];
    names.forEach(x => names.forEach(y => {
      if (x !== y && P(x) < P(y)) C.push({ t: `${x} ${ATR.lebih} ${y}.`, f: p => pos(p, x) < pos(p, y) });
      if (x !== y && P(x) === P(y) - 1) C.push({ t: `${x} tepat satu urutan di atas ${y}.`, f: p => pos(p, x) === pos(p, y) - 1 });
    }));
    names.forEach(x => { if (P(x) !== 0) C.push({ t: `${x} bukan yang ${ATR.top}.`, f: p => pos(p, x) !== 0 }); if (P(x) !== n - 1) C.push({ t: `${x} bukan yang ${ATR.bot}.`, f: p => pos(p, x) !== n - 1 }); });
    const k = ri(1, n - 2);
    const { clues, sols } = solve(names, C, p => p[k], 3, 6);
    const right = real[k];
    const op = opts(right, shuffle(names.filter(x => x !== right)));
    return { sub: "Analitis (urutan)", t: `<p>Data ${ATR.judul} ${n} orang pegawai (${names.slice().sort().join(", ")}) diketahui sebagai berikut.</p><ul>${clues.map(c => `<li>${c.t}</li>`).join("")}</ul><p>Siapa yang ${ATR.ke(k + 1)}?</p>`, ...op,
      b: `<p>Ubah setiap pernyataan menjadi tanda &gt; lalu gabungkan menjadi satu rantai (yang di depan = urutan ke-1).</p><p>Urutan yang memenuhi${sols.length > 1 ? ` (ada ${sols.length} kemungkinan, jawabannya tetap sama)` : ""}:</p><pre class="teks">${sols.slice(0, 4).map(s => s.join(" &gt; ")).join("\n")}</pre><p>Urutan ke-${k + 1}: <b>${right}</b>.</p>` };
  } });

  // ===================================================== ANALOGI KATA (cadangan kisi-kisi)
  const ANL = [
    ["PETANI", "CANGKUL", "PENJAHIT", "JARUM", ["KAIN", "BAJU", "TOKO", "MODE"], "pekerja : alat yang dipakai bekerja"],
    ["DOKTER", "PASIEN", "GURU", "MURID", ["SEKOLAH", "BUKU", "KELAS", "PAPAN TULIS"], "profesi : orang yang dilayani"],
    ["AIR", "HAUS", "MAKANAN", "LAPAR", ["KENYANG", "PIRING", "NASI", "MINUM"], "sesuatu : keadaan yang dihilangkannya"],
    ["GELAP", "TERANG", "BASAH", "KERING", ["LEMBAP", "AIR", "HUJAN", "DINGIN"], "lawan kata (antonim)"],
    ["MOBIL", "BENSIN", "MANUSIA", "MAKANAN", ["PAKAIAN", "RUMAH", "OLAHRAGA", "TIDUR"], "sesuatu : sumber energinya"],
    ["PADI", "BERAS", "KEDELAI", "TEMPE", ["SAWAH", "KACANG", "PETANI", "BIJI"], "bahan : hasil olahan"],
    ["BUNGA", "MAWAR", "BURUNG", "MERPATI", ["SAYAP", "SANGKAR", "TERBANG", "TELUR"], "golongan umum : contoh anggotanya"],
    ["MATA", "MELIHAT", "TELINGA", "MENDENGAR", ["SUARA", "MUSIK", "ANTING", "TULI"], "organ : fungsinya"],
    ["RODA", "MOBIL", "SAYAP", "PESAWAT", ["PILOT", "BANDARA", "TERBANG", "AWAN"], "bagian : keseluruhan"],
    ["HAKIM", "PENGADILAN", "DOKTER", "RUMAH SAKIT", ["OBAT", "PERAWAT", "PASIEN", "STETOSKOP"], "profesi : tempat bekerja"],
    ["KAMBING", "RUMPUT", "HARIMAU", "DAGING", ["HUTAN", "BELANG", "TARING", "KANDANG"], "hewan : makanannya"],
    ["PENA", "MENULIS", "GUNTING", "MEMOTONG", ["KERTAS", "TAJAM", "BESI", "MELIPAT"], "alat : fungsinya"],
    ["HANGAT", "PANAS", "SEJUK", "DINGIN", ["BEKU", "ES", "SALJU", "KERING"], "tingkatan (lemah : kuat)"],
    ["KAYU", "MEJA", "BENANG", "KAIN", ["JARUM", "PENJAHIT", "WOL", "GULUNGAN"], "bahan : barang jadi"],
    ["CERDAS", "PANDAI", "RAJIN", "TEKUN", ["MALAS", "PINTAR", "BEKERJA", "LELAH"], "persamaan kata (sinonim)"],
    ["BESAR", "KECIL", "LUAS", "SEMPIT", ["LEBAR", "BESAR", "PANJANG", "DALAM"], "lawan kata (antonim)"],
    ["LAPAR", "MAKAN", "MENGANTUK", "TIDUR", ["BANTAL", "MALAM", "LELAH", "KASUR"], "keadaan : tindakan untuk mengatasinya"],
    ["NELAYAN", "LAUT", "PETANI", "SAWAH", ["PADI", "CANGKUL", "KERBAU", "PANEN"], "pekerja : tempat bekerja"],
    ["TELUR", "AYAM", "SUSU", "SAPI", ["KEJU", "GELAS", "PUTIH", "MENTEGA"], "hasil : hewan penghasilnya"],
    ["TERMOMETER", "SUHU", "TIMBANGAN", "BERAT", ["PASAR", "PEDAGANG", "BESI", "SAYUR"], "alat ukur : yang diukur"],
    ["ARSITEK", "GEDUNG", "PENULIS", "BUKU", ["PENA", "PERPUSTAKAAN", "MEMBACA", "KERTAS"], "pembuat : karyanya"],
    ["SEMUT", "SERANGGA", "PAUS", "MAMALIA", ["IKAN", "LAUT", "BESAR", "SAMUDRA"], "hewan : golongannya (jebakan: paus bukan ikan)"],
    ["SEPATU", "KAKI", "TOPI", "KEPALA", ["RAMBUT", "PANAS", "MATAHARI", "KAIN"], "benda : bagian tubuh tempat dipakai"],
    ["JAKARTA", "INDONESIA", "TOKYO", "JEPANG", ["OSAKA", "ASIA", "SAKURA", "SAMURAI"], "ibu kota : negaranya"],
    ["GURU", "MENGAJAR", "DOKTER", "MENGOBATI", ["RUMAH SAKIT", "OBAT", "PASIEN", "SAKIT"], "profesi : kegiatan utamanya"],
    ["BAJU", "LEMARI", "BUKU", "RAK", ["MEMBACA", "HALAMAN", "PENULIS", "KERTAS"], "benda : tempat menyimpannya"],
    ["MERAH", "WARNA", "SEGITIGA", "BANGUN DATAR", ["SUDUT", "TIGA", "SISI", "LANCIP"], "anggota : kategorinya"],
    ["API", "PANAS", "ES", "DINGIN", ["AIR", "BEKU", "KULKAS", "BATU"], "benda : sifatnya"],
    ["PILOT", "PESAWAT", "MASINIS", "KERETA", ["STASIUN", "REL", "KONDEKTUR", "PENUMPANG"], "pengemudi : kendaraannya"],
    ["BENIH", "POHON", "TELUR", "ANAK AYAM", ["INDUK", "SARANG", "KANDANG", "CANGKANG"], "asal : hasil pertumbuhannya"],
  ];
  R("analogiKata", { nama: "Analogi kata (verbal)", kat: "verbal", grup: "Verbal", desc: "Hubungan kata A : B = C : ? (cadangan: masih sering muncul di tryout)", gen() {
    const [A, B, C, D, ds, rel] = pick(ANL);
    const full = chance(0.35);
    if (full) {
      const others = ANL.filter(x => x[0] !== A && x[5] !== rel);
      const op = opts(`${C} : ${D}`, shuffle(others).slice(0, 4).map(x => `${x[0]} : ${x[1]}`));
      return { sub: "Analogi kata", t: `<p>Pasangan kata yang memiliki hubungan paling mirip dengan <b>${A} : ${B}</b> adalah …</p>`, ...op,
        b: `<p>Kalimat penghubung: hubungan <b>${rel}</b>.</p><p>Pasangan yang hubungannya sama: <b>${C} : ${D}</b>.</p><p class="small muted">Trik: buat kalimat dari pasangan soal, lalu uji kalimat yang sama ke setiap opsi.</p>` };
    }
    const op = opts(D, ds);
    return { sub: "Analogi kata", t: `<p><b>${A} : ${B} = ${C} : …</b></p>`, ...op,
      b: `<p>Hubungan ${A} dengan ${B}: <b>${rel}</b>.</p><p>Hubungan yang sama untuk ${C} → <b>${D}</b>.</p><p class="small muted">Trik: buat kalimat penghubung dari pasangan pertama, lalu uji ke tiap opsi.</p>` };
  } });
})();
