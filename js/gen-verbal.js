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
  const V2 = () => GEN.U.ver() >= 2;
  const RANTAI2 = [
    [["kurs rupiah melemah", "kurs rupiah tidak melemah"], ["harga barang impor naik", "harga barang impor tidak naik"], ["daya beli masyarakat turun", "daya beli masyarakat tidak turun"]],
    [["Dina rajin berolahraga", "Dina tidak rajin berolahraga"], ["tubuh Dina bugar", "tubuh Dina tidak bugar"], ["Dina jarang sakit", "Dina tidak jarang sakit"]],
    [["jalan tol dibuka", "jalan tol tidak dibuka"], ["waktu tempuh antarkota berkurang", "waktu tempuh antarkota tidak berkurang"], ["biaya distribusi barang turun", "biaya distribusi barang tidak turun"]],
    [["sistem diperbarui", "sistem tidak diperbarui"], ["celah keamanan tertutup", "celah keamanan tidak tertutup"], ["data pengguna aman", "data pengguna tidak aman"]],
    [["toko memberi diskon besar", "toko tidak memberi diskon besar"], ["pengunjung toko bertambah", "pengunjung toko tidak bertambah"], ["omzet toko meningkat", "omzet toko tidak meningkat"]],
    [["Arif lulus seleksi administrasi", "Arif tidak lulus seleksi administrasi"], ["Arif mengikuti SKD", "Arif tidak mengikuti SKD"], ["Arif belajar soal TIU setiap hari", "Arif tidak belajar soal TIU setiap hari"]],
    [["hutan ditebang secara liar", "hutan tidak ditebang secara liar"], ["daerah resapan air berkurang", "daerah resapan air tidak berkurang"], ["risiko banjir meningkat", "risiko banjir tidak meningkat"]],
    [["bus datang terlambat", "bus tidak datang terlambat"], ["Maya naik ojek", "Maya tidak naik ojek"], ["pengeluaran Maya bertambah", "pengeluaran Maya tidak bertambah"]],
    [["suku bunga naik", "suku bunga tidak naik"], ["cicilan kredit bertambah", "cicilan kredit tidak bertambah"], ["penjualan rumah menurun", "penjualan rumah tidak menurun"]],
    [["rapat dimulai tepat waktu", "rapat tidak dimulai tepat waktu"], ["semua agenda terbahas", "tidak semua agenda terbahas"], ["notulen selesai hari itu", "notulen tidak selesai hari itu"]],
    [["stok vaksin tersedia", "stok vaksin tidak tersedia"], ["imunisasi berjalan sesuai jadwal", "imunisasi tidak berjalan sesuai jadwal"], ["kasus campak menurun", "kasus campak tidak menurun"]],
    [["Tono menabung setiap bulan", "Tono tidak menabung setiap bulan"], ["Tono dapat membeli laptop", "Tono tidak dapat membeli laptop"], ["Tono mengikuti kursus desain", "Tono tidak mengikuti kursus desain"]],
    [["permintaan ekspor meningkat", "permintaan ekspor tidak meningkat"], ["pabrik menambah jam produksi", "pabrik tidak menambah jam produksi"], ["karyawan mendapat upah lembur", "karyawan tidak mendapat upah lembur"]],
    [["listrik desa tersambung", "listrik desa tidak tersambung"], ["warga dapat menggunakan pompa air", "warga tidak dapat menggunakan pompa air"], ["sawah dapat ditanami dua kali setahun", "sawah tidak dapat ditanami dua kali setahun"]],
  ];
  const BENDA2 = ["guru honorer", "pengguna transportasi umum", "pelari maraton", "peserta lomba", "pemilik UMKM", "relawan bencana", "pelanggan PDAM", "penonton konser", "anggota pramuka", "pengunjung museum", "pegawai kontrak", "pemegang SIM A"];
  const rantai = () => (V2() ? RANTAI.concat(RANTAI2) : RANTAI);
  const benda = () => (V2() ? BENDA.concat(BENDA2) : BENDA);
  const BENDA = ["pegawai bagian data", "peserta pelatihan", "pemegang sertifikat komputer", "anggota koperasi", "penerima beasiswa", "pengguna aplikasi e-office", "petani milenial", "penyuluh pertanian", "pembaca koran", "pemain bulu tangkis", "penggemar kopi", "pengendara sepeda", "lulusan SMK", "pegawai teladan", "peserta rapat", "pemilik kebun"];

  const jika = (a, b) => `Jika ${a}, maka ${b}.`;
  const prem = arr => `<ol class="premis">${arr.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const qSilo = (premis, tanya = "Kesimpulan yang tepat dari pernyataan-pernyataan di atas adalah …") => `<p>Perhatikan pernyataan berikut.</p>${prem(premis)}<p>${tanya}</p>`;

  R("silogisme", { nama: "Silogisme & logika", kat: "verbal", grup: "Verbal", desc: "Modus ponens/tollens, silogisme berantai, negasi, ekuivalensi, silogisme kategoris (semua/sebagian/tidak ada)", gen() {
    const tipe = pick(["ponens", "tollens", "hipotetis", "salah", "disjungsi", "negasi", "negasi", "ekuivalen", "kategori", "kategori", "kategori"]);
    const [[p, np], [q, nq], [r, nr]] = pick(rantai());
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
      const [A, B] = sample(benda(), 2);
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
    const [A, B, C] = sample(benda(), 3);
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
  const ANL2 = [
    ["GUNTING", "RAMBUT", "GERGAJI", "KAYU", ["PAKU", "TUKANG", "PALU", "MEJA"], "alat : benda yang dipotongnya"],
    ["PENYAIR", "PUISI", "KOMPONIS", "LAGU", ["PIANO", "PENYANYI", "NADA", "KONSER"], "pembuat : karyanya"],
    ["SISIR", "RAMBUT", "SIKAT GIGI", "GIGI", ["PASTA", "MULUT", "SABUN", "AIR"], "alat : bagian tubuh yang dirawat"],
    ["KOMPAS", "ARAH", "JAM", "WAKTU", ["DINDING", "JARUM", "ALARM", "BATERAI"], "alat : yang ditunjukkannya"],
    ["LEBAH", "MADU", "ULAT SUTRA", "BENANG SUTRA", ["DAUN MURBEI", "KEPOMPONG", "KUPU-KUPU", "SARANG"], "hewan : hasilnya yang dimanfaatkan manusia"],
    ["DOKTER", "STETOSKOP", "FOTOGRAFER", "KAMERA", ["FOTO", "STUDIO", "MODEL", "ALBUM"], "profesi : alat kerjanya"],
    ["SEMEN", "BETON", "TEPUNG", "ROTI", ["GANDUM", "OVEN", "PABRIK", "TOKO"], "bahan : hasil olahan"],
    ["AYAM", "BERKOKOK", "ANJING", "MENGGONGGONG", ["MENGEONG", "MENGGIGIT", "EKOR", "SETIA"], "hewan : suaranya"],
    ["MALAM", "BULAN", "SIANG", "MATAHARI", ["TERANG", "PANAS", "BINTANG", "PAGI"], "waktu : benda langit yang tampak"],
    ["KAKI", "SEPATU", "TANGAN", "SARUNG TANGAN", ["JARI", "CINCIN", "KUKU", "GELANG"], "bagian tubuh : pelindungnya"],
    ["UANG", "DOMPET", "AIR", "EMBER", ["SUNGAI", "HUJAN", "MINUM", "KERAN"], "benda : wadahnya"],
    ["MASINIS", "KERETA API", "NAKHODA", "KAPAL", ["LAUT", "PELABUHAN", "AWAK", "JANGKAR"], "pengemudi : kendaraannya"],
    ["RAJIN", "PANDAI", "HEMAT", "KAYA", ["MISKIN", "BOROS", "UANG", "BANK"], "sebab : akibat"],
    ["GULA", "MANIS", "GARAM", "ASIN", ["LAUT", "PUTIH", "DAPUR", "KRISTAL"], "benda : rasanya"],
    ["BELAJAR", "PANDAI", "BEROLAHRAGA", "SEHAT", ["LARI", "SEPATU", "LAPANGAN", "PELATIH"], "kegiatan : hasilnya"],
    ["SINGA", "KARNIVORA", "SAPI", "HERBIVORA", ["MAMALIA", "RUMPUT", "SUSU", "OMNIVORA"], "hewan : jenis makanannya"],
    ["MINYAK", "MENGGORENG", "AIR", "MEREBUS", ["MINUM", "DINGIN", "PANCI", "KOMPOR"], "bahan : cara memasak dengannya"],
    ["KATAK", "AMFIBI", "ULAR", "REPTIL", ["BISA", "MELATA", "SAWAH", "MAMALIA"], "hewan : golongannya"],
    ["POLISI", "PENJAHAT", "DOKTER", "PENYAKIT", ["RUMAH SAKIT", "OBAT", "PERAWAT", "SEHAT"], "pihak : yang diberantasnya"],
    ["BANDUNG", "JAWA BARAT", "MEDAN", "SUMATRA UTARA", ["ACEH", "PADANG", "DANAU TOBA", "RIAU"], "ibu kota provinsi : provinsinya"],
    ["DETIK", "MENIT", "SENTIMETER", "METER", ["MILIMETER", "INCI", "PANJANG", "PENGGARIS"], "satuan : satuan yang lebih besar di atasnya"],
    ["TELINGA", "ANTING", "LEHER", "KALUNG", ["DASI", "BAJU", "KEPALA", "SYAL"], "bagian tubuh : perhiasannya"],
    ["SUTRADARA", "FILM", "ARSITEK", "BANGUNAN", ["SEMEN", "TUKANG", "GAMBAR", "KONTRAKTOR"], "perancang : hasil karyanya"],
    ["PADI", "LUMBUNG", "MOBIL", "GARASI", ["JALAN", "BENSIN", "SOPIR", "BENGKEL"], "benda : tempat menyimpannya"],
    ["SEMBUH", "SAKIT", "LULUS", "GAGAL", ["UJIAN", "SEKOLAH", "NILAI", "BELAJAR"], "lawan kata (antonim)"],
    ["BINTANG", "GALAKSI", "PULAU", "KEPULAUAN", ["LAUT", "PANTAI", "PASIR", "NELAYAN"], "anggota : kumpulannya"],
    ["KOKI", "DAPUR", "GURU", "KELAS", ["MURID", "PAPAN", "BUKU", "PELAJARAN"], "profesi : tempat bekerja"],
    ["NOVEL", "BAB", "LAGU", "BAIT", ["NADA", "PENYANYI", "MUSIK", "IRAMA"], "karya : bagiannya"],
    ["MEMBACA", "BUKU", "MENONTON", "FILM", ["BIOSKOP", "LAYAR", "AKTOR", "TIKET"], "kegiatan : objeknya"],
    ["SERAGAM", "SEKOLAH", "TOGA", "WISUDA", ["KAMPUS", "MAHASISWA", "TOPI", "IJAZAH"], "pakaian : acara/tempat memakainya"],
    ["KUNCI", "GEMBOK", "SANDI", "AKUN", ["LAPTOP", "INTERNET", "LAYAR", "KATA"], "pembuka : yang dibukanya"],
    ["HULU", "HILIR", "AWAL", "AKHIR", ["MULAI", "TENGAH", "PERTAMA", "PROSES"], "lawan kata (antonim)"],
  ];
  const anl = () => (V2() ? ANL.concat(ANL2) : ANL);
  R("analogiKata", { nama: "Analogi kata (verbal)", kat: "verbal", grup: "Verbal", desc: "Hubungan kata A : B = C : ? (cadangan: masih sering muncul di tryout)", gen() {
    const [A, B, C, D, ds, rel] = pick(anl());
    const full = chance(0.35);
    if (full) {
      const others = anl().filter(x => x[0] !== A && x[5] !== rel);
      const op = opts(`${C} : ${D}`, shuffle(others).slice(0, 4).map(x => `${x[0]} : ${x[1]}`));
      return { sub: "Analogi kata", t: `<p>Pasangan kata yang memiliki hubungan paling mirip dengan <b>${A} : ${B}</b> adalah …</p>`, ...op,
        b: `<p>Kalimat penghubung: hubungan <b>${rel}</b>.</p><p>Pasangan yang hubungannya sama: <b>${C} : ${D}</b>.</p><p class="small muted">Trik: buat kalimat dari pasangan soal, lalu uji kalimat yang sama ke setiap opsi.</p>` };
    }
    const op = opts(D, ds);
    return { sub: "Analogi kata", t: `<p><b>${A} : ${B} = ${C} : …</b></p>`, ...op,
      b: `<p>Hubungan ${A} dengan ${B}: <b>${rel}</b>.</p><p>Hubungan yang sama untuk ${C} → <b>${D}</b>.</p><p class="small muted">Trik: buat kalimat penghubung dari pasangan pertama, lalu uji ke tiap opsi.</p>` };
  } });

  // =====================================================================
  // VARIASI TAMBAHAN (versi 2): induktif berbasis skenario, analitis baru,
  // silogisme campuran. Soal lama (versi 1) tidak berubah.
  // =====================================================================

  // ---------- Penalaran induktif: skenario × 5 bentuk pertanyaan ----------
  const SKEN = [
    { p: [20, 45], ctx: p => `Setelah lima kantor kecamatan menerapkan absensi digital berbasis wajah, angka keterlambatan pegawai di kantor-kantor tersebut turun ${p}% dalam enam bulan.`,
      pihak: "Kepala daerah", claim: "absensi digital berbasis wajah menurunkan keterlambatan pegawai",
      kes: "Absensi digital berbasis wajah cenderung menurunkan keterlambatan pegawai di kelima kantor kecamatan tersebut",
      salah: ["Semua pegawai di kelima kantor tersebut kini selalu datang tepat waktu", "Absensi digital pasti menurunkan keterlambatan di semua instansi pemerintah", "Sebelum absensi digital, semua pegawai selalu terlambat", "Keterlambatan pegawai hanya disebabkan oleh sistem absensi manual"],
      kuat: ["Kantor kecamatan lain yang kondisinya serupa tetapi masih memakai absensi manual tidak mengalami penurunan keterlambatan pada periode yang sama", "Tidak ada perubahan jam kerja, aturan sanksi, maupun jumlah pegawai di kelima kantor selama periode tersebut"],
      lemah: ["Pada periode yang sama, jam masuk kantor di kelima kecamatan dimundurkan 30 menit", "Pada bulan yang sama, pemerintah daerah mulai memotong tunjangan pegawai yang terlambat"],
      netral: ["Alat absensi digital dibeli dari pemasok dalam negeri", "Kelima kantor kecamatan berada di kabupaten yang sama", "Sebagian pegawai lebih senang memakai absensi digital", "Absensi digital juga mencatat jam pulang pegawai", "Pegawai kantor kecamatan rata-rata berusia 35 tahun"],
      asumsi: "Tidak ada perubahan lain selama periode tersebut yang berpengaruh besar terhadap keterlambatan pegawai",
      an: { ctx: "Kecamatan F memiliki jumlah pegawai, budaya kerja, dan jarak tempuh pegawai yang mirip dengan kelima kecamatan tersebut, tetapi belum menerapkan absensi digital.", ok: "Jika Kecamatan F menerapkan absensi digital, keterlambatan pegawainya kemungkinan besar juga menurun", no: ["Keterlambatan pegawai Kecamatan F pasti turun tepat dengan persentase yang sama", "Pegawai Kecamatan F tidak pernah terlambat", "Absensi digital tidak akan berpengaruh apa pun di Kecamatan F", "Kecamatan F tidak perlu mencatat kehadiran pegawai"] } },
    { p: [25, 50], ctx: p => `Setelah mengikuti pelatihan pengolahan data dengan spreadsheet selama dua minggu, 40 staf administrasi di sebuah dinas menyelesaikan rekap laporan bulanan ${p}% lebih cepat dibanding sebelum pelatihan.`,
      pihak: "Kepala dinas", claim: "pelatihan spreadsheet mempercepat penyusunan rekap laporan",
      kes: "Pelatihan spreadsheet cenderung mempercepat penyusunan rekap laporan staf administrasi di dinas tersebut",
      salah: ["Semua staf di dinas tersebut kini tidak pernah terlambat menyerahkan laporan", "Pelatihan spreadsheet pasti mempercepat semua jenis pekerjaan kantor", "Staf yang tidak ikut pelatihan pasti bekerja lambat", "Kecepatan menyusun laporan hanya ditentukan oleh pelatihan"],
      kuat: ["Staf administrasi di dinas lain dengan beban kerja serupa yang tidak mengikuti pelatihan tidak menjadi lebih cepat dalam periode yang sama", "Format dan jumlah laporan bulanan sebelum dan sesudah pelatihan tidak berubah"],
      lemah: ["Sejak bulan yang sama, jumlah item yang harus direkap dalam laporan bulanan dikurangi separuh", "Bersamaan dengan pelatihan, dinas mengganti komputer staf dengan perangkat yang jauh lebih cepat"],
      netral: ["Pelatihan diadakan di aula dinas", "Instruktur pelatihan berasal dari perguruan tinggi negeri", "Sebagian staf administrasi berusia di atas 40 tahun", "Laporan bulanan dikirim ke kantor pusat setiap tanggal 5", "Peserta pelatihan mendapat sertifikat"],
      asumsi: "Tidak ada perubahan lain, misalnya beban atau format laporan, yang membuat penyusunan rekap menjadi lebih cepat",
      an: { ctx: "Dinas Y memiliki staf administrasi dengan jumlah, beban kerja, dan kemampuan awal yang mirip, tetapi belum mengikuti pelatihan tersebut.", ok: "Jika staf Dinas Y mengikuti pelatihan serupa, penyusunan rekap laporan mereka kemungkinan besar juga menjadi lebih cepat", no: ["Staf Dinas Y pasti menjadi lebih cepat walaupun tidak mengikuti pelatihan", "Staf Dinas Y tidak membutuhkan spreadsheet", "Pelatihan pasti tidak berpengaruh di Dinas Y karena dinasnya berbeda", "Staf Dinas Y saat ini pasti lebih cepat daripada staf dinas pertama"] } },
    { p: [8, 18], ctx: p => `Sebuah SMP mengadakan kelas tambahan matematika setiap sore selama satu semester untuk siswa kelas IX. Rata-rata nilai ujian matematika siswa kelas IX naik dari 62 menjadi ${62 + p}.`,
      pihak: "Kepala sekolah", claim: "kelas tambahan sore meningkatkan nilai matematika siswa",
      kes: "Kelas tambahan sore kemungkinan berperan meningkatkan nilai matematika siswa kelas IX di sekolah tersebut",
      salah: ["Semua siswa kelas IX mendapat nilai matematika di atas 70", "Kelas tambahan sore pasti meningkatkan nilai semua mata pelajaran", "Siswa yang tidak ikut kelas tambahan pasti mendapat nilai rendah", "Nilai matematika hanya dapat naik melalui kelas tambahan"],
      kuat: ["Siswa kelas IX yang rutin hadir di kelas tambahan mengalami kenaikan nilai jauh lebih besar daripada yang jarang hadir", "Tingkat kesulitan soal ujian sebelum dan sesudah semester tersebut setara"],
      lemah: ["Soal ujian matematika pada akhir semester jauh lebih mudah daripada ujian sebelumnya", "Pada semester yang sama, sekolah mengganti guru matematika kelas IX dengan guru berprestasi tingkat provinsi"],
      netral: ["Kelas tambahan dimulai pukul 15.00", "Sekolah tersebut memiliki enam rombongan belajar kelas IX", "Sebagian siswa pulang dengan angkutan umum", "Nilai bahasa Indonesia siswa kelas VIII stabil", "Kelas tambahan diadakan di ruang perpustakaan"],
      asumsi: "Kenaikan nilai tidak disebabkan oleh perubahan lain, seperti soal ujian yang lebih mudah",
      an: { ctx: "SMP lain di kecamatan yang sama memiliki kemampuan awal siswa dan fasilitas yang mirip.", ok: "Jika SMP tersebut mengadakan kelas tambahan serupa, nilai matematika siswanya kemungkinan juga naik", no: ["Nilai matematika siswa SMP tersebut pasti naik dengan jumlah yang sama persis", "SMP tersebut tidak perlu mengajarkan matematika", "Kelas tambahan pasti gagal di SMP tersebut", "Siswa SMP tersebut sudah pasti lebih pandai"] } },
    { p: [20, 40], ctx: p => `Di Desa Sukamaju, kader posyandu mengadakan kelas memasak makanan bergizi bagi ibu balita setiap bulan. Setelah dua tahun, persentase balita bergizi kurang di desa tersebut turun ${p}%.`,
      pihak: "Kepala puskesmas", claim: "kelas memasak makanan bergizi menurunkan jumlah balita bergizi kurang",
      kes: "Kelas memasak makanan bergizi kemungkinan ikut berperan menurunkan balita bergizi kurang di Desa Sukamaju",
      salah: ["Tidak ada lagi balita bergizi kurang di Desa Sukamaju", "Kelas memasak pasti menghapus masalah gizi di seluruh Indonesia", "Ibu yang tidak ikut kelas memasak pasti memiliki balita bergizi kurang", "Gizi balita hanya ditentukan oleh keterampilan memasak ibu"],
      kuat: ["Desa tetangga dengan kondisi ekonomi serupa yang tidak mengadakan kelas memasak tidak mengalami penurunan", "Balita dari ibu yang rutin mengikuti kelas memasak lebih jarang mengalami gizi kurang daripada balita dari ibu yang tidak ikut"],
      lemah: ["Dalam dua tahun tersebut, desa menerima bantuan paket makanan tambahan untuk semua balita setiap minggu", "Dalam periode yang sama, pendapatan sebagian besar keluarga di desa naik tajam karena pabrik baru dibuka"],
      netral: ["Kelas memasak diadakan di balai desa", "Kader posyandu di desa itu berjumlah 12 orang", "Sebagian ibu balita bekerja sebagai petani", "Desa Sukamaju berada di dataran tinggi", "Posyandu buka setiap tanggal 10"],
      asumsi: "Tidak ada program atau perubahan lain dalam dua tahun itu yang berpengaruh besar terhadap gizi balita",
      an: { ctx: "Desa Sukamakmur memiliki kondisi ekonomi, pola makan, dan jumlah balita yang mirip dengan Desa Sukamaju.", ok: "Jika Desa Sukamakmur mengadakan kelas serupa, balita bergizi kurang di sana kemungkinan juga berkurang", no: ["Balita bergizi kurang di Desa Sukamakmur pasti hilang dalam satu bulan", "Desa Sukamakmur tidak memiliki balita", "Kelas memasak pasti tidak berguna di Desa Sukamakmur", "Persentase penurunan di Desa Sukamakmur pasti sama persis"] } },
    { p: [10, 30], ctx: p => `Setelah pemerintah kota membuka koridor bus baru yang melewati Jalan Merdeka, volume kendaraan pribadi di jalan tersebut pada jam sibuk turun ${p}% dalam enam bulan.`,
      pihak: "Dinas perhubungan", claim: "koridor bus baru mengurangi penggunaan kendaraan pribadi di Jalan Merdeka",
      kes: "Koridor bus baru cenderung mengurangi kendaraan pribadi di Jalan Merdeka pada jam sibuk",
      salah: ["Kemacetan di seluruh kota sudah hilang", "Semua warga kini naik bus", "Koridor bus pasti mengurangi kendaraan pribadi di semua kota", "Kendaraan pribadi di Jalan Merdeka hanya dipakai pada jam sibuk"],
      kuat: ["Jumlah penumpang koridor bus tersebut terus naik dan sebagian besar mengaku sebelumnya memakai kendaraan pribadi", "Jalan-jalan di sekitar Jalan Merdeka tidak mengalami kenaikan volume kendaraan dalam periode tersebut"],
      lemah: ["Selama enam bulan itu, sebagian ruas Jalan Merdeka ditutup untuk perbaikan sehingga kendaraan dialihkan ke jalan lain", "Pada periode yang sama, diberlakukan aturan ganjil-genap di Jalan Merdeka"],
      netral: ["Bus koridor baru berwarna biru", "Tarif bus dibayar dengan kartu elektronik", "Jalan Merdeka memiliki empat lajur", "Sebagian halte dilengkapi atap", "Pengemudi bus wajib berseragam"],
      asumsi: "Penurunan kendaraan pribadi bukan karena kendaraan berpindah ke jalan lain atau aturan lalu lintas baru",
      an: { ctx: "Jalan Sudirman memiliki pola kemacetan dan jenis pengguna jalan yang mirip dengan Jalan Merdeka sebelum koridor bus dibuka.", ok: "Jika koridor bus serupa dibuka di Jalan Sudirman, kendaraan pribadi di sana kemungkinan juga berkurang", no: ["Jalan Sudirman pasti bebas macet dalam satu minggu", "Koridor bus di Jalan Sudirman pasti tidak ada penumpangnya", "Kendaraan pribadi di Jalan Sudirman pasti turun tepat dengan persentase yang sama", "Jalan Sudirman tidak memerlukan angkutan umum"] } },
    { p: [20, 60], ctx: p => `Sebanyak 120 pelaku UMKM keripik di Kabupaten Z mengikuti pelatihan pemasaran daring. Enam bulan kemudian, rata-rata omzet bulanan mereka naik ${p}%.`,
      pihak: "Dinas koperasi", claim: "pelatihan pemasaran daring meningkatkan omzet UMKM",
      kes: "Pelatihan pemasaran daring kemungkinan membantu meningkatkan omzet UMKM keripik peserta pelatihan",
      salah: ["Semua UMKM di Kabupaten Z omzetnya naik", "Pemasaran daring pasti menaikkan omzet semua jenis usaha", "UMKM yang tidak berjualan daring pasti bangkrut", "Omzet hanya ditentukan oleh cara pemasaran"],
      kuat: ["UMKM keripik di Kabupaten Z yang tidak ikut pelatihan omzetnya relatif tetap dalam periode yang sama", "Sebagian besar kenaikan penjualan peserta berasal dari pesanan melalui toko daring"],
      lemah: ["Dalam enam bulan itu, harga jual keripik naik tajam karena kenaikan harga bahan baku", "Pada periode itu Kabupaten Z menjadi tuan rumah festival wisata yang mendatangkan banyak pembeli oleh-oleh"],
      netral: ["Pelatihan diadakan selama tiga hari", "Sebagian peserta adalah ibu rumah tangga", "Keripik singkong merupakan produk terbanyak", "Peserta mendapat modul pelatihan", "Kabupaten Z memiliki 18 kecamatan"],
      asumsi: "Kenaikan omzet bukan karena faktor lain seperti kenaikan harga jual atau lonjakan pembeli musiman",
      an: { ctx: "Pelaku UMKM kerupuk di Kabupaten W memiliki skala usaha dan pasar yang mirip dengan UMKM keripik di Kabupaten Z.", ok: "Jika pelaku UMKM kerupuk di Kabupaten W mengikuti pelatihan serupa, omzet mereka kemungkinan juga naik", no: ["Omzet UMKM kerupuk di Kabupaten W pasti naik dua kali lipat", "UMKM kerupuk tidak bisa berjualan daring", "Pelatihan pasti tidak berguna bagi UMKM kerupuk", "Omzet UMKM kerupuk sudah pasti lebih tinggi daripada UMKM keripik"] } },
    { p: [20, 45], ctx: p => `Setelah seluruh lampu jalan di ruas Jalan Lingkar diganti dengan lampu LED yang lebih terang, jumlah kecelakaan pada malam hari di ruas tersebut turun ${p}% dalam setahun.`,
      pihak: "Kepala dinas perhubungan", claim: "penerangan jalan yang lebih terang mengurangi kecelakaan malam hari",
      kes: "Penerangan yang lebih terang kemungkinan ikut mengurangi kecelakaan malam hari di ruas Jalan Lingkar",
      salah: ["Tidak akan ada lagi kecelakaan di Jalan Lingkar", "Kecelakaan siang hari di Jalan Lingkar juga pasti turun", "Semua kecelakaan malam disebabkan oleh lampu jalan yang redup", "Lampu LED pasti mencegah kecelakaan di semua jalan"],
      kuat: ["Jumlah kecelakaan siang hari di ruas yang sama tidak berubah selama periode tersebut", "Volume kendaraan pada malam hari di Jalan Lingkar tetap sama sebelum dan sesudah penggantian lampu"],
      lemah: ["Pada tahun yang sama, polisi menempatkan petugas patroli setiap malam di Jalan Lingkar", "Sejak awal tahun itu, truk besar dilarang melintasi Jalan Lingkar pada malam hari"],
      netral: ["Lampu LED lebih hemat listrik", "Penggantian lampu dikerjakan oleh kontraktor lokal", "Jalan Lingkar memiliki panjang 12 km", "Sebagian lampu dipasang di median jalan", "Tiang lampu dicat ulang berwarna abu-abu"],
      asumsi: "Tidak ada perubahan lain pada malam hari, misalnya patroli atau pembatasan kendaraan, yang menurunkan kecelakaan",
      an: { ctx: "Ruas Jalan Pantura Timur memiliki volume kendaraan malam dan kondisi jalan yang mirip dengan Jalan Lingkar sebelum lampunya diganti.", ok: "Jika lampu Jalan Pantura Timur diganti dengan lampu yang lebih terang, kecelakaan malam di sana kemungkinan juga berkurang", no: ["Kecelakaan di Jalan Pantura Timur pasti hilang sepenuhnya", "Jalan Pantura Timur tidak dilalui kendaraan pada malam hari", "Lampu LED pasti tidak berfungsi di Jalan Pantura Timur", "Kecelakaan siang hari di Jalan Pantura Timur pasti naik"] } },
    { p: [15, 35], ctx: p => `Sejak bank sampah dibuka di 10 RW Kelurahan Mekar, volume sampah dari kelurahan itu yang diangkut ke TPA turun ${p}% dalam satu tahun.`,
      pihak: "Lurah", claim: "bank sampah mengurangi sampah yang dibuang ke TPA",
      kes: "Bank sampah kemungkinan berperan mengurangi sampah Kelurahan Mekar yang dibuang ke TPA",
      salah: ["Kelurahan Mekar sudah bebas sampah", "Bank sampah pasti mengurangi sampah di seluruh kota dengan persentase yang sama", "Warga yang tidak menabung di bank sampah pasti membuang sampah sembarangan", "Seluruh sampah Kelurahan Mekar kini didaur ulang"],
      kuat: ["Berat sampah plastik dan kertas yang disetor warga ke bank sampah setara dengan penurunan sampah yang diangkut ke TPA", "Jumlah penduduk dan pola konsumsi warga Kelurahan Mekar tidak berubah selama tahun tersebut"],
      lemah: ["Pada tahun yang sama, sebagian warga Kelurahan Mekar pindah karena proyek pelebaran jalan", "Selama tahun itu, truk pengangkut sampah sering rusak sehingga banyak sampah tidak terangkut ke TPA"],
      netral: ["Bank sampah buka setiap hari Sabtu", "Pengelola bank sampah adalah ibu-ibu PKK", "Kelurahan Mekar memiliki tiga sekolah dasar", "Kantor kelurahan berada di dekat pasar", "Gedung bank sampah dicat hijau"],
      asumsi: "Penurunan sampah ke TPA bukan karena berkurangnya penduduk atau sampah yang tidak terangkut",
      an: { ctx: "Kelurahan Asri memiliki jumlah penduduk dan kebiasaan warga yang mirip dengan Kelurahan Mekar.", ok: "Jika Kelurahan Asri membuka bank sampah, sampah yang dibuang ke TPA dari kelurahan itu kemungkinan juga berkurang", no: ["Kelurahan Asri pasti langsung bebas sampah", "Kelurahan Asri tidak menghasilkan sampah", "Bank sampah pasti merugi di Kelurahan Asri", "Sampah Kelurahan Asri pasti turun tepat dengan persentase yang sama"] } },
    { p: [20, 50], ctx: p => `Puskesmas Cempaka menerapkan pendaftaran antrean melalui aplikasi. Tiga bulan kemudian, rata-rata waktu tunggu pasien turun dari 90 menit menjadi ${90 - p} menit.`,
      pihak: "Kepala puskesmas", claim: "pendaftaran antrean melalui aplikasi mempersingkat waktu tunggu pasien",
      kes: "Pendaftaran melalui aplikasi kemungkinan mempersingkat waktu tunggu pasien di Puskesmas Cempaka",
      salah: ["Semua pasien kini dilayani tanpa menunggu", "Aplikasi antrean pasti mempersingkat waktu tunggu di semua rumah sakit", "Pasien yang tidak memakai aplikasi pasti tidak dilayani", "Waktu tunggu hanya dipengaruhi oleh sistem pendaftaran"],
      kuat: ["Jumlah pasien harian dan jumlah dokter di Puskesmas Cempaka tidak berubah selama periode itu", "Pasien yang mendaftar lewat aplikasi menunggu jauh lebih singkat daripada pasien yang mendaftar langsung di loket"],
      lemah: ["Bersamaan dengan aplikasi, puskesmas menambah dua dokter dan satu ruang periksa", "Selama tiga bulan itu, jumlah kunjungan pasien turun drastis karena dibukanya klinik baru di dekat puskesmas"],
      netral: ["Aplikasi antrean dapat diunduh gratis", "Puskesmas Cempaka buka pukul 07.30", "Sebagian pasien adalah lansia", "Ruang tunggu dilengkapi televisi", "Puskesmas memiliki tempat parkir yang luas"],
      asumsi: "Tidak ada perubahan lain, seperti penambahan dokter atau berkurangnya pasien, yang mempercepat pelayanan",
      an: { ctx: "Puskesmas Melati memiliki jumlah pasien dan tenaga kesehatan yang hampir sama dengan Puskesmas Cempaka.", ok: "Jika Puskesmas Melati menerapkan aplikasi antrean serupa, waktu tunggu pasiennya kemungkinan juga berkurang", no: ["Waktu tunggu di Puskesmas Melati pasti menjadi nol", "Puskesmas Melati tidak memiliki pasien", "Aplikasi antrean pasti memperlambat Puskesmas Melati", "Waktu tunggu di Puskesmas Melati pasti turun dengan angka yang persis sama"] } },
    { p: [15, 40], ctx: p => `Petani di tiga kecamatan lahan kering beralih ke varietas jagung tahan kekeringan. Pada musim kemarau berikutnya, produksi jagung mereka ${p}% lebih tinggi daripada musim kemarau sebelumnya.`,
      pihak: "Penyuluh pertanian", claim: "varietas jagung tahan kekeringan meningkatkan produksi pada musim kemarau",
      kes: "Varietas jagung tahan kekeringan cenderung meningkatkan produksi jagung di lahan kering saat kemarau",
      salah: ["Produksi jagung di seluruh Indonesia pasti naik", "Varietas tersebut pasti cocok untuk semua jenis tanaman", "Petani yang tidak beralih pasti gagal panen", "Kemarau tidak lagi memengaruhi pertanian di tiga kecamatan tersebut"],
      kuat: ["Curah hujan pada kedua musim kemarau tersebut hampir sama", "Petani di kecamatan sekitar yang tetap memakai varietas lama tidak mengalami kenaikan produksi"],
      lemah: ["Musim kemarau terakhir jauh lebih pendek dan lebih basah daripada musim kemarau sebelumnya", "Pada musim yang sama, pemerintah membangun embung yang mengairi sebagian besar lahan petani tersebut"],
      netral: ["Benih jagung dijual dalam kemasan 5 kg", "Sebagian petani juga beternak sapi", "Ketiga kecamatan berada di provinsi yang sama", "Jagung dipanen sekitar umur 100 hari", "Harga jagung pipil cenderung stabil"],
      asumsi: "Kondisi cuaca dan pengairan pada kedua musim kemarau tidak jauh berbeda",
      an: { ctx: "Kecamatan Batu Putih memiliki jenis tanah dan curah hujan yang mirip dengan ketiga kecamatan tersebut.", ok: "Jika petani Kecamatan Batu Putih memakai varietas yang sama, produksi jagung mereka saat kemarau kemungkinan juga lebih baik", no: ["Petani Batu Putih pasti panen dua kali lipat", "Kecamatan Batu Putih tidak pernah mengalami kemarau", "Varietas tersebut pasti gagal di Batu Putih", "Produksi jagung Batu Putih pasti naik dengan persentase yang persis sama"] } },
    { p: [25, 55], ctx: p => `Sebuah sekolah dasar memasang wastafel di depan setiap kelas dan mewajibkan siswa mencuci tangan sebelum makan. Dalam satu semester, jumlah siswa yang izin karena diare turun ${p}%.`,
      pihak: "Kepala sekolah", claim: "kebiasaan mencuci tangan menurunkan kasus diare pada siswa",
      kes: "Kebiasaan mencuci tangan sebelum makan kemungkinan ikut menurunkan kasus diare siswa di sekolah tersebut",
      salah: ["Tidak ada lagi siswa yang sakit di sekolah tersebut", "Mencuci tangan pasti mencegah semua jenis penyakit", "Siswa yang tidak mencuci tangan pasti terkena diare", "Diare hanya disebabkan oleh tangan yang kotor"],
      kuat: ["Sekolah dasar lain di lingkungan yang sama tanpa program cuci tangan tidak mengalami penurunan kasus diare", "Kantin sekolah dan sumber air minum siswa tidak berubah selama semester tersebut"],
      lemah: ["Pada semester yang sama, kantin sekolah diganti dengan pengelola baru yang lebih menjaga kebersihan makanan", "Pada semester itu, PDAM mulai mengalirkan air bersih ke seluruh rumah di sekitar sekolah"],
      netral: ["Wastafel dibuat dari keramik putih", "Sekolah tersebut memiliki 12 kelas", "Sebagian siswa diantar orang tua", "Upacara bendera dilaksanakan setiap Senin", "Seragam batik dipakai setiap Kamis"],
      asumsi: "Penurunan diare tidak disebabkan oleh perubahan lain seperti kebersihan kantin atau sumber air",
      an: { ctx: "SD Harapan berada di lingkungan dengan kondisi sanitasi dan jumlah siswa yang mirip dengan sekolah tersebut.", ok: "Jika SD Harapan menerapkan program cuci tangan serupa, kasus diare siswanya kemungkinan juga berkurang", no: ["Siswa SD Harapan pasti tidak akan pernah sakit", "SD Harapan tidak memiliki siswa", "Program cuci tangan pasti gagal di SD Harapan", "Kasus diare di SD Harapan pasti turun dengan persentase yang persis sama"] } },
    { p: [1, 3], ctx: p => `Pemerintah kota menanam 5.000 pohon peneduh di kawasan perkantoran Blok M. Tiga tahun kemudian, rata-rata suhu udara siang hari di kawasan itu turun ${p} °C dibandingkan sebelum penanaman.`,
      pihak: "Wali kota", claim: "penanaman pohon peneduh menurunkan suhu kawasan perkantoran",
      kes: "Penanaman pohon peneduh kemungkinan ikut menurunkan suhu siang hari di kawasan Blok M",
      salah: ["Suhu di seluruh kota pasti turun", "Kawasan Blok M kini tidak pernah panas", "Pohon peneduh pasti menurunkan suhu sebesar angka yang sama di mana pun", "Suhu kawasan hanya ditentukan oleh jumlah pohon"],
      kuat: ["Kawasan perkantoran lain di kota yang sama tanpa penanaman pohon tidak mengalami penurunan suhu", "Suhu rata-rata seluruh kota selama tiga tahun itu relatif tidak berubah"],
      lemah: ["Selama tiga tahun itu, beberapa gedung tinggi baru dibangun sehingga sebagian besar kawasan Blok M tertutup bayangan gedung", "Tahun terakhir pengukuran merupakan tahun dengan curah hujan tertinggi dalam satu dekade"],
      netral: ["Pohon ditanam oleh relawan mahasiswa", "Sebagian pohon berjenis trembesi", "Kawasan Blok M memiliki 40 gedung kantor", "Penanaman dilakukan pada musim hujan", "Setiap pohon diberi label nama"],
      asumsi: "Perubahan suhu tidak disebabkan oleh faktor lain seperti cuaca yang lebih basah atau bayangan gedung baru",
      an: { ctx: "Kawasan perkantoran Blok N memiliki kepadatan gedung dan kondisi lingkungan yang mirip dengan Blok M sebelum penanaman.", ok: "Jika pohon peneduh ditanam di Blok N, suhu siang hari di sana kemungkinan juga sedikit turun", no: ["Suhu Blok N pasti turun lebih dari 10 °C", "Blok N tidak pernah terkena sinar matahari", "Pohon pasti tidak bisa tumbuh di Blok N", "Suhu Blok N pasti naik setelah penanaman"] } },
    { p: [30, 60], ctx: p => `Sebuah pabrik garmen mewajibkan seluruh operator mesin mengikuti pelatihan keselamatan dan kesehatan kerja (K3). Dalam setahun setelahnya, jumlah kecelakaan kerja di pabrik itu turun ${p}%.`,
      pihak: "Manajer pabrik", claim: "pelatihan K3 menurunkan kecelakaan kerja",
      kes: "Pelatihan K3 kemungkinan berperan menurunkan kecelakaan kerja di pabrik garmen tersebut",
      salah: ["Tidak akan ada lagi kecelakaan kerja di pabrik tersebut", "Pelatihan K3 pasti menurunkan kecelakaan di semua jenis industri dengan persentase yang sama", "Operator yang tidak ikut pelatihan pasti mengalami kecelakaan", "Semua kecelakaan kerja disebabkan oleh kurangnya pelatihan"],
      kuat: ["Jumlah operator, jam kerja, dan jenis mesin di pabrik tidak berubah selama periode tersebut", "Pabrik garmen lain di kawasan industri yang sama tanpa pelatihan K3 tidak mengalami penurunan kecelakaan"],
      lemah: ["Pada tahun yang sama, separuh mesin lama diganti dengan mesin baru yang dilengkapi sensor pengaman otomatis", "Pada tahun itu pesanan menurun sehingga jam lembur operator dihapuskan"],
      netral: ["Pelatihan diadakan di ruang serbaguna pabrik", "Pabrik memproduksi kemeja dan celana", "Sebagian operator adalah lulusan SMK", "Pabrik mengekspor produk ke Jepang", "Seragam operator berwarna biru"],
      asumsi: "Penurunan kecelakaan bukan karena perubahan lain seperti mesin baru atau berkurangnya jam kerja",
      an: { ctx: "Pabrik sepatu di kawasan yang sama memiliki jumlah operator dan risiko kerja yang mirip.", ok: "Jika pabrik sepatu itu menerapkan pelatihan K3 serupa, kecelakaan kerjanya kemungkinan juga berkurang", no: ["Kecelakaan di pabrik sepatu pasti menjadi nol", "Pabrik sepatu tidak memiliki risiko kecelakaan", "Pelatihan K3 pasti meningkatkan kecelakaan di pabrik sepatu", "Kecelakaan di pabrik sepatu pasti turun dengan persentase yang persis sama"] } },
    { p: [30, 60], ctx: p => `Petani di Desa Karangsari sepakat menanam padi secara serentak dalam satu minggu. Pada musim itu, luas sawah yang rusak akibat serangan tikus turun ${p}% dibanding musim sebelumnya.`,
      pihak: "Ketua kelompok tani", claim: "tanam serentak menekan serangan hama tikus",
      kes: "Tanam serentak kemungkinan membantu menekan kerusakan sawah akibat tikus di Desa Karangsari",
      salah: ["Tikus sudah musnah dari Desa Karangsari", "Tanam serentak pasti menghapus semua jenis hama", "Petani yang tidak tanam serentak pasti gagal panen", "Kerusakan sawah hanya disebabkan oleh tikus"],
      kuat: ["Desa tetangga yang menanam tidak serentak tetap mengalami kerusakan akibat tikus yang tinggi pada musim yang sama", "Selama musim itu tidak ada kegiatan pengendalian tikus lain di Desa Karangsari"],
      lemah: ["Pada musim yang sama, petani Desa Karangsari juga melakukan gropyokan (perburuan tikus massal) setiap minggu", "Musim sebelumnya terjadi ledakan populasi tikus yang sangat jarang terjadi"],
      netral: ["Desa Karangsari memiliki dua saluran irigasi", "Sebagian petani menggunakan traktor tangan", "Padi yang ditanam berumur 110 hari", "Kelompok tani rutin rapat setiap bulan", "Hasil panen dijual ke penggilingan desa"],
      asumsi: "Penurunan kerusakan tidak disebabkan oleh pengendalian tikus lain atau kondisi musim sebelumnya yang luar biasa",
      an: { ctx: "Desa Karangmulya memiliki luas sawah dan pola serangan tikus yang mirip dengan Desa Karangsari.", ok: "Jika petani Desa Karangmulya juga menanam serentak, kerusakan sawah akibat tikus di sana kemungkinan berkurang", no: ["Tidak akan ada tikus lagi di Desa Karangmulya", "Desa Karangmulya tidak menanam padi", "Tanam serentak pasti merugikan Desa Karangmulya", "Kerusakan di Desa Karangmulya pasti turun dengan persentase yang persis sama"] } },
    { p: [20, 50], ctx: p => `Sebuah kantor mewajibkan senam peregangan 15 menit setiap pagi. Setelah enam bulan, jumlah pegawai yang mengeluh nyeri punggung dalam survei kesehatan turun ${p}%.`,
      pihak: "Bagian kepegawaian", claim: "senam peregangan pagi mengurangi keluhan nyeri punggung pegawai",
      kes: "Senam peregangan pagi kemungkinan ikut mengurangi keluhan nyeri punggung pegawai di kantor tersebut",
      salah: ["Semua pegawai kini bebas dari penyakit", "Senam pagi pasti menyembuhkan semua jenis nyeri", "Pegawai yang tidak ikut senam pasti nyeri punggung", "Nyeri punggung hanya disebabkan oleh kurang olahraga"],
      kuat: ["Pegawai yang rutin mengikuti senam lebih jarang mengeluh nyeri punggung daripada yang sering tidak ikut", "Selama enam bulan itu, meja, kursi, dan jam kerja pegawai tidak berubah"],
      lemah: ["Bersamaan dengan program senam, kantor mengganti semua kursi kerja dengan kursi ergonomis", "Survei kedua dilakukan saat banyak pegawai yang sering mengeluh nyeri sedang cuti panjang"],
      netral: ["Senam diiringi musik daerah", "Kantor tersebut berada di lantai tiga", "Sebagian pegawai membawa bekal makan siang", "Survei kesehatan diisi secara daring", "Instruktur senam adalah pegawai bagian umum"],
      asumsi: "Berkurangnya keluhan tidak disebabkan oleh perubahan lain seperti kursi baru atau perbedaan pegawai yang disurvei",
      an: { ctx: "Kantor cabang di kota lain memiliki jenis pekerjaan dan jumlah pegawai yang mirip dengan kantor tersebut.", ok: "Jika kantor cabang menerapkan senam peregangan serupa, keluhan nyeri punggung pegawainya kemungkinan juga berkurang", no: ["Pegawai kantor cabang pasti tidak pernah sakit lagi", "Kantor cabang tidak memiliki pegawai", "Senam pasti memperparah nyeri punggung di kantor cabang", "Keluhan di kantor cabang pasti turun dengan persentase yang persis sama"] } },
  ];
  const strip = s => s.replace(/\.$/, "");
  function indSkenario() {
    const S = pick(SKEN);
    const p = S.p[1] - S.p[0] > 10 ? ri(S.p[0] / 5, S.p[1] / 5) * 5 : ri(S.p[0], S.p[1]);
    const fakta = S.ctx(p);
    const arg = `${fakta} ${S.pihak} menyimpulkan bahwa ${S.claim}.`;
    const bentuk = pick(["kes", "kuat", "lemah", "asumsi", "analog"]);
    const W = { kes: "generalisasi", kuat: "memperkuat argumen", lemah: "memperlemah argumen", asumsi: "asumsi", analog: "analogi induktif" }[bentuk];
    let t, ok, no, why;
    if (bentuk === "kes") {
      t = `<p>${fakta}</p><p>Kesimpulan yang paling tepat berdasarkan informasi tersebut adalah …</p>`;
      ok = S.kes; no = sample(S.salah, 4);
      why = "Data hanya berasal dari kasus yang disebutkan, jadi kesimpulan harus terbatas pada kasus itu dan memakai kata hati-hati (cenderung/kemungkinan). Opsi lain memakai kata mutlak (semua, pasti, hanya) atau melampaui data.";
    } else if (bentuk === "kuat") {
      t = `<p>${arg}</p><p>Pernyataan yang paling <b>memperkuat</b> kesimpulan tersebut adalah …</p>`;
      ok = pick(S.kuat); no = sample(S.netral, 3).concat([pick(S.lemah)]);
      why = "Memperkuat = menutup kemungkinan penyebab lain atau menunjukkan pembanding (tanpa perlakuan, hasilnya tidak berubah). Satu opsi lain justru memperlemah karena ada penyebab lain, sisanya tidak relevan.";
    } else if (bentuk === "lemah") {
      t = `<p>${arg}</p><p>Pernyataan yang paling <b>memperlemah</b> kesimpulan tersebut adalah …</p>`;
      ok = pick(S.lemah); no = sample(S.netral, 3).concat([pick(S.kuat)]);
      why = "Memperlemah = ada penyebab lain yang terjadi pada waktu yang sama dan bisa menjelaskan hasilnya. Satu opsi lain justru memperkuat, sisanya fakta yang tidak relevan.";
    } else if (bentuk === "asumsi") {
      t = `<p>${arg}</p><p>Asumsi yang mendasari kesimpulan tersebut adalah …</p>`;
      ok = S.asumsi; no = sample(S.netral, 2).concat(sample(S.salah, 2));
      why = "Asumsi = syarat tak tertulis yang harus benar agar kesimpulan berlaku. Di sini: tidak ada faktor lain yang menyebabkan perubahan tersebut.";
    } else {
      t = `<p>${fakta} ${S.an.ctx}</p><p>Kesimpulan yang paling mungkin adalah …</p>`;
      ok = S.an.ok; no = S.an.no.slice();
      why = "Analogi induktif: kondisi yang mirip cenderung memberi akibat yang mirip, tetapi tidak pasti sama persis. Kata \"kemungkinan\" tepat; \"pasti\" atau \"persis sama\" melampaui data.";
    }
    const op = opts(strip(ok), no.map(strip));
    return { sub: `Penalaran induktif (${W})`, t, ...op, b: `<p>${why}</p><p>Jawaban: <b>${strip(ok)}</b>.</p>` };
  }

  // ---------- "pernyataan paling mungkin benar" (semua → sebagian besar) ----------
  const PMB = [
    ["peserta yang lulus pelatihan teknisi", "mendapat sertifikat kompetensi", "diterima bekerja dalam enam bulan"],
    ["siswa yang mengikuti pembinaan olimpiade", "mengerjakan latihan soal setiap hari", "lolos seleksi tingkat provinsi"],
    ["petani yang mengikuti sekolah lapang", "mampu mengenali hama sejak dini", "mengalami kerugian akibat hama yang lebih kecil"],
    ["pelamar yang lolos seleksi administrasi", "mengikuti bimbingan belajar SKD", "memperoleh nilai di atas ambang batas"],
    ["karyawan yang bekerja lebih dari lima tahun", "mendapat pelatihan kepemimpinan", "dipromosikan menjadi kepala bagian"],
    ["toko yang memakai sistem kasir digital", "memiliki catatan penjualan yang rapi", "lebih mudah mendapatkan pinjaman usaha"],
    ["mahasiswa yang aktif berorganisasi", "terbiasa berbicara di depan umum", "lulus wawancara kerja pada percobaan pertama"],
    ["warga yang mengikuti program jalan sehat", "berolahraga minimal tiga kali seminggu", "memiliki tekanan darah normal"],
  ];
  function indPMB() {
    const [A, B, C] = pick(PMB);
    const ok = `Banyak ${A} berpeluang ${C}`;
    const no = [`Semua ${A} pasti ${C}`, `Yang ${C} pasti merupakan ${A}`, `Yang bukan ${A} pasti tidak ${B}`, `Tidak ada ${A} yang ${C}`, `Yang ${B} pasti ${C}`];
    const op = opts(cap(ok), no.map(cap));
    return { sub: "Penalaran induktif (pernyataan paling mungkin benar)", t: `<p>Semua ${A} ${B}. Sebagian besar yang ${B} ${C}.</p><p>Pernyataan yang paling mungkin benar adalah …</p>`, ...op,
      b: `<p>Rantainya: ${A} → ${B} → (sebagian besar) ${C}.</p><p>Karena "sebagian besar", kesimpulannya hanya <b>berpeluang</b>, tidak pasti. Opsi dengan "semua/pasti" melampaui data, dan arah sebaliknya (yang ${C} pasti ${A}) tidak bisa disimpulkan.</p><p>Jawaban: <b>${cap(ok)}</b>.</p>` };
  }
  GEN.extend("induktif", [{ w: 3, f: indSkenario }, { w: 0.6, f: indPMB }]);
  GEN.types.induktif.desc = "Generalisasi, memperkuat/memperlemah argumen, asumsi, sebab-akibat, analogi induktif, pernyataan paling mungkin benar";

  // ---------- Analitis: pemecah umum atas kumpulan kandidat ----------
  function solveIn(cands, allClues, askFn, minC = 3, maxC = 7) {
    const ok = (s, cl) => cl.every(c => c.f(s));
    let chosen = [], cand = cands;
    for (const c of shuffle(allClues)) {
      const next = cand.filter(c.f);
      if (next.length < cand.length) { chosen.push(c); cand = next; }
      if (new Set(cand.map(askFn)).size === 1) break;
    }
    if (new Set(cand.map(askFn)).size !== 1) throw 0;
    for (let i = chosen.length - 1; i >= 0; i--) {
      const tryCl = chosen.slice(0, i).concat(chosen.slice(i + 1));
      if (new Set(cands.filter(s => ok(s, tryCl)).map(askFn)).size === 1) chosen = tryCl;
    }
    if (chosen.length < minC || chosen.length > maxC) throw 0;
    return { clues: shuffle(chosen), sols: cands.filter(s => ok(s, chosen)) };
  }
  const nyebut = (c, a, b) => c.who && c.who.includes(a) && c.who.includes(b);
  const ul = cl => `<ul>${cl.map(c => `<li>${c.t}</li>`).join("")}</ul>`;
  const banyak = sols => (sols.length > 1 ? ` (ada ${sols.length} susunan yang mungkin, jawabannya tetap sama)` : "");

  function mejaBundar() {
    const n = pick([5, 6, 6]);
    const names = sample(ORANG, n), anchor = names[0];
    const cands = perms(names.slice(1)).map(p => [anchor, ...p]);
    const real = pick(cands);
    const P = (s, x) => s.indexOf(x), md = k => ((k % n) + n) % n;
    const C = [];
    names.forEach(x => names.forEach(y => {
      if (x === y) return;
      const d = md(P(real, x) - P(real, y));
      if (d === 1) C.push({ t: `${x} duduk tepat di sebelah kanan ${y}.`, f: s => md(P(s, x) - P(s, y)) === 1, who: [x, y] });
      if (x < y) {
        const adj = d === 1 || d === n - 1;
        if (adj) C.push({ t: `${x} duduk bersebelahan dengan ${y}.`, f: s => { const e = md(P(s, x) - P(s, y)); return e === 1 || e === n - 1; }, who: [x, y] });
        else C.push({ t: `${x} tidak duduk bersebelahan dengan ${y}.`, f: s => { const e = md(P(s, x) - P(s, y)); return e !== 1 && e !== n - 1; }, who: [x, y] });
        if (n === 6 && d === 3) C.push({ t: `${x} duduk berhadapan dengan ${y}.`, f: s => md(P(s, x) - P(s, y)) === 3, who: [x, y] });
      }
    }));
    names.forEach(x => {
      const i = P(real, x), a = real[md(i - 1)], b = real[md(i + 1)];
      const [u, v] = [a, b].sort();
      C.push({ t: `${x} duduk di antara ${u} dan ${v}.`, f: s => { const j = P(s, x); return [s[md(j - 1)], s[md(j + 1)]].sort().join() === u + "," + v; }, who: [x, a, b] });
    });
    const X = pick(names), ix = P(real, X);
    const qt = n === 6 ? pick(["hadap", "kanan", "kiri"]) : pick(["kanan", "kiri"]);
    const off = { hadap: 3, kanan: 1, kiri: -1 }[qt];
    const right = real[md(ix + off)];
    const ask = s => s[md(P(s, X) + off)];
    const tanya = { hadap: `Siapa yang duduk berhadapan dengan ${X}?`, kanan: `Siapa yang duduk tepat di sebelah kanan ${X}?`, kiri: `Siapa yang duduk tepat di sebelah kiri ${X}?` }[qt];
    const { clues, sols } = solveIn(cands, C.filter(c => !nyebut(c, X, right)), ask, 3, 6);
    const op = opts(right, shuffle(names.filter(x => x !== right && (n === 5 || x !== X))));
    const urut = s => s.join(" → ") + " → (kembali ke " + s[0] + ")";
    return { sub: "Analitis (meja bundar)", t: `<p>${n} orang, yaitu ${names.slice().sort().join(", ")}, duduk mengelilingi meja bundar dengan jarak antarkursi yang sama. "Sebelah kanan" berarti kursi berikutnya jika dihitung searah jarum jam${n === 6 ? "; dua orang disebut berhadapan jika di antara mereka ada dua orang di setiap sisi" : ""}.</p>${ul(clues)}<p>${tanya}</p>`, ...op,
      b: `<p>Pada meja bundar, tetapkan satu orang sebagai titik awal (misalnya ${anchor}), lalu isi kursi searah jarum jam memakai petunjuk yang paling pasti dulu ("tepat di sebelah", "berhadapan", "di antara").</p><p>Susunan searah jarum jam${banyak(sols)}:</p><pre class="teks">${sols.slice(0, 3).map(urut).join("\n")}</pre><p>Jawaban: <b>${right}</b>.</p>` };
  }

  const HR = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  function jadwalPiket() {
    const names = sample(ORANG, 5), cands = perms(names), real = pick(cands);
    const P = (s, x) => s.indexOf(x);
    const tugas = pick(["piket kebersihan", "piket layanan tamu", "jaga loket pelayanan", "mengisi materi apel pagi"]);
    const C = [];
    names.forEach(x => {
      const i = P(real, x);
      C.push({ t: `${x} bertugas pada hari ${HR[i]}.`, f: s => P(s, x) === i, who: [x, HR[i]], fix: 1 });
      HR.forEach((h, j) => { if (j !== i) C.push({ t: `${x} tidak bertugas pada hari ${h}.`, f: s => P(s, x) !== j, who: [x, h] }); });
      names.forEach(y => {
        if (x === y) return;
        const j = P(real, y);
        if (i < j && x < y) C.push({ t: `${x} bertugas lebih awal daripada ${y}.`, f: s => P(s, x) < P(s, y), who: [x, y] });
        if (i > j && x < y) C.push({ t: `${x} bertugas setelah ${y} (tidak harus berurutan).`, f: s => P(s, x) > P(s, y), who: [x, y] });
        if (i === j + 1) C.push({ t: `${x} bertugas tepat sehari setelah ${y}.`, f: s => P(s, x) === P(s, y) + 1, who: [x, y] });
        if (x < y && Math.abs(i - j) === 3) C.push({ t: `Ada tepat dua hari di antara jadwal ${x} dan ${y}.`, f: s => Math.abs(P(s, x) - P(s, y)) === 3, who: [x, y] });
        if (x < y && Math.abs(i - j) > 1) C.push({ t: `${x} dan ${y} tidak bertugas pada hari yang berurutan.`, f: s => Math.abs(P(s, x) - P(s, y)) > 1, who: [x, y] });
      });
    });
    const tanyaHari = chance(0.45);
    const k = ri(0, 4), X = pick(names);
    let ask, right, tanya, pool;
    if (tanyaHari) { ask = s => P(s, X); right = HR[P(real, X)]; tanya = `Pada hari apa ${X} bertugas?`; pool = C.filter(c => !(c.fix && c.who[0] === X)); }
    else { ask = s => s[k]; right = real[k]; tanya = `Siapa yang bertugas pada hari ${HR[k]}?`; pool = C.filter(c => !(c.fix && c.who[1] === HR[k])); }
    pool = pool.filter(c => !c.fix).concat(shuffle(pool.filter(c => c.fix)).slice(0, 1));
    const { clues, sols } = solveIn(cands, pool, ask, 3, 6);
    const op = opts(right, tanyaHari ? HR.filter(h => h !== right) : names.filter(x => x !== right));
    return { sub: "Analitis (jadwal)", t: `<p>Lima pegawai, yaitu ${names.slice().sort().join(", ")}, mendapat jadwal ${tugas} masing-masing satu hari dari Senin sampai Jumat, dan setiap hari hanya satu orang yang bertugas.</p>${ul(clues)}<p>${tanya}</p>`, ...op,
      b: `<p>Buat tabel 5 kolom (Senin–Jumat). Isi dulu informasi pasti, lalu "tepat sehari setelah", terakhir pakai informasi "tidak" untuk mencoret kemungkinan.</p><p>Jadwal yang memenuhi${banyak(sols)}:</p><pre class="teks">${sols.slice(0, 3).map(s => s.map((x, i) => `${HR[i]}: ${x}`).join(" | ")).join("\n")}</pre><p>Jawaban: <b>${right}</b>.</p>` };
  }

  const KOTA = ["Bandung", "Medan", "Makassar", "Surabaya", "Padang", "Malang", "Palembang", "Manado", "Pontianak", "Kupang"];
  const BAGIAN = ["Keuangan", "Kepegawaian", "Humas", "Perencanaan", "Umum", "Teknologi Informasi", "Hukum"];
  function duaAtribut() {
    const N = sample(ORANG, 4), K = sample(KOTA, 5), D = sample(BAGIAN, 5); // indeks ke-4 hanya untuk opsi pengecoh
    const idx = perms([0, 1, 2, 3]);
    const cands = []; idx.forEach(a => idx.forEach(b => cands.push({ a, b })));
    const real = pick(cands);
    const C = [];
    N.forEach((x, i) => {
      for (let k = 0; k < 4; k++) {
        if (real.a[i] === k) C.push({ t: `${x} berasal dari ${K[k]}.`, f: s => s.a[i] === k, who: [x, K[k]], fix: 1 });
        else C.push({ t: `${x} tidak berasal dari ${K[k]}.`, f: s => s.a[i] !== k, who: [x, K[k]] });
        if (real.b[i] === k) C.push({ t: `${x} ditempatkan di bagian ${D[k]}.`, f: s => s.b[i] === k, who: [x, D[k]], fix: 1 });
        else C.push({ t: `${x} tidak ditempatkan di bagian ${D[k]}.`, f: s => s.b[i] !== k, who: [x, D[k]] });
      }
    });
    for (let ka = 0; ka < 4; ka++) for (let kb = 0; kb < 4; kb++) {
      const f = s => s.b[s.a.indexOf(ka)] === kb;
      if (f(real)) C.push({ t: `Pegawai yang berasal dari ${K[ka]} ditempatkan di bagian ${D[kb]}.`, f, who: [K[ka], D[kb]] });
      else C.push({ t: `Pegawai yang berasal dari ${K[ka]} tidak ditempatkan di bagian ${D[kb]}.`, f: s => !f(s), who: [K[ka], D[kb]] });
    }
    const qt = pick(["kota", "bagian", "bagianDariKota"]);
    const i = ri(0, 3), x = N[i];
    let ask, right, tanya, others;
    if (qt === "kota") { ask = s => s.a[i]; right = K[real.a[i]]; tanya = `${x} berasal dari kota …`; others = K.filter(z => z !== right); }
    else if (qt === "bagian") { ask = s => s.b[i]; right = D[real.b[i]]; tanya = `${x} ditempatkan di bagian …`; others = D.filter(z => z !== right); }
    else { const ka = real.a[i]; ask = s => s.b[s.a.indexOf(ka)]; right = D[real.b[i]]; tanya = `Pegawai yang berasal dari ${K[ka]} ditempatkan di bagian …`; others = D.filter(z => z !== right); }
    const pool0 = C.filter(c => !(c.who.includes(x) && c.who.includes(right)) && !(c.who.includes(K[real.a[i]]) && c.who.includes(right)));
    const pool = pool0.filter(c => !c.fix).concat(shuffle(pool0.filter(c => c.fix)).slice(0, 2));
    const { clues, sols } = solveIn(cands, pool, ask, 4, 8);
    const op = opts(right, others);
    const tabel = s => N.map((nm, j) => `${nm}: ${K[s.a[j]]}, ${D[s.b[j]]}`).join(" | ");
    return { sub: "Analitis (pasangan data)", t: `<p>Empat pegawai baru, yaitu ${N.slice().sort().join(", ")}, berasal dari kota yang berbeda-beda (${K.slice(0, 4).sort().join(", ")}) dan ditempatkan di bagian yang berbeda-beda (${D.slice(0, 4).sort().join(", ")}).</p>${ul(clues)}<p>${tanya}</p>`, ...op,
      b: `<p>Buat tabel silang (nama × kota dan nama × bagian). Beri tanda ✓ untuk informasi pasti dan ✗ untuk informasi "tidak". Jika dalam satu baris hanya tersisa satu kolom kosong, itulah jawabannya.</p><p>Hasil${banyak(sols)}:</p><pre class="teks">${sols.slice(0, 2).map(tabel).join("\n")}</pre><p>Jawaban: <b>${right}</b>.</p>` };
  }

  const ATRS = [
    { lebih: "lebih tinggi daripada", diAtas: "tepat satu tingkat lebih tinggi daripada", top: "paling tinggi", bot: "paling pendek", ke: k => `tertinggi ke-${k}`, judul: "tinggi badan" },
    { lebih: "datang lebih awal daripada", diAtas: "datang tepat sebelum", top: "datang paling awal", bot: "datang paling akhir", ke: k => `datang ke-${k}`, judul: "urutan kedatangan di kantor" },
    { lebih: "memperoleh nilai lebih besar daripada", diAtas: "berada tepat satu peringkat di atas", top: "nilainya paling besar", bot: "nilainya paling kecil", ke: k => `berada di peringkat ke-${k}`, judul: "peringkat nilai tes" },
    { lebih: "lebih tua daripada", diAtas: "tepat satu tingkat lebih tua daripada", top: "paling tua", bot: "paling muda", ke: k => `tertua ke-${k}`, judul: "urutan usia" },
  ];
  function pastiBenar() {
    const n = 5, names = sample(ORANG, n), real = shuffle(names), A = pick(ATRS);
    const P = (s, x) => s.indexOf(x);
    const C = [];
    names.forEach(x => names.forEach(y => {
      if (x !== y && P(real, x) < P(real, y)) C.push({ t: `${x} ${A.lebih} ${y}.`, f: s => P(s, x) < P(s, y) });
      if (x !== y && P(real, x) === P(real, y) - 1) C.push({ t: `${x} ${A.diAtas} ${y}.`, f: s => P(s, x) === P(s, y) - 1 });
    }));
    names.forEach(x => { if (P(real, x) !== 0) C.push({ t: `${x} bukan yang ${A.top}.`, f: s => P(s, x) !== 0 }); if (P(real, x) !== n - 1) C.push({ t: `${x} bukan yang ${A.bot}.`, f: s => P(s, x) !== n - 1 }); });
    const all = perms(names);
    let chosen = [], cand = all;
    for (const c of shuffle(C)) { const nx = cand.filter(c.f); if (nx.length < cand.length && nx.length >= 2) { chosen.push(c); cand = nx; } if (cand.length <= 5) break; }
    if (cand.length > 5 || chosen.length < 3 || chosen.length > 5) throw 0;
    const S = [];
    names.forEach(x => names.forEach(y => { if (x !== y) S.push({ t: `${x} ${A.lebih} ${y}`, f: s => P(s, x) < P(s, y) }); }));
    names.forEach(x => { for (let k = 0; k < n; k++) S.push({ t: `${x} ${A.ke(k + 1)}`, f: s => P(s, x) === k }); });
    const clueT = new Set(chosen.map(c => strip(c.t)));
    const fresh = S.filter(s => !clueT.has(s.t));
    const sure = fresh.filter(s => cand.every(s.f)), maybe = fresh.filter(s => cand.some(s.f) && !cand.every(s.f)), never = fresh.filter(s => !cand.some(s.f));
    const salah = chance(0.35);
    let right, ds;
    if (!salah) { if (!sure.length || maybe.length < 2 || never.length < 2) throw 0; right = pick(sure); ds = sample(maybe, 2).concat(sample(never, 2)); }
    else { if (!never.length || maybe.length < 2 || sure.length < 2) throw 0; right = pick(never); ds = sample(maybe, 2).concat(sample(sure, 2)); }
    const op = opts(right.t + ".", ds.map(d => d.t + "."));
    return { sub: `Analitis (pernyataan pasti ${salah ? "salah" : "benar"})`, t: `<p>Data ${A.judul} lima orang (${names.slice().sort().join(", ")}) diketahui sebagai berikut.</p>${ul(chosen)}<p>Berdasarkan informasi tersebut, pernyataan yang <b>pasti ${salah ? "salah" : "benar"}</b> adalah …</p>`, ...op,
      b: `<p>Tulis semua urutan yang mungkin (urutan ke-1 = yang ${A.top}):</p><pre class="teks">${cand.map(s => s.join(" &gt; ")).join("\n")}</pre><p>${salah ? "Pernyataan pasti salah = salah di <b>semua</b> kemungkinan." : "Pernyataan pasti benar = benar di <b>semua</b> kemungkinan."} Opsi lain hanya benar di sebagian kemungkinan (mungkin benar) atau ${salah ? "selalu benar" : "selalu salah"}.</p><p>Jawaban: <b>${right.t}</b>.</p>` };
  }
  GEN.extend("analitis", [{ w: 0.8, f: mejaBundar }, { w: 0.8, f: jadwalPiket }, { w: 0.7, f: duaAtribut }, { w: 0.9, f: pastiBenar }]);
  GEN.types.analitis.nama = "Analitis (posisi, urutan & jadwal)";
  GEN.types.analitis.desc = "Duduk berjajar, meja bundar, urutan peringkat, jadwal piket, pasangan data, pernyataan pasti benar/salah; dibuat dengan pemecah otomatis sehingga jawaban pasti tunggal";

  // ---------- Silogisme campuran (kategoris + kondisional) ----------
  const CAMP = [
    ["peserta seleksi", "membawa kartu ujian", "tidak membawa kartu ujian", "boleh memasuki ruang ujian", "tidak boleh memasuki ruang ujian"],
    ["pegawai baru", "mengikuti orientasi", "tidak mengikuti orientasi", "memahami tata tertib kantor", "tidak memahami tata tertib kantor"],
    ["anggota koperasi", "membayar iuran wajib", "tidak membayar iuran wajib", "berhak menerima sisa hasil usaha", "tidak berhak menerima sisa hasil usaha"],
    ["pengemudi ojek daring", "memiliki SIM C", "tidak memiliki SIM C", "lulus uji keterampilan berkendara", "tidak lulus uji keterampilan berkendara"],
    ["atlet nasional", "berlatih setiap hari", "tidak berlatih setiap hari", "memiliki stamina prima", "tidak memiliki stamina prima"],
    ["penerima beasiswa", "memiliki IPK minimal 3,0", "tidak memiliki IPK minimal 3,0", "wajib membuat laporan semester", "tidak wajib membuat laporan semester"],
    ["petugas medis", "mengikuti vaksinasi", "tidak mengikuti vaksinasi", "boleh bertugas di ruang isolasi", "tidak boleh bertugas di ruang isolasi"],
    ["peserta lomba", "mendaftar sebelum tanggal 10", "tidak mendaftar sebelum tanggal 10", "mendapat kaus panitia", "tidak mendapat kaus panitia"],
  ];
  function siloCampuran() {
    const [G, p1, np1, p2, np2] = pick(CAMP);
    const nama = pick(ORANG);
    const pr = [`Semua ${G} ${p1}.`, `Jika seseorang ${p1}, maka ia ${p2}.`];
    if (chance(0.55)) {
      const op = opts(`${nama} ${p2}.`, [`${nama} ${np2}.`, `${nama} ${np1}.`, `${nama} bukan ${G}.`, `${nama} ${p1}, tetapi ${np2}.`, TDK + "."]);
      return { sub: "Silogisme (campuran)", t: qSilo(pr.concat([`${nama} adalah ${G}.`])), ...op,
        b: `<p>${nama} adalah ${G} → (semua ${G} ${p1}) → ${nama} ${p1} → (jika ${p1} maka ${p2}) → <b>${nama} ${p2}</b>.</p>` };
    }
    const op = opts(`${nama} bukan ${G}.`, [`${nama} adalah ${G}.`, `${nama} ${p1}.`, `${nama} ${p2}.`, `Sebagian ${G} ${np2}.`, TDK + "."]);
    return { sub: "Silogisme (campuran)", t: qSilo(pr.concat([`${nama} ${np2}.`])), ...op,
      b: `<p>${nama} ${np2} → (modus tollens dari "jika ${p1} maka ${p2}") → ${nama} ${np1} → karena semua ${G} ${p1}, maka <b>${nama} bukan ${G}</b>.</p>` };
  }
  GEN.extend("silogisme", [{ w: 0.25, f: siloCampuran }]);
})();
