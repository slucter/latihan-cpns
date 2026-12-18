/* =========================================================
   Generator NUMERIK tambahan (soal cerita yang sering keluar di TIU):
   geometri, peluang & kaidah pencacahan, perbandingan senilai/berbalik,
   hari-tanggal-jam
   ========================================================= */
(() => {
  const { ri, pick, chance, shuffle, gcd, fmt, Fr, opts, numOpts, frOpts } = GEN.U;
  const R = GEN.reg;
  const ans = v => `<p>Jadi, jawabannya <b>${v}</b>.</p>`;
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const C = (n, r) => fact(n) / (fact(r) * fact(n - r));
  const P = (n, r) => fact(n) / fact(n - r);
  const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const clock = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + "." + String(m % 60).padStart(2, "0"); };
  const durasi = m => (Math.floor(m / 60) ? Math.floor(m / 60) + " jam" : "") + (m % 60 ? (m >= 60 ? " " : "") + (m % 60) + " menit" : "");
  const deg = x => fmt(x) + "°";

  // ===================================================== GEOMETRI
  R("geometri", { nama: "Geometri & bangun ruang", kat: "numerik", grup: "Numerik", desc: "Pythagoras, keliling & luas, lingkaran (π = 22/7), volume & debit, sudut", gen() {
    const tipe = pick(["pyth", "pyth", "lingkaran", "roda", "keramik", "pagar", "volume", "tabung", "sudut", "sudut"]);
    if (tipe === "pyth") {
      const [a0, b0, c0] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]);
      const k = c0 >= 25 ? 1 : pick([1, 2, 3]);
      const a = a0 * k, b = b0 * k, c = c0 * k;
      if (chance(0.5)) {
        const [jarak, tinggi] = chance(0.5) ? [a, b] : [b, a];
        const op = numOpts(tinggi, [c - jarak, c + jarak, jarak, tinggi + 1, tinggi - 1, tinggi + 2, tinggi - 2], { int: true });
        return { sub: "Geometri (Pythagoras)", t: `<p>Sebuah tangga sepanjang ${c} m disandarkan pada dinding tegak. Jarak kaki tangga ke dinding ${jarak} m. Tinggi ujung atas tangga dari lantai adalah … m.</p>`, ...op,
          b: `<p>Tangga, dinding, dan lantai membentuk segitiga siku-siku; tangga adalah sisi miring.</p><p>Tinggi = √(${c}² − ${jarak}²) = √(${fmt(c * c)} − ${fmt(jarak * jarak)}) = √${fmt(tinggi * tinggi)} = <b>${tinggi}</b> m.</p><p class="small muted">Trik: ${a0}, ${b0}, ${c0} adalah tripel Pythagoras${k > 1 ? ` (di sini dikali ${k})` : ""}. Hafalkan tripel populer agar tidak perlu menghitung akar.</p>` };
      }
      const [u, tm] = chance(0.5) ? [a, b] : [b, a];
      const op = numOpts(c, [a + b, c + 1, c - 1, c + 2, Math.abs(a - b), c - 3], { int: true });
      return { sub: "Geometri (Pythagoras)", t: `<p>Sebuah kapal berlayar ${u} km ke arah utara, kemudian berbelok dan berlayar ${tm} km ke arah timur. Jarak terpendek kapal dari titik awal adalah … km.</p>`, ...op,
        b: `<p>Utara lalu timur membentuk sudut siku-siku. Jarak terpendek = sisi miring.</p><p>√(${u}² + ${tm}²) = √(${fmt(u * u)} + ${fmt(tm * tm)}) = √${fmt(c * c)} = <b>${c}</b> km.</p><p class="small muted">Jebakan: ${u} + ${tm} = ${u + tm} km adalah jarak yang ditempuh, bukan jarak dari titik awal.</p>` };
    }
    if (tipe === "lingkaran") {
      const k = ri(1, 5), r = 7 * k, pakaiD = chance(0.5), luas = chance(0.55);
      const L = 154 * k * k, K = 44 * k;
      const v = luas ? L : K;
      const op = numOpts(v, luas ? [K, 616 * k * k, L / 2, L + 154, 2 * L] : [L / 2, K / 2, 2 * K, K + 22, 22 * k], { int: true });
      return { sub: "Geometri (lingkaran)", t: `<p>Sebuah taman berbentuk lingkaran ${pakaiD ? `berdiameter ${2 * r} m` : `berjari-jari ${r} m`}. ${luas ? "Luas taman tersebut adalah … m²" : "Keliling taman tersebut adalah … m"} (π = 22/7).</p>`, ...op,
        b: `<p>${pakaiD ? `Jari-jari = diameter ÷ 2 = ${r} m. ` : ""}${luas ? `Luas = π × r² = 22/7 × ${r} × ${r} = 22 × ${k} × ${r} = <b>${fmt(L)}</b> m².` : `Keliling = 2 × π × r = 2 × 22/7 × ${r} = 44 × ${k} = <b>${fmt(K)}</b> m.`}</p><p class="small muted">Trik: kalau r kelipatan 7, coret 7 dengan penyebut π = 22/7 lebih dulu.</p>` };
    }
    if (tipe === "roda") {
      const k = ri(1, 6), r = 7 * k, n = pick([50, 100, 150, 200, 250, 500]);
      const kel = 44 * k; // cm
      const jarak = (n * kel) / 100; // m
      const op = numOpts(jarak, [jarak / 2, jarak * 2, (n * 22 * k) / 100 * 7, jarak + 44, jarak - 22].filter(x => x > 0), { });
      return { sub: "Geometri (lingkaran)", t: `<p>Sebuah roda berjari-jari ${r} cm berputar sebanyak ${n} kali. Jarak yang ditempuh roda adalah … m (π = 22/7).</p>`, ...op,
        b: `<p>Satu putaran = keliling roda = 2 × 22/7 × ${r} = ${kel} cm.</p><p>${n} putaran = ${n} × ${kel} = ${fmt(n * kel)} cm = <b>${fmt(jarak)}</b> m.</p><p class="small muted">Ingat ubah satuan: 100 cm = 1 m.</p>` };
    }
    if (tipe === "keramik") {
      const s = pick([20, 25, 40, 50]), p = ri(3, 9), l = ri(2, p);
      const per = 100 / s;
      if (!Number.isInteger(p * per) || !Number.isInteger(l * per)) throw 0;
      const v = p * per * l * per;
      const op = numOpts(v, [p * l * per, v / 2, v * 2, (p + l) * 2 * per, v + p * per], { int: true });
      return { sub: "Geometri (luas)", t: `<p>Lantai sebuah ruangan berukuran ${p} m × ${l} m akan dipasangi keramik persegi berukuran ${s} cm × ${s} cm. Banyak keramik yang dibutuhkan adalah … buah.</p>`, ...op,
        b: `<p>Ubah ke cm: ${p * 100} cm × ${l * 100} cm.</p><p>Banyak keramik = (${p * 100} ÷ ${s}) × (${l * 100} ÷ ${s}) = ${fmt(p * per)} × ${fmt(l * per)} = <b>${fmt(v)}</b> buah.</p><p class="small muted">Atau: luas lantai ÷ luas keramik = ${fmt(p * l * 10000)} ÷ ${s * s} = ${fmt(v)}.</p>` };
    }
    if (tipe === "pagar") {
      const d = pick([2, 3, 4, 5]), p = d * ri(5, 15), l = d * ri(3, 10);
      const kel = 2 * (p + l), v = kel / d;
      const op = numOpts(v, [v + 1, v + 4, v - 1, (p * l) / d, v + 2], { int: true });
      return { sub: "Geometri (keliling)", t: `<p>Sebuah kebun berbentuk persegi panjang berukuran ${p} m × ${l} m. Di sekeliling kebun akan dipasang tiang pagar dengan jarak antartiang ${d} m, termasuk satu tiang di setiap pojok. Banyak tiang yang dibutuhkan adalah … buah.</p>`, ...op,
        b: `<p>Keliling = 2 × (${p} + ${l}) = ${kel} m.</p><p>Lintasan <b>tertutup</b> (keliling), jadi banyak tiang = keliling ÷ jarak = ${kel} ÷ ${d} = <b>${v}</b>.</p><p class="small muted">Beda dengan garis lurus terbuka: di sana banyak tiang = panjang ÷ jarak + 1.</p>` };
    }
    if (tipe === "volume") {
      const p = ri(6, 15) * 10, l = ri(4, 10) * 10, t = ri(4, 10) * 10, q = pick([5, 6, 8, 10, 12, 15, 20, 25]);
      const V = (p * l * t) / 1000; // liter
      const m = V / q;
      if (!Number.isInteger(V) || !Number.isInteger(m) || m > 200) throw 0;
      const op = numOpts(m, [m * 10, m / 2, m + 5, m - 5, V / (q * 2)].filter(x => x > 0 && Number.isInteger(x)), { int: true });
      return { sub: "Geometri (volume & debit)", t: `<p>Sebuah bak air berbentuk balok berukuran panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Bak kosong itu diisi air dengan debit ${q} liter/menit. Waktu yang dibutuhkan sampai bak penuh adalah … menit.</p>`, ...op,
        b: `<p>Volume = ${p} × ${l} × ${t} = ${fmt(p * l * t)} cm³ = ${fmt(V)} liter (1 liter = 1.000 cm³).</p><p>Waktu = volume ÷ debit = ${fmt(V)} ÷ ${q} = <b>${fmt(m)}</b> menit.</p>` };
    }
    if (tipe === "tabung") {
      const k = ri(1, 3), r = 7 * k, t = ri(1, 5) * 10;
      const V = 154 * k * k * t;
      const op = numOpts(V, [44 * k * t, V / 2, V * 2, 22 * r * t, V + 1540], { int: true });
      return { sub: "Geometri (volume & debit)", t: `<p>Sebuah wadah berbentuk tabung memiliki jari-jari alas ${r} cm dan tinggi ${t} cm. Volume wadah tersebut adalah … cm³ (π = 22/7).</p>`, ...op,
        b: `<p>V = π × r² × t = 22/7 × ${r} × ${r} × ${t} = ${154 * k * k} × ${t} = <b>${fmt(V)}</b> cm³.</p><p class="small muted">Luas alas dulu (π r² = ${154 * k * k}), baru dikali tinggi.</p>` };
    }
    // sudut
    const s = pick(["segitiga", "segiN", "aljabar"]);
    if (s === "segitiga") {
      const a = ri(30, 85), b = ri(25, 175 - a - 20), c = 180 - a - b;
      const op = numOpts(c, [360 - a - b, 90 - (a - b), c + 10, c - 10, 180 - a, a + b - 90].filter(x => x > 0 && x < 360), { int: true, fmt: deg });
      return { sub: "Geometri (sudut)", t: `<p>Pada segitiga ABC, besar ∠A = ${a}° dan ∠B = ${b}°. Besar ∠C adalah …</p>`, ...op,
        b: `<p>Jumlah sudut dalam segitiga = 180°.</p><p>∠C = 180° − ${a}° − ${b}° = <b>${c}°</b>.</p>` };
    }
    if (s === "segiN") {
      const [n, nm] = pick([[5, "segilima"], [6, "segienam"], [8, "segidelapan"], [9, "segisembilan"], [10, "segisepuluh"], [12, "segi-12"]]);
      const total = (n - 2) * 180, tiap = total / n;
      const tanyaTotal = chance(0.4);
      const v = tanyaTotal ? total : tiap;
      const op = numOpts(v, tanyaTotal ? [n * 180, (n - 1) * 180, total - 180, 360, total + 360] : [360 / n, 180 - 360 / n + 10, tiap - 10, tiap + 15, (n * 180) / n].filter(x => x !== v), { int: !tanyaTotal || true, fmt: deg });
      return { sub: "Geometri (sudut)", t: `<p>Besar ${tanyaTotal ? "jumlah semua sudut dalam" : "setiap sudut dalam"} ${nm} beraturan adalah …</p>`, ...op,
        b: `<p>Jumlah sudut dalam segi-n = (n − 2) × 180° = (${n} − 2) × 180° = ${fmt(total)}°.</p>${tanyaTotal ? "" : `<p>Setiap sudut = ${fmt(total)}° ÷ ${n} = <b>${fmt(tiap)}°</b>.</p>`}<p class="small muted">Cara cepat sudut tiap segi-n beraturan: 180° − 360°/n = 180° − ${fmt(360 / n)}° = ${fmt(tiap)}°.</p>` };
    }
    const x = ri(10, 40), a = ri(1, 4), b = ri(1, 4);
    const ber = chance(0.5) ? 180 : 90;
    const c1 = ri(-15, 25), c2 = ber - (a + b) * x - c1;
    if (Math.abs(c2) > 60) throw 0;
    const e = (k, c) => `${k === 1 ? "" : k}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}`;
    const op = numOpts(x, [x + 5, x - 5, x + 10, Math.round((ber - c1) / (a + b)), x + 2].filter(y => y !== x), { int: true, fmt: deg });
    return { sub: "Geometri (sudut)", t: `<p>Dua sudut saling ${ber === 180 ? "berpelurus (jumlahnya 180°)" : "berpenyiku (jumlahnya 90°)"}. Besar sudut pertama (${e(a, c1)})° dan sudut kedua (${e(b, c2)})°. Nilai x adalah …</p>`, ...op,
      b: `<p>(${e(a, c1)}) + (${e(b, c2)}) = ${ber} → ${a + b}x ${c1 + c2 >= 0 ? "+" : "−"} ${Math.abs(c1 + c2)} = ${ber}.</p><p>${a + b}x = ${ber - c1 - c2} → x = <b>${x}°</b>.</p>` };
  } });

  // ===================================================== PELUANG & KAIDAH PENCACAHAN
  const fr = (n, d) => Fr.of(n, d);
  const hasil = (n, d) => { const v = Fr.of(n, d); return `${n}/${d}` + (v.n !== n ? ` = <b>${FS(v)}</b>` : "") ; };
  const FS = x => Fr.str(x, false);
  R("peluang", { nama: "Peluang & kaidah pencacahan", kat: "numerik", grup: "Numerik", desc: "Peluang koin/dadu/bola, frekuensi harapan, permutasi, kombinasi, susunan huruf", gen() {
    const tipe = pick(["koin", "dadu", "dadu", "bola", "bola2", "harapan", "susun", "pilih", "jabatan", "salaman", "kata"]);
    if (tipe === "koin") {
      const n = pick([2, 3, 3]), k = ri(0, n), atleast = chance(0.35);
      const tot = 2 ** n, cnt = atleast ? tot - 1 : C(n, k);
      const v = fr(cnt, tot);
      const op = frOpts(v, [fr(1, tot), fr(k || 1, n), fr(cnt + 1, tot), fr(Math.max(1, cnt - 1), tot), fr(1, 2), fr(cnt, 2 * n), fr(n, tot)]);
      return { sub: "Peluang", t: `<p>${n} keping uang logam dilempar bersamaan satu kali. Peluang muncul ${atleast ? "paling sedikit satu sisi gambar" : k === 0 ? "semua sisi angka (tidak ada gambar)" : k === n ? "semua sisi gambar" : `tepat ${k} sisi gambar`} adalah …</p>`, ...op,
        b: `<p>Banyak semua kemungkinan = 2<sup>${n}</sup> = ${tot}.</p><p>${atleast ? `Paling sedikit satu gambar = semua − (tidak ada gambar sama sekali) = ${tot} − 1 = ${cnt}.` : `Tepat ${k} gambar = C(${n}, ${k}) = ${cnt} kemungkinan.`}</p><p>Peluang = ${hasil(cnt, tot)}.</p><p>Jawaban: <b>${FS(v)}</b>.</p>` };
    }
    if (tipe === "dadu") {
      const EV = [
        ...[4, 5, 6, 7, 8, 9, 10].map(s => [`jumlah mata dadu ${s}`, (a, b) => a + b === s]),
        ["mata dadu kembar (sama)", (a, b) => a === b],
        ["jumlah mata dadu bilangan prima", (a, b) => [2, 3, 5, 7, 11].includes(a + b)],
        ["jumlah mata dadu lebih dari 9", (a, b) => a + b > 9],
        ["jumlah mata dadu kurang dari 5", (a, b) => a + b < 5],
        ["hasil kali mata dadu 12", (a, b) => a * b === 12],
      ];
      const [lbl, f] = pick(EV);
      let cnt = 0; const list = [];
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (f(a, b)) { cnt++; list.push(`(${a},${b})`); }
      const v = fr(cnt, 36);
      const op = frOpts(v, [fr(cnt + 1, 36), fr(Math.max(1, cnt - 1), 36), fr(cnt, 12), fr(cnt + 2, 36), fr(1, 6), fr(cnt, 18)]);
      return { sub: "Peluang", t: `<p>Dua buah dadu dilempar bersamaan satu kali. Peluang muncul ${lbl} adalah …</p>`, ...op,
        b: `<p>Ruang sampel 2 dadu = 6 × 6 = 36.</p><p>Kejadian yang cocok: ${list.join(", ")} → ${cnt} kejadian.</p><p>Peluang = ${hasil(cnt, 36)}.</p><p>Jawaban: <b>${FS(v)}</b>.</p>` };
    }
    if (tipe === "bola") {
      const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), T = a + b + c;
      const bukan = chance(0.4);
      const cnt = bukan ? a + b : a;
      const v = fr(cnt, T);
      const op = frOpts(v, [fr(a, b + c), fr(c, T), fr(b, T), fr(cnt + 1, T), fr(Math.max(1, cnt - 1), T), fr(cnt, T + 1)]);
      return { sub: "Peluang", t: `<p>Sebuah kotak berisi ${a} bola merah, ${b} bola putih, dan ${c} bola biru. Satu bola diambil secara acak. Peluang terambil bola ${bukan ? "<b>bukan</b> biru" : "merah"} adalah …</p>`, ...op,
        b: `<p>Total bola = ${a} + ${b} + ${c} = ${T}.</p><p>${bukan ? `Bukan biru = merah + putih = ${a + b}.` : `Bola merah = ${a}.`} Peluang = ${hasil(cnt, T)}.</p><p>Jawaban: <b>${FS(v)}</b>.</p>` };
    }
    if (tipe === "bola2") {
      const a = ri(3, 7), b = ri(2, 6), T = a + b;
      const v = fr(C(a, 2), C(T, 2));
      const op = frOpts(v, [fr(a * a, T * T), fr(a, T), fr(C(a, 2), T * T), fr(C(b, 2), C(T, 2)), fr(a * b, C(T, 2)), fr(C(a, 2) + 1, C(T, 2))]);
      return { sub: "Peluang", t: `<p>Dalam sebuah kantong terdapat ${a} kelereng hijau dan ${b} kelereng kuning. Diambil 2 kelereng sekaligus secara acak. Peluang terambil keduanya hijau adalah …</p>`, ...op,
        b: `<p>Diambil sekaligus → pakai kombinasi.</p><p>Cara ambil 2 hijau = C(${a}, 2) = ${C(a, 2)}. Semua cara ambil 2 dari ${T} = C(${T}, 2) = ${C(T, 2)}.</p><p>Peluang = ${hasil(C(a, 2), C(T, 2))}.</p><p>Jawaban: <b>${FS(v)}</b>.</p>` };
    }
    if (tipe === "harapan") {
      const N = pick([60, 120, 180, 240, 300, 360, 420, 600]);
      const [lbl, p, why] = pick([["mata dadu genap", fr(1, 2), "2, 4, 6 → 3 dari 6"], ["mata dadu prima", fr(1, 2), "2, 3, 5 → 3 dari 6"], ["mata dadu kelipatan 3", fr(1, 3), "3, 6 → 2 dari 6"], ["mata dadu 6", fr(1, 6), "1 dari 6"], ["mata dadu lebih dari 4", fr(1, 3), "5, 6 → 2 dari 6"], ["mata dadu kurang dari 3", fr(1, 3), "1, 2 → 2 dari 6"]]);
      const v = (N * p.n) / p.d;
      const op = numOpts(v, [N / 6, N / 2, N / 3, v + 10, v - 10, 2 * v].filter(x => x !== v), { int: true });
      return { sub: "Peluang (frekuensi harapan)", t: `<p>Sebuah dadu dilempar sebanyak ${N} kali. Frekuensi harapan muncul ${lbl} adalah … kali.</p>`, ...op,
        b: `<p>Peluang ${lbl} = ${p.n}/${p.d} (${why}).</p><p>Frekuensi harapan = peluang × banyak percobaan = ${p.n}/${p.d} × ${N} = <b>${v}</b> kali.</p>` };
    }
    if (tipe === "susun") {
      const n = ri(4, 7), damping = chance(0.45);
      const v = damping ? 2 * fact(n - 1) : fact(n);
      const op = numOpts(v, damping ? [fact(n), fact(n - 1), 2 * fact(n - 2), fact(n) - 2 * fact(n - 1), 4 * fact(n - 1)] : [n * n, fact(n - 1), fact(n) / 2, 2 * fact(n), n * (n - 1)], { int: true });
      return { sub: "Kaidah pencacahan (permutasi)", t: `<p>${n} orang akan duduk berjajar dalam satu baris. ${damping ? "Jika dua orang tertentu harus selalu duduk berdampingan, banyak" : "Banyak"} cara mereka duduk adalah …</p>`, ...op,
        b: damping ? `<p>Anggap dua orang itu satu "paket". Sekarang ada ${n - 1} unit → ${n - 1}! = ${fact(n - 1)} cara.</p><p>Dalam paket, dua orang bisa bertukar tempat → × 2! = 2.</p><p>Total = ${fact(n - 1)} × 2 = <b>${fmt(v)}</b>.</p>` : `<p>Urutan diperhatikan dan semua ikut → n! = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(" × ")} = <b>${fmt(v)}</b>.</p>` };
    }
    if (tipe === "pilih") {
      const n = ri(5, 10), k = ri(2, 4);
      const v = C(n, k);
      const op = numOpts(v, [P(n, k), C(n, k - 1), n * k, v + n, v * 2], { int: true });
      return { sub: "Kaidah pencacahan (kombinasi)", t: `<p>Dari ${n} orang pegawai akan dipilih ${k} orang untuk mengikuti pelatihan. Banyak cara memilih adalah …</p>`, ...op,
        b: `<p>Yang dipilih hanya ikut pelatihan (tidak ada jabatan/urutan) → <b>kombinasi</b>.</p><p>C(${n}, ${k}) = ${n}! ÷ (${k}! × ${n - k}!) = <b>${fmt(v)}</b>.</p><p class="small muted">Beda dengan permutasi: kalau ada jabatan berbeda (ketua, sekretaris, …) urutan penting.</p>` };
    }
    if (tipe === "jabatan") {
      const n = ri(5, 10);
      const v = P(n, 3);
      const op = numOpts(v, [C(n, 3), n ** 3, 3 * n, P(n, 2), v / 2], { int: true });
      return { sub: "Kaidah pencacahan (permutasi)", t: `<p>Dari ${n} calon akan dipilih ketua, sekretaris, dan bendahara. Setiap orang hanya boleh memegang satu jabatan. Banyak susunan pengurus yang mungkin adalah …</p>`, ...op,
        b: `<p>Jabatan berbeda → urutan penting → <b>permutasi</b>.</p><p>Ketua ${n} pilihan, sekretaris ${n - 1}, bendahara ${n - 2} → ${n} × ${n - 1} × ${n - 2} = <b>${fmt(v)}</b>.</p>` };
    }
    if (tipe === "salaman") {
      const n = ri(6, 20);
      const v = C(n, 2);
      const op = numOpts(v, [n * (n - 1), n * n, v + n, v - n, n * 2].filter(x => x > 0), { int: true });
      return { sub: "Kaidah pencacahan (kombinasi)", t: `<p>Dalam sebuah rapat yang dihadiri ${n} orang, setiap orang saling berjabat tangan tepat satu kali dengan setiap orang lainnya. Banyak jabat tangan yang terjadi adalah …</p>`, ...op,
        b: `<p>Jabat tangan A–B sama dengan B–A → kombinasi 2 dari ${n}.</p><p>C(${n}, 2) = ${n} × ${n - 1} ÷ 2 = <b>${fmt(v)}</b>.</p>` };
    }
    // susunan huruf
    const kata = pick(["BUKU", "MAMA", "KAKAK", "SAPI", "MERAH", "PAPAN", "SENIN", "SELASA", "KELAPA", "BAPAK", "KOTAK", "TAMAN"]);
    const cnt = {}; kata.split("").forEach(h => (cnt[h] = (cnt[h] || 0) + 1));
    const ul = Object.entries(cnt).filter(([, c]) => c > 1);
    const den = ul.reduce((a, [, c]) => a * fact(c), 1);
    const v = fact(kata.length) / den;
    const op = numOpts(v, [fact(kata.length), fact(kata.length) / 2, fact(kata.length - 1), v * 2, v / 2, v * 3, fact(kata.length) / (den * 2)].filter(x => x !== v), { int: true });
    return { sub: "Kaidah pencacahan (permutasi)", t: `<p>Banyak susunan huruf berbeda yang dapat dibentuk dari semua huruf pada kata "<b>${kata}</b>" adalah …</p>`, ...op,
      b: `<p>Ada ${kata.length} huruf${ul.length ? `, dengan huruf berulang: ${ul.map(([h, c]) => `${h} sebanyak ${c}`).join(", ")}` : " dan semuanya berbeda"}.</p><p>${ul.length ? `Permutasi dengan unsur sama = ${kata.length}! ÷ (${ul.map(([, c]) => c + "!").join(" × ")}) = ${fmt(fact(kata.length))} ÷ ${den}` : `${kata.length}!`} = <b>${fmt(v)}</b>.</p>` };
  } });

  // ===================================================== PERBANDINGAN SENILAI & BERBALIK NILAI
  R("perbandingan", { nama: "Perbandingan senilai & tidak senilai", kat: "numerik", grup: "Numerik", desc: "Senilai & berbalik nilai (tidak senilai): resep, bensin, pekerja-hari, persediaan pakan, kecepatan-waktu, skala peta, campuran larutan, perbandingan bertingkat", gen() {
    const tipe = pick(["resep", "bensin", "pekerja", "pakan", "kecepatan", "skala", "skala", "larutan", "bertingkat", "bertingkat"]);
    if (tipe === "resep") {
      const g = pick([25, 40, 50, 75, 100, 125, 150]), k = ri(3, 10), n = ri(4, 18);
      if (n === k) throw 0;
      const v = n * g;
      const op = numOpts(v, [k * g + n, v + g, v - g, (k * g * k) / n, v + 2 * g].filter(Number.isInteger), { int: true });
      return { sub: "Perbandingan senilai", t: `<p>Untuk membuat ${k} loyang kue diperlukan ${fmt(k * g)} gram tepung. Tepung yang diperlukan untuk membuat ${n} loyang kue adalah … gram.</p>`, ...op,
        b: `<p>Makin banyak kue, makin banyak tepung → <b>senilai</b>.</p><p>${n}/${k} × ${fmt(k * g)} = ${n} × ${g} = <b>${fmt(v)}</b> gram.</p>` };
    }
    if (tipe === "bensin") {
      const r = pick([8, 10, 12, 14, 15, 16]), L = ri(3, 9), D = r * ri(5, 40);
      const v = D / r;
      const op = numOpts(v, [v + 1, v - 1, v + 2, (L * r) / D * 10, v * 2].filter(x => Number.isInteger(x) && x > 0), { int: true });
      return { sub: "Perbandingan senilai", t: `<p>Sebuah mobil menghabiskan ${L} liter bensin untuk menempuh jarak ${L * r} km. Untuk menempuh jarak ${D} km, bensin yang diperlukan adalah … liter.</p>`, ...op,
        b: `<p>1 liter = ${L * r} ÷ ${L} = ${r} km (senilai).</p><p>${D} ÷ ${r} = <b>${v}</b> liter.</p>` };
    }
    if (tipe === "pekerja") {
      for (let t = 0; t < 60; t++) {
        const a = ri(6, 24), h = ri(12, 40), h2 = ri(6, h - 3);
        const need = (a * h) / h2;
        if (!Number.isInteger(need) || need === a) continue;
        const v = need - a;
        const op = numOpts(v, [need, a, v + 2, v - 2, h - h2].filter(x => x > 0 && x !== v), { int: true });
        return { sub: "Perbandingan berbalik nilai", t: `<p>Suatu pekerjaan dapat diselesaikan oleh ${a} orang dalam ${h} hari. Agar pekerjaan itu selesai dalam ${h2} hari, diperlukan tambahan pekerja sebanyak … orang (kemampuan bekerja sama).</p>`, ...op,
          b: `<p>Makin banyak pekerja, makin sedikit hari → <b>berbalik nilai</b>: pekerja × hari tetap.</p><p>${a} × ${h} = n × ${h2} → n = ${a * h} ÷ ${h2} = ${need} orang.</p><p>Tambahan = ${need} − ${a} = <b>${v}</b> orang.</p><p class="small muted">Jebakan: yang ditanya tambahannya, bukan jumlah total pekerja.</p>` };
      }
      throw 0;
    }
    if (tipe === "pakan") {
      for (let t = 0; t < 60; t++) {
        const n = ri(10, 60), h = ri(10, 40), m = ri(2, 30);
        const v = (n * h) / (n + m);
        if (!Number.isInteger(v) || v === h) continue;
        const op = numOpts(v, [h - m, (h * (n + m)) / n, v + 2, v - 2, h - v].filter(x => Number.isInteger(x) && x > 0 && x !== v), { int: true });
        return { sub: "Perbandingan berbalik nilai", t: `<p>Persediaan pakan cukup untuk ${n} ekor sapi selama ${h} hari. Jika ditambah ${m} ekor sapi, persediaan pakan itu akan habis dalam … hari.</p>`, ...op,
          b: `<p>Makin banyak sapi, makin cepat habis → berbalik nilai: ekor × hari tetap.</p><p>${n} × ${h} = ${n + m} × x → x = ${n * h} ÷ ${n + m} = <b>${v}</b> hari.</p>` };
      }
      throw 0;
    }
    if (tipe === "kecepatan") {
      for (let t = 0; t < 60; t++) {
        const v1 = ri(6, 16) * 5, t1 = pick([60, 90, 120, 150, 180, 240]), v2 = ri(6, 18) * 5;
        const t2 = (v1 * t1) / v2;
        if (v1 === v2 || !Number.isInteger(t2)) continue;
        const op = opts(durasi(t2), [durasi(t1), durasi(Math.abs(2 * t1 - t2)), durasi(t2 + 15), durasi(Math.max(15, t2 - 15)), durasi(t2 + 30)].filter(x => x));
        return { sub: "Perbandingan berbalik nilai", t: `<p>Dengan kecepatan rata-rata ${v1} km/jam, sebuah bus menempuh perjalanan dari kota A ke kota B dalam waktu ${durasi(t1)}. Jika kecepatan rata-ratanya ${v2} km/jam, waktu tempuhnya adalah …</p>`, ...op,
          b: `<p>Jarak sama: kecepatan × waktu tetap (berbalik nilai).</p><p>Jarak = ${v1} × ${t1 / 60} = ${fmt((v1 * t1) / 60)} km. Waktu baru = ${fmt((v1 * t1) / 60)} ÷ ${v2} jam = ${t2} menit = <b>${durasi(t2)}</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "skala") {
      const S = pick([50000, 100000, 200000, 250000, 400000, 500000, 1000000, 1500000, 2000000]);
      const mode = pick(["nyata", "peta", "cariSkala"]);
      for (let t = 0; t < 60; t++) {
        const cm = pick([2, 2.5, 3, 4, 4.5, 5, 6, 7.5, 8, 12, 15]);
        const km = (cm * S) / 100000;
        if (!Number.isInteger(km * 10)) continue;
        if (mode === "nyata") {
          const op = numOpts(km, [km * 10, km / 10, (cm * S) / 1000, km + cm, km * 2].filter(x => x > 0 && x !== km), { });
          return { sub: "Perbandingan (skala)", t: `<p>Jarak dua kota pada peta adalah ${fmt(cm)} cm. Jika skala peta 1 : ${fmt(S)}, jarak sebenarnya kedua kota adalah … km.</p>`, ...op,
            b: `<p>Jarak sebenarnya = ${fmt(cm)} × ${fmt(S)} = ${fmt(cm * S)} cm.</p><p>1 km = 100.000 cm → ${fmt(cm * S)} ÷ 100.000 = <b>${fmt(km)}</b> km.</p><p class="small muted">Trik: coret 5 nol dari penyebut skala, lalu kali jarak peta (cm → km langsung).</p>` };
        }
        if (mode === "peta") {
          const op = numOpts(cm, [cm * 10, cm / 10, cm + 1, cm * 2, cm / 2].filter(x => x > 0 && x !== cm), { });
          return { sub: "Perbandingan (skala)", t: `<p>Jarak sebenarnya dua tempat adalah ${fmt(km)} km. Pada peta berskala 1 : ${fmt(S)}, jarak kedua tempat itu adalah … cm.</p>`, ...op,
            b: `<p>${fmt(km)} km = ${fmt(km * 100000)} cm.</p><p>Jarak peta = ${fmt(km * 100000)} ÷ ${fmt(S)} = <b>${fmt(cm)}</b> cm.</p>` };
        }
        const SS = [S, S * 10, S / 10, S * 2, S / 2, S * 4].filter(x => Number.isInteger(x));
        const op = opts(`1 : ${fmt(S)}`, SS.slice(1).map(x => `1 : ${fmt(x)}`));
        return { sub: "Perbandingan (skala)", t: `<p>Jarak sebenarnya dua kota ${fmt(km)} km dan jarak pada peta ${fmt(cm)} cm. Skala peta tersebut adalah …</p>`, ...op,
          b: `<p>Skala = jarak peta : jarak sebenarnya (satuan sama).</p><p>${fmt(cm)} cm : ${fmt(km * 100000)} cm = 1 : ${fmt(km * 100000)} ÷ ${fmt(cm)} = <b>1 : ${fmt(S)}</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "larutan") {
      for (let t = 0; t < 80; t++) {
        if (chance(0.5)) {
          const a = ri(2, 12) * 5, p = pick([10, 20, 25, 30, 40, 50]), r = pick([5, 8, 10, 12, 15, 20, 25]);
          if (r >= p) continue;
          const tot = (a * p) / r, w = tot - a;
          if (!Number.isInteger(w) || w <= 0 || w > 300) continue;
          const op = numOpts(w, [tot, a, w / 2, w + 10, (a * (p - r)) / p].filter(x => x > 0 && x !== w), { });
          return { sub: "Perbandingan (campuran)", t: `<p>Terdapat ${a} liter larutan gula dengan kadar ${p}%. Agar kadarnya menjadi ${r}%, air yang harus ditambahkan adalah … liter.</p>`, ...op,
            b: `<p>Gula tidak berubah: ${p}% × ${a} = ${fmt((a * p) / 100)} liter.</p><p>Larutan baru: ${fmt((a * p) / 100)} ÷ ${r}% = ${fmt(tot)} liter.</p><p>Air ditambah = ${fmt(tot)} − ${a} = <b>${fmt(w)}</b> liter.</p>` };
        }
        const a = ri(1, 8) * 5, b = ri(1, 8) * 5, p = pick([10, 20, 30, 40, 50, 60]), q = pick([5, 10, 15, 20, 25, 30, 35, 40]);
        if (p === q) continue;
        const k = (a * p + b * q) / (a + b);
        if (!Number.isInteger(k * 2)) continue;
        const op = numOpts(k, [(p + q) / 2, k + 5, k - 5, k + 2.5, Math.max(p, q) - 2.5].filter(x => x > 0 && x !== k), { fmt: x => fmt(x) + "%" });
        return { sub: "Perbandingan (campuran)", t: `<p>${a} liter larutan garam berkadar ${p}% dicampur dengan ${b} liter larutan garam berkadar ${q}%. Kadar garam campuran adalah …</p>`, ...op,
          b: `<p>Garam total = ${p}% × ${a} + ${q}% × ${b} = ${fmt((a * p) / 100)} + ${fmt((b * q) / 100)} = ${fmt((a * p + b * q) / 100)} liter.</p><p>Kadar = ${fmt((a * p + b * q) / 100)} ÷ ${a + b} × 100% = <b>${fmt(k)}%</b>.</p>${a !== b ? `<p class="small muted">Jebakan: rata-rata biasa (${fmt((p + q) / 2)}%) hanya benar kalau volumenya sama.</p>` : ""}` };
      }
      throw 0;
    }
    // bertingkat A:B dan B:C
    for (let t = 0; t < 60; t++) {
      const a = ri(1, 6), b1 = ri(2, 7), b2 = ri(2, 7), c = ri(1, 8);
      if (gcd(a, b1) !== 1 || gcd(b2, c) !== 1 || b1 === b2) continue;
      const L = (b1 * b2) / gcd(b1, b2);
      const A = (a * L) / b1, B = L, Cc = (c * L) / b2;
      const g = gcd(gcd(A, B), Cc);
      const [x, y, z] = [A / g, B / g, Cc / g];
      if (x + y + z > 40) continue;
      const k = pick([5000, 10000, 20000, 25000, 50000]) * (chance(0.3) ? 2 : 1);
      const total = (x + y + z) * k;
      const ask = pick([0, 2]);
      const v = [x, y, z][ask] * k;
      const op = numOpts(v, [[x, y, z][ask === 0 ? 2 : 0] * k, (ask === 0 ? a : c) * k, y * k, v + k, v - k].filter(q => q > 0 && q !== v), { int: true, fmt: GEN.U.rp });
      const nm = ["Ali", "Bima", "Cika"];
      return { sub: "Perbandingan bertingkat", t: `<p>Perbandingan uang ${nm[0]} dan ${nm[1]} adalah ${a} : ${b1}, sedangkan perbandingan uang ${nm[1]} dan ${nm[2]} adalah ${b2} : ${c}. Jika jumlah uang mereka bertiga ${GEN.U.rp(total)}, uang ${nm[ask]} adalah …</p>`, ...op,
        b: `<p>Samakan bagian ${nm[1]} (KPK ${b1} dan ${b2} = ${L}).</p><p>${nm[0]} : ${nm[1]} = ${a} : ${b1} = ${A} : ${L}; ${nm[1]} : ${nm[2]} = ${b2} : ${c} = ${L} : ${Cc}.</p><p>Jadi ${nm[0]} : ${nm[1]} : ${nm[2]} = ${A} : ${B} : ${Cc}${g > 1 ? ` = ${x} : ${y} : ${z}` : ""} (jumlah ${x + y + z} bagian).</p><p>1 bagian = ${GEN.U.rp(total)} ÷ ${x + y + z} = ${GEN.U.rp(k)} → uang ${nm[ask]} = ${[x, y, z][ask]} × ${GEN.U.rp(k)} = <b>${GEN.U.rp(v)}</b>.</p>` };
    }
    throw 0;
  } });

  // ===================================================== HARI, TANGGAL & JAM
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const ZONA = { WIB: ["Jakarta", "Medan", "Pontianak", "Palembang", "Bandung"], WITA: ["Makassar", "Denpasar", "Balikpapan", "Mataram", "Kupang"], WIT: ["Jayapura", "Ambon", "Sorong", "Merauke"] };
  const ZOFF = { WIB: 0, WITA: 60, WIT: 120 };
  R("waktu", { nama: "Hari, tanggal & jam", kat: "numerik", grup: "Numerik", desc: "Hari ke-n, kalender, sudut jarum jam, durasi kegiatan, zona waktu WIB-WITA-WIT", gen() {
    const tipe = pick(["hari", "tanggal", "jam", "jam", "durasi", "zona"]);
    if (tipe === "hari") {
      const h0 = ri(0, 6), n = ri(20, 500), lalu = chance(0.3);
      const idx = (((h0 + (lalu ? -n : n)) % 7) + 7) % 7;
      const right = HARI[idx];
      const op = opts(right, shuffle(HARI.filter(h => h !== right)));
      return { sub: "Hari & kalender", t: `<p>Hari ini hari ${HARI[h0]}. ${n} hari ${lalu ? "yang lalu" : "lagi"} adalah hari …</p>`, ...op,
        b: `<p>Hari berulang setiap 7 hari. ${n} ÷ 7 = ${Math.floor(n / 7)} sisa <b>${n % 7}</b>.</p><p>${HARI[h0]} ${lalu ? "mundur" : "maju"} ${n % 7} hari → <b>${right}</b>.</p><p class="small muted">Trik: abaikan minggu penuh, cukup hitung sisanya.</p>` };
    }
    if (tipe === "tanggal") {
      const kabisat = chance(0.3);
      const ML = [31, kabisat ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      const h0 = ri(0, 6), m = ri(1, 11), d = ri(1, ML[m]);
      const doy = ML.slice(0, m).reduce((a, b) => a + b, 0) + d - 1;
      const right = HARI[(h0 + doy) % 7];
      const op = opts(right, shuffle(HARI.filter(h => h !== right)));
      return { sub: "Hari & kalender", t: `<p>Pada suatu tahun ${kabisat ? "kabisat" : "yang bukan tahun kabisat"}, tanggal 1 Januari jatuh pada hari ${HARI[h0]}. Tanggal ${d} ${BULAN[m]} pada tahun yang sama jatuh pada hari …</p>`, ...op,
        b: `<p>Selisih hari dari 1 Januari: ${ML.slice(0, m).map((x, i) => `${BULAN[i].slice(0, 3)} ${x}`).join(" + ")} + ${d - 1} = ${doy} hari.</p><p>${doy} ÷ 7 = ${Math.floor(doy / 7)} sisa ${doy % 7} → ${HARI[h0]} + ${doy % 7} hari = <b>${right}</b>.</p>${kabisat ? `<p class="small muted">Tahun kabisat: Februari 29 hari.</p>` : ""}` };
    }
    if (tipe === "jam") {
      const h = ri(1, 12), m = pick([0, 10, 20, 30, 40, 50, 15, 45, 24, 36]);
      if (m % 2) throw 0;
      const raw = Math.abs(30 * (h % 12) - 5.5 * m), a = Math.min(raw, 360 - raw);
      if (a === 0) throw 0;
      const naive = Math.min(Math.abs(30 * (h % 12) - 6 * m), 360 - Math.abs(30 * (h % 12) - 6 * m));
      const op = numOpts(a, [naive, 360 - a, a + 15, Math.abs(a - 15), a + 30, a - 5].filter(x => x > 0 && x !== a && x <= 360), { fmt: deg });
      return { sub: "Sudut jarum jam", t: `<p>Besar sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam pada pukul ${clock(h * 60 + m)} adalah …</p>`, ...op,
        b: `<p>Rumus: sudut = |30 × jam − 5,5 × menit| = |30 × ${h % 12} − 5,5 × ${m}| = |${30 * (h % 12)} − ${fmt(5.5 * m)}| = ${fmt(raw)}°.</p>${raw > 180 ? `<p>Lebih dari 180°, jadi sudut terkecil = 360° − ${fmt(raw)}° = ${fmt(a)}°.</p>` : ""}<p>Jawaban: <b>${fmt(a)}°</b>.</p><p class="small muted">Jebakan: jarum pendek ikut bergeser 0,5° setiap menit, makanya pakai 5,5 bukan 6.</p>` };
    }
    if (tipe === "durasi") {
      const st = ri(28, 38) * 15, n = ri(2, 4), d = pick([45, 50, 60, 75, 90]), r = pick([10, 15, 20]);
      const end = st + n * d + (n - 1) * r;
      const op = opts(clock(end), [clock(st + n * d), clock(end + r), clock(st + n * d + n * r), clock(end - 5), clock(end + 30)]);
      return { sub: "Durasi & jam", t: `<p>Sebuah pelatihan terdiri atas ${n} sesi, masing-masing berlangsung ${durasi(d)}. Di antara dua sesi ada istirahat ${r} menit. Jika pelatihan dimulai pukul ${clock(st)}, pelatihan berakhir pukul …</p>`, ...op,
        b: `<p>Total sesi = ${n} × ${d} = ${n * d} menit. Istirahat hanya di <b>antara</b> sesi → ${n - 1} kali × ${r} = ${(n - 1) * r} menit.</p><p>Total ${n * d + (n - 1) * r} menit = ${durasi(n * d + (n - 1) * r)}. ${clock(st)} + ${durasi(n * d + (n - 1) * r)} = <b>${clock(end)}</b>.</p>` };
    }
    // zona waktu
    const zs = Object.keys(ZONA);
    const za = pick(zs), zb = pick(zs.filter(z => z !== za));
    const ca = pick(ZONA[za]), cb = pick(ZONA[zb]);
    const st = ri(24, 70) * 15, dur = pick([90, 105, 120, 135, 150, 165, 180, 210, 240, 270]);
    const diff = ZOFF[zb] - ZOFF[za];
    const arr = st + dur + diff;
    const op = opts(`${clock(arr)} ${zb}`, [`${clock(st + dur)} ${zb}`, `${clock(st + dur - diff)} ${zb}`, `${clock(arr + 30)} ${zb}`, `${clock(arr - 30)} ${zb}`, `${clock(arr + 60)} ${zb}`]);
    return { sub: "Zona waktu", t: `<p>Sebuah pesawat berangkat dari ${ca} pukul ${clock(st)} ${za} menuju ${cb}. Lama penerbangan ${durasi(dur)}. Pesawat tiba di ${cb} pukul … waktu setempat.</p>`, ...op,
      b: `<p>Tiba menurut jam ${za}: ${clock(st)} + ${durasi(dur)} = ${clock(st + dur)} ${za}.</p><p>${zb} ${diff > 0 ? "lebih cepat" : "lebih lambat"} ${Math.abs(diff) / 60} jam dari ${za} → ${clock(st + dur)} ${diff > 0 ? "+" : "−"} ${Math.abs(diff) / 60} jam = <b>${clock(arr)} ${zb}</b>.</p><p class="small muted">Urutan: WIB → WITA (+1 jam) → WIT (+2 jam dari WIB).</p>` };
  } });

  // ===================================================== KECUKUPAN DATA
  const KD = [
    "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup",
    "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup",
    "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup",
    "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA juga cukup untuk menjawab pertanyaan",
    "Pernyataan (1) dan (2) BERSAMA-SAMA tidak cukup untuk menjawab pertanyaan",
  ];
  const kdKey = (s1, s2, both) => (s1 && s2 ? "D" : s1 ? "A" : s2 ? "B" : both ? "C" : "E");
  const TPL = [
    () => { // nilai x dari persamaan linear
      const x = ri(2, 12), c = ri(2, 5), d = ri(1, 9), e = ri(1, x - 1 || 1);
      const lain = pick([
        { t: `x² = ${x * x}`, ok: false, w: `x² = ${x * x} → x = ${x} atau x = −${x}, belum pasti.` },
        { t: `x − ${e} = ${x - e}`, ok: true, w: `x = ${x - e} + ${e} = ${x}.` },
        { t: `x + y = ${x + ri(2, 9)}`, ok: false, w: "Ada dua variabel, satu persamaan → x belum bisa ditentukan." },
        { t: `x adalah bilangan bulat positif kurang dari ${x + 3}`, ok: false, w: `Banyak kemungkinan (1, 2, …, ${x + 2}).` },
      ]);
      return { q: "Berapakah nilai x?", a: { t: `${c}x + ${d} = ${c * x + d}`, ok: true, w: `${c}x = ${c * x} → x = ${x}.` }, b: lain, both: true, bw: lain.ok ? "" : `Dengan (1) saja nilai x sudah pasti, yaitu ${x}.` };
    },
    () => { // dua variabel
      const x = ri(5, 20), y = ri(1, x - 1), dep = chance(0.35), k = ri(2, 3);
      return { q: "Berapakah nilai x?", a: { t: `x + y = ${x + y}`, ok: false, w: "Satu persamaan dengan dua variabel → belum cukup." },
        b: dep ? { t: `${k}x + ${k}y = ${k * (x + y)}`, ok: false, w: "Satu persamaan dengan dua variabel → belum cukup." } : { t: `x − y = ${x - y}`, ok: false, w: "Satu persamaan dengan dua variabel → belum cukup." },
        both: !dep, bw: dep ? `Persamaan (2) hanyalah persamaan (1) dikali ${k}, jadi sebenarnya cuma satu informasi → tetap tidak cukup.` : `Eliminasi: 2x = ${2 * x} → x = ${x}.` };
    },
    () => { // luas persegi panjang
      const l = ri(3, 12), p = l + ri(2, 9), v = pick(["panjang", "selisih"]);
      return { q: "Berapakah luas sebuah persegi panjang?", a: { t: `Kelilingnya ${2 * (p + l)} cm`, ok: false, w: "Banyak pasangan panjang-lebar yang kelilingnya sama → luas belum pasti." },
        b: v === "panjang" ? { t: `Panjangnya ${p} cm`, ok: false, w: "Lebar belum diketahui." } : { t: `Panjangnya ${p - l} cm lebih dari lebarnya`, ok: false, w: "Hanya selisih, ukuran sebenarnya belum diketahui." },
        both: true, bw: `p + l = ${p + l} dan ${v === "panjang" ? `p = ${p}` : `p − l = ${p - l}`} → p = ${p}, l = ${l} → luas = ${p * l} cm².` };
    },
    () => { // luas persegi
      const s = ri(3, 15), sec = chance(0.5);
      return { q: "Berapakah luas sebuah persegi?", a: { t: `Kelilingnya ${4 * s} cm`, ok: true, w: `Sisi = ${4 * s} ÷ 4 = ${s} → luas ${s * s} cm².` },
        b: sec ? { t: `Panjang diagonalnya ${s}√2 cm`, ok: true, w: `Diagonal persegi = s√2 → s = ${s} → luas ${s * s} cm².` } : { t: `Panjang sisinya lebih dari ${s - 2} cm`, ok: false, w: "Hanya batas bawah, sisi belum pasti." },
        both: true, bw: "" };
    },
    () => { // umur
      const b = ri(4, 15), k = ri(2, 4), a = k * b, v = pick(["jumlah", "selisih", "tua"]);
      return { q: "Berapakah umur Ani sekarang?", a: { t: `Umur Ani ${k} kali umur Budi`, ok: false, w: "Umur Budi belum diketahui." },
        b: v === "jumlah" ? { t: `Jumlah umur Ani dan Budi ${a + b} tahun`, ok: false, w: "Satu persamaan dua variabel." } : v === "selisih" ? { t: `Ani ${a - b} tahun lebih tua daripada Budi`, ok: false, w: "Hanya selisih, umur sebenarnya belum diketahui." } : { t: "Ani lebih tua daripada Budi", ok: false, w: "Tidak ada angka sama sekali." },
        both: v !== "tua", bw: v === "tua" ? "Gabungan keduanya tetap tidak memberi angka → tidak cukup." : `Misal umur Budi b: ${v === "jumlah" ? `${k}b + b = ${a + b}` : `${k}b − b = ${a - b}`} → b = ${b} → Ani = ${a} tahun.` };
    },
    () => { // harga barang
      const bk = ri(3, 12) * 1000, pl = ri(2, 6) * 1000, dep = chance(0.3);
      return { q: "Berapakah harga sebuah buku?", a: { t: `Harga 3 buku dan 2 pulpen ${GEN.U.rp(3 * bk + 2 * pl)}`, ok: false, w: "Satu persamaan dua variabel." },
        b: dep ? { t: `Harga 6 buku dan 4 pulpen ${GEN.U.rp(6 * bk + 4 * pl)}`, ok: false, w: "Satu persamaan dua variabel." } : { t: `Harga sebuah pulpen ${GEN.U.rp(pl)}`, ok: false, w: "Tidak menyebut harga buku." },
        both: !dep, bw: dep ? "Pernyataan (2) = pernyataan (1) dikali 2, jadi tidak menambah informasi → tidak cukup." : `3 buku = ${GEN.U.rp(3 * bk + 2 * pl)} − 2 × ${GEN.U.rp(pl)} = ${GEN.U.rp(3 * bk)} → 1 buku = ${GEN.U.rp(bk)}.` };
    },
    () => { // rata-rata
      const n = ri(4, 10), avg = ri(60, 90);
      return { q: `Berapakah nilai rata-rata ${n} orang peserta tes?`, a: { t: `Jumlah nilai ${n} peserta tersebut ${n * avg}`, ok: true, w: `Rata-rata = ${n * avg} ÷ ${n} = ${avg}.` },
        b: { t: `Nilai tertinggi ${Math.min(100, avg + ri(5, 10))} dan nilai terendah ${avg - ri(5, 15)}`, ok: false, w: "Nilai peserta lain tidak diketahui." }, both: true, bw: "" };
    },
    () => { // jarak
      const v = ri(6, 16) * 5, t = ri(2, 5), e = chance(0.3);
      return { q: "Berapakah jarak kota P ke kota Q?", a: { t: `Sebuah mobil dari P ke Q melaju dengan kecepatan rata-rata ${v} km/jam`, ok: false, w: "Waktu tempuh belum diketahui." },
        b: e ? { t: "Mobil itu berangkat dari P pukul 07.00", ok: false, w: "Jam tiba tidak diketahui." } : { t: `Mobil itu berangkat pukul 07.00 dan tiba di Q pukul ${String(7 + t).padStart(2, "0")}.00`, ok: false, w: "Kecepatan belum diketahui." },
        both: !e, bw: e ? "Lama perjalanan tetap tidak diketahui → tidak cukup." : `Waktu ${t} jam → jarak = ${v} × ${t} = ${v * t} km.` };
    },
    () => { // persen pegawai
      const N = ri(4, 20) * 10, p = pick([20, 30, 40, 60, 70]), F = (N * p) / 100, alt = chance(0.5);
      return { q: "Berapa banyak pegawai laki-laki di kantor itu?", a: { t: `${p}% pegawai di kantor itu adalah perempuan`, ok: false, w: "Jumlah pegawai belum diketahui." },
        b: alt ? { t: `Jumlah seluruh pegawai ${N} orang`, ok: false, w: "Komposisi laki-laki/perempuan belum diketahui." } : { t: `Banyak pegawai perempuan ${F} orang`, ok: false, w: "Jumlah pegawai seluruhnya belum diketahui." },
        both: true, bw: alt ? `Laki-laki = ${100 - p}% × ${N} = ${N - F} orang.` : `Total = ${F} ÷ ${p}% = ${N} → laki-laki = ${N - F} orang.` };
    },
    () => { // lingkaran
      const k = ri(1, 4), r = 7 * k, both = chance(0.5);
      return { q: "Berapakah keliling sebuah lingkaran? (π = 22/7)", a: { t: `Jari-jarinya ${r} cm`, ok: true, w: `K = 2 × 22/7 × ${r} = ${44 * k} cm.` },
        b: both ? { t: `Luasnya ${154 * k * k} cm²`, ok: true, w: `π r² = ${154 * k * k} → r = ${r} → K = ${44 * k} cm.` } : { t: `Diameternya lebih dari ${r} cm`, ok: false, w: "Hanya batas, ukuran pasti tidak diketahui." },
        both: true, bw: "" };
    },
    () => { // bilangan prima
      const [lo, hi, pr] = pick([[20, 28, 23], [32, 40, 37], [48, 58, 53], [90, 100, 97], [24, 30, 29], [62, 70, 67]]);
      const sq = Math.floor(Math.sqrt(pr - 1)), rest = pr - sq * sq, ok2 = chance(0.5);
      return { q: "Berapakah nilai n?", a: { t: `n adalah bilangan prima di antara ${lo} dan ${hi}`, ok: true, w: `Satu-satunya bilangan prima di antara ${lo} dan ${hi} adalah ${pr}.` },
        b: ok2 ? { t: `n = ${sq}² + ${rest}`, ok: true, w: `n = ${sq * sq} + ${rest} = ${pr}.` } : { t: "n adalah bilangan ganjil", ok: false, w: "Banyak bilangan ganjil." }, both: true, bw: "" };
    },
    () => { // pekerjaan
      const [a, b] = pick([[6, 12], [10, 15], [12, 24], [20, 30], [4, 12], [3, 6]]);
      return { q: "Berapa hari pekerjaan itu selesai jika Rudi dan Sari bekerja bersama?", a: { t: `Rudi sendiri dapat menyelesaikannya dalam ${a} hari`, ok: false, w: "Kemampuan Sari belum diketahui." },
        b: { t: `Sari sendiri dapat menyelesaikannya dalam ${b} hari`, ok: false, w: "Kemampuan Rudi belum diketahui." }, both: true, bw: `T = (${a} × ${b}) ÷ (${a} + ${b}) = ${(a * b) / (a + b)} hari.` };
    },
  ];
  R("kecukupan", { nama: "Kecukupan data", kat: "numerik", grup: "Numerik", desc: "Tentukan apakah pernyataan (1), (2), keduanya, atau tidak ada yang cukup untuk menjawab", gen() {
    const T0 = pick(TPL)();
    let s1 = T0.a, s2 = T0.b;
    if (chance(0.5)) [s1, s2] = [s2, s1];
    const k = kdKey(s1.ok, s2.ok, T0.both);
    const v = x => (x.ok ? "<b>cukup</b>" : "<b>tidak cukup</b>");
    return { sub: "Kecukupan data", t: `<p>${T0.q}</p><ol class="premis"><li>${s1.t}</li><li>${s2.t}</li></ol><p>Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.</p>`, o: KD, k,
      b: `<p><b>(1) saja:</b> ${v(s1)}. ${s1.w}</p><p><b>(2) saja:</b> ${v(s2)}. ${s2.w}</p>${!s1.ok && !s2.ok ? `<p><b>Digabung:</b> ${T0.both ? "<b>cukup</b>" : "<b>tetap tidak cukup</b>"}. ${T0.bw}</p>` : ""}<p>Jawaban: <b>${k}</b>.</p><p class="small muted">Urutan cek: (1) sendiri → (2) sendiri → baru gabungan. Kamu tidak perlu menghitung jawabannya sampai selesai, cukup tahu <i>bisa</i> dihitung atau tidak.</p>` };
  } });
})();
