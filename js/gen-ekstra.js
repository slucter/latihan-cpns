/* =========================================================
   Variasi soal tambahan untuk jenis numerik (generator versi 2).
   Dipasang lewat GEN.extend: soal lama (versi 1) tidak berubah,
   soal baru mengambil acak dari model lama + model di bawah ini.
   ========================================================= */
(() => {
  const { ri, pick, chance, shuffle, sample, gcd, lcm, fmt, rp, sup, Fr, opts, numOpts, frOpts, PK, PK_INFO } = GEN.U;
  const X = GEN.extend;
  const signed = n => (n >= 0 ? "+" : "−") + fmt(Math.abs(n));
  const list = a => a.map(fmt).join(", ");
  const diffs = a => a.slice(1).map((x, i) => x - a[i]);
  const pre = s => `<pre class="teks">${s}</pre>`;
  const ans = v => `<p>Jadi, jawabannya <b>${v}</b>.</p>`;
  const K = (P, Q) => (Math.abs(P - Q) < 1e-9 ? "C" : P > Q ? "A" : "B");
  const KT = k => ({ A: "P &gt; Q", B: "P &lt; Q", C: "P = Q", D: "hubungan P dan Q tidak dapat ditentukan" })[k];
  const pk = (k, t, b) => ({ sub: "Perbandingan kuantitatif", t: t + PK_INFO, o: PK, k, b: b + `<p>Jawaban: <b>${KT(k)}</b>.</p>` });
  const FS = x => Fr.str(x, false);
  const r2 = x => Math.round(x * 100) / 100;
  const tbl = (head, rows) => `<div class="table-wrap"><table><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ""}>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => (i ? `<td class="num">${typeof c === "number" ? fmt(c) : c}</td>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</table></div>`;
  const NAMA = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fani", "Gilang", "Hana", "Irfan", "Joko", "Rina", "Sari"];
  const H = n => String.fromCharCode(65 + ((((n - 1) % 26) + 26) % 26));
  const hNum = n => ((((n - 1) % 26) + 26) % 26) + 1;
  const durasi = m => (Math.floor(m / 60) ? Math.floor(m / 60) + " jam" : "") + (m % 60 ? (m >= 60 ? " " : "") + (m % 60) + " menit" : "");

  // ---------- gambar diagram (SVG) ----------
  const COL = ["#2b59ff", "#f2a20c", "#16a36a", "#dc3545", "#7c3aed", "#0ea5e9"];
  const TX = "#1f2937", GR = "#cbd5e1";
  const svg = (w, h, inner) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" font-family="Segoe UI, Arial, sans-serif">${inner}</svg>`;
  function niceStep(mx) {
    const raw = mx / 4, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    for (const m of [1, 2, 2.5, 3, 4, 5, 10]) if (m * mag * 4 >= mx) return m * mag;
    return 10 * mag;
  }
  // diagram batang; series = [{nama, v:[…]}]
  function barSVG(labels, series, satuan) {
    const W = 420, Hh = 250, L = 48, B = 34, T = series.length > 1 ? 34 : 16, R = 8;
    const all = series.flatMap(s => s.v), st = niceStep(Math.max(...all)), top = st * 4;
    const ph = Hh - B - T, pw = W - L - R, slot = pw / labels.length;
    const bw = Math.min(46, (slot * 0.7) / series.length);
    const y = v => T + ph - (v / top) * ph;
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const yy = y(st * i);
      g += `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${GR}" stroke-width="1"/>`;
      g += `<text x="${L - 6}" y="${yy + 4}" font-size="11" text-anchor="end" fill="${TX}">${fmt(st * i)}</text>`;
    }
    labels.forEach((lb, i) => {
      const x0 = L + slot * i + (slot - bw * series.length) / 2;
      series.forEach((s, j) => {
        const x = x0 + j * bw, v = s.v[i];
        g += `<rect x="${x}" y="${y(v)}" width="${bw - 3}" height="${y(0) - y(v)}" fill="${COL[j]}" rx="2"/>`;
        g += `<text x="${x + (bw - 3) / 2}" y="${y(v) - 4}" font-size="${series.length > 1 ? 10 : 11}" text-anchor="middle" fill="${TX}" font-weight="600">${fmt(v)}</text>`;
      });
      g += `<text x="${L + slot * i + slot / 2}" y="${Hh - B + 16}" font-size="12" text-anchor="middle" fill="${TX}">${lb}</text>`;
    });
    g += `<line x1="${L}" y1="${y(0)}" x2="${W - R}" y2="${y(0)}" stroke="${TX}" stroke-width="1"/>`;
    if (series.length > 1) series.forEach((s, j) => {
      const x = L + j * 170;
      g += `<rect x="${x}" y="6" width="12" height="12" fill="${COL[j]}" rx="2"/><text x="${x + 17}" y="16" font-size="11.5" fill="${TX}">${s.nama}</text>`;
    });
    if (satuan) g += `<text x="${L}" y="${Hh - 4}" font-size="10.5" fill="#64748b">Satuan: ${satuan}</text>`;
    return svg(W, Hh, g);
  }
  // diagram lingkaran; items = [{nama, p}] (p dalam persen)
  function pieSVG(items) {
    const W = 420, Hh = 230, cx = 112, cy = 115, r = 100;
    let a0 = -Math.PI / 2, g = "";
    items.forEach((it, i) => {
      const a1 = a0 + (it.p / 100) * Math.PI * 2, big = it.p > 50 ? 1 : 0;
      const p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`;
      g += `<path d="M ${cx} ${cy} L ${p(a0, r)} A ${r} ${r} 0 ${big} 1 ${p(a1, r)} Z" fill="${COL[i]}" stroke="#fff" stroke-width="1.5"/>`;
      const am = (a0 + a1) / 2;
      g += `<text x="${(cx + r * 0.62 * Math.cos(am)).toFixed(1)}" y="${(cy + r * 0.62 * Math.sin(am) + 4).toFixed(1)}" font-size="12.5" font-weight="700" text-anchor="middle" fill="#fff">${fmt(it.p)}%</text>`;
      g += `<rect x="236" y="${32 + i * 30}" width="14" height="14" fill="${COL[i]}" rx="3"/><text x="257" y="${44 + i * 30}" font-size="12.5" fill="${TX}">${it.nama}</text>`;
      a0 = a1;
    });
    return svg(W, Hh, g);
  }
  // persen acak kelipatan 5, minimal 10, total 100
  function persenAcak(n) {
    const p = Array(n).fill(10);
    for (let s = (100 - 10 * n) / 5; s > 0; s--) p[ri(0, n - 1)] += 5;
    return p;
  }
  const ratio = (a, b) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };

  // ===================================================== PERBANDINGAN KUANTITATIF
  function pkSubstitusi() {
    if (chance(0.5)) {
      const E = [
        ["x² + y²", (x, y) => x * x + y * y], ["(x + y)²", (x, y) => (x + y) ** 2], ["(x − y)²", (x, y) => (x - y) ** 2],
        ["x² − y²", (x, y) => x * x - y * y], ["2xy", (x, y) => 2 * x * y], ["x³", x => x ** 3], ["y³", (x, y) => y ** 3],
        ["xy", (x, y) => x * y], ["x + y", (x, y) => x + y], ["x − y", (x, y) => x - y], ["y − x", (x, y) => y - x],
      ];
      const V = [-4, -3, -2, -1, 1, 2, 3, 4, 5];
      const x = pick(V), y = pick(V);
      const [a, b] = sample(E, 2);
      const P = a[1](x, y), Q = b[1](x, y), k = K(P, Q);
      const sx = v => (v < 0 ? `(${fmt(v)})` : fmt(v));
      return pk(k, `<p>x = ${fmt(x)} dan y = ${fmt(y)}<br>P = ${a[0]}<br>Q = ${b[0]}</p>`,
        `<p>Substitusi x = ${sx(x)} dan y = ${sx(y)}:</p><p>P = ${a[0]} = <b>${fmt(P)}</b><br>Q = ${b[0]} = <b>${fmt(Q)}</b></p><p class="small muted">Hati-hati tanda negatif: (−a)² hasilnya positif, (−a)³ hasilnya negatif.</p>`);
    }
    const T = [
      ["x &gt; 0 dan y &gt; 0", "(x + y)²", "x² + y²", "A", "(x + y)² = x² + 2xy + y². Karena x dan y positif, 2xy &gt; 0, jadi P lebih besar."],
      ["x &lt; 0 dan y &gt; 0", "(x + y)²", "x² + y²", "B", "(x + y)² = x² + 2xy + y². Karena x negatif dan y positif, 2xy &lt; 0, jadi P lebih kecil."],
      ["x dan y bilangan real", "(x + y)²", "x² + y²", "D", "Selisihnya 2xy, bisa positif (x = 1, y = 1), negatif (x = −1, y = 1), atau nol (x = 0)."],
      ["x − y = 3", "x", "y", "A", "x = y + 3, jadi x selalu 3 lebih besar dari y."],
      ["x + y = 10", "x", "y", "D", "x = 6, y = 4 → P &gt; Q; x = 4, y = 6 → P &lt; Q. Tidak tunggal."],
      ["x = 2y dan y &gt; 0", "x", "y", "A", "y positif, x = 2y lebih besar dari y."],
      ["x = 2y", "x", "y", "D", "y = 1 → x = 2 (P &gt; Q); y = −1 → x = −2 (P &lt; Q); y = 0 → sama."],
      ["x/4 = y/6 dan x &gt; 0", "x", "y", "B", "y = 6x/4 = 1,5x. Karena x positif, y lebih besar dari x."],
      ["x/4 = y/6 dan x &lt; 0", "x", "y", "A", "y = 1,5x. Karena x negatif, 1,5x lebih negatif (lebih kecil) dari x."],
      ["x² = 25 dan y² = 16", "x", "y", "D", "x = ±5, y = ±4. Contoh x = 5, y = 4 → P &gt; Q; x = −5, y = 4 → P &lt; Q."],
      ["x² = 25, y² = 16, x &gt; 0, y &lt; 0", "x", "y", "A", "x = 5 dan y = −4."],
      ["3x + 2 = 2x + 7", "x", "5", "C", "3x − 2x = 7 − 2 → x = 5."],
      ["x &gt; 0", "x/2", "x/3", "A", "Bilangan positif dibagi 2 lebih besar daripada dibagi 3."],
      ["x &lt; 0", "x/2", "x/3", "B", "Contoh x = −6: x/2 = −3, x/3 = −2. −3 &lt; −2."],
    ];
    const [c, P, Q, k, why] = pick(T);
    return pk(k, `<p>Jika ${c}:<br>P = ${P}<br>Q = ${Q}</p>`, `<p>${why}</p>`);
  }

  function pkPersenBerantai() {
    const tipe = pick(["naikTurun", "naikNaik", "diskon"]);
    if (tipe === "naikTurun") {
      const A = ri(2, 30) * 10000, p = pick([10, 20, 25, 30, 40, 50]), naikDulu = chance(0.5);
      const P = (A * (100 + p) * (100 - p)) / 10000;
      const sama = chance(0.3), Q = sama ? P : A;
      const mid = naikDulu ? (A * (100 + p)) / 100 : (A * (100 - p)) / 100;
      return pk(K(P, Q), `<p>Harga sebuah barang mula-mula ${rp(A)}. Harga itu ${naikDulu ? `naik ${p}%, kemudian turun ${p}%` : `turun ${p}%, kemudian naik ${p}%`}.<br>P = harga akhir barang<br>Q = ${rp(Q)}</p>`,
        `<p>${rp(A)} → ${naikDulu ? "naik" : "turun"} ${p}% → ${rp(mid)} → ${naikDulu ? "turun" : "naik"} ${p}% → <b>${rp(P)}</b>.</p><p class="small muted">Trik: naik p% lalu turun p% (atau sebaliknya) selalu berakhir turun sebesar p²/100 % = ${fmt((p * p) / 100)}%.</p>`);
    }
    const p = pick([10, 20, 25, 30, 50]), q = pick([10, 20, 25, 40, 50]);
    const naik = tipe === "naikNaik";
    const tot = naik ? p + q + (p * q) / 100 : p + q - (p * q) / 100;
    const Q = pick([p + q, tot, naik ? tot + 2 : tot - 2]);
    const t = naik
      ? `<p>Gaji seorang pegawai naik ${p}% pada tahun pertama, lalu naik lagi ${q}% pada tahun kedua.<br>P = persentase kenaikan gaji selama dua tahun<br>Q = ${fmt(Q)}%</p>`
      : `<p>Sebuah toko memberikan diskon ${p}% + ${q}% (diskon kedua dihitung dari harga setelah diskon pertama).<br>P = persentase potongan total<br>Q = ${fmt(Q)}%</p>`;
    return pk(K(tot, Q), t,
      `<p>Misalkan harga/gaji awal 100. ${naik ? `Naik ${p}% → ${fmt(100 + p)}; naik ${q}% → ${fmt(100 + p)} + ${fmt(((100 + p) * q) / 100)} = ${fmt(100 + tot)}. Kenaikan total <b>${fmt(tot)}%</b>.` : `Diskon ${p}% → ${fmt(100 - p)}; diskon ${q}% → ${fmt(100 - p)} − ${fmt(((100 - p) * q) / 100)} = ${fmt(100 - tot)}. Potongan total <b>${fmt(tot)}%</b>.`}</p><p class="small muted">Rumus cepat: ${naik ? "a + b + ab/100" : "a + b − ab/100"} = ${p} ${naik ? "+" : "+"} ${q} ${naik ? "+" : "−"} ${fmt((p * q) / 100)} = ${fmt(tot)}%.</p>`);
  }

  function pkGeometri() {
    if (chance(0.5)) {
      const r = pick([7, 14, 21]), L = (22 / 7) * r * r;
      const s = Math.round(Math.sqrt(L)) + pick([-1, 0, 1]);
      return pk(K(L, s * s), `<p>P = luas lingkaran berjari-jari ${r} cm (π = 22/7)<br>Q = luas persegi dengan sisi ${s} cm</p>`,
        `<p>P = 22/7 × ${r} × ${r} = <b>${fmt(L)} cm²</b>.<br>Q = ${s} × ${s} = <b>${fmt(s * s)} cm²</b>.</p>`);
    }
    const d = pick([7, 14, 21, 28, 35, 42]), Kl = (22 / 7) * d;
    const s = Math.round(Kl / 4) + pick([-1, 0, 0, 1]);
    return pk(K(Kl, 4 * s), `<p>P = keliling lingkaran berdiameter ${d} cm (π = 22/7)<br>Q = keliling persegi dengan sisi ${s} cm</p>`,
      `<p>P = π × d = 22/7 × ${d} = <b>${fmt(Kl)} cm</b>.<br>Q = 4 × ${s} = <b>${fmt(4 * s)} cm</b>.</p>`);
  }

  function pkAkar() {
    let m = ri(2, 9), n = ri(2, 9);
    const tipe = pick(["jumlah", "jumlah", "kali", "kurang"]);
    if (tipe === "kurang") { if (m === n) throw 0; if (m < n) [m, n] = [n, m]; }
    let P, Q, Ps, Qs, why;
    if (tipe === "jumlah") { Ps = `√${m * m} + √${n * n}`; Qs = `√${m * m + n * n}`; P = m + n; Q = Math.sqrt(m * m + n * n); why = `${Ps} = ${m} + ${n} = ${P}. Kuadratkan: ${P}² = ${P * P}, sedangkan (${Qs})² = ${m * m + n * n}. Karena ${P * P} &gt; ${m * m + n * n}, ${Ps} &gt; ${Qs}.`; }
    else if (tipe === "kali") { Ps = `√${m * m} × √${n * n}`; Qs = `√${m * m * n * n}`; P = m * n; Q = m * n; why = `${Ps} = ${m} × ${n} = ${m * n}; ${Qs} = ${m * n} (karena √a × √b = √(a × b)).`; }
    else { Ps = `√${m * m} − √${n * n}`; Qs = `√${m * m - n * n}`; P = m - n; Q = Math.sqrt(m * m - n * n); why = `${Ps} = ${m} − ${n} = ${P}. Kuadratkan: ${P}² = ${P * P}, sedangkan (${Qs})² = ${m * m - n * n}. Karena ${P * P} &lt; ${m * m - n * n}, ${Ps} &lt; ${Qs}.`; }
    if (chance(0.5)) { [P, Q] = [Q, P]; [Ps, Qs] = [Qs, Ps]; }
    return pk(K(P, Q), `<p>P = ${Ps}<br>Q = ${Qs}</p>`, `<p>${why}</p><p class="small muted">Ingat: √a + √b ≠ √(a + b). Untuk membandingkan bentuk akar, kuadratkan keduanya.</p>`);
  }

  function pkPecDes() {
    const F = [[1, 8], [3, 8], [5, 8], [7, 8], [3, 16], [5, 16], [7, 16], [9, 16], [3, 20], [7, 20], [9, 25], [7, 40], [2, 3], [1, 3], [5, 6], [1, 6], [4, 9], [5, 7], [3, 7], [5, 11]];
    const [n, d] = pick(F), v = n / d;
    const q = Math.round((v + pick([0, 0, 0, 0.001, -0.001, 0.005, -0.005, 0.01, -0.01])) * 10000) / 10000;
    const pct = chance(0.45);
    const Qs = pct ? fmt(r2(q * 100)) + "%" : fmt(q);
    const Qv = pct ? r2(q * 100) / 100 : q;
    let dd = d; while (dd % 2 === 0) dd /= 2; while (dd % 5 === 0) dd /= 5;
    const vs = dd === 1 ? fmt(v) : v.toFixed(5).replace(".", ",") + "…";
    return pk(K(v, Qv), `<p>P = ${n}/${d}<br>Q = ${Qs}</p>`,
      `<p>P = ${n} ÷ ${d} = ${vs}${pct ? ` = ${dd === 1 ? fmt(v * 100) : (v * 100).toFixed(3).replace(".", ",") + "…"}%` : ""}.</p><p>Q = ${Qs}.</p><p class="small muted">Samakan bentuknya dulu (semua desimal atau semua persen), lalu bandingkan digit demi digit.</p>`);
  }

  function pkRataGab() {
    const n1 = ri(10, 40), n2 = chance(0.25) ? n1 : ri(10, 40), m1 = ri(60, 92), m2 = ri(60, 92);
    if (m1 === m2) throw 0;
    const P = (n1 * m1 + n2 * m2) / (n1 + n2), Q = (m1 + m2) / 2;
    const Ps = Math.abs(P - r2(P)) < 1e-9 ? "= " + fmt(P) : "≈ " + fmt(r2(P));
    return pk(K(P, Q), `<p>Kelas A terdiri atas ${n1} siswa dengan nilai rata-rata ${m1}. Kelas B terdiri atas ${n2} siswa dengan nilai rata-rata ${m2}.<br>P = rata-rata nilai gabungan kedua kelas<br>Q = ${fmt(Q)}</p>`,
      `<p>P = (${n1} × ${m1} + ${n2} × ${m2})/(${n1} + ${n2}) = ${fmt(n1 * m1 + n2 * m2)}/${n1 + n2} ${Ps}.</p><p>Q = (${m1} + ${m2}) ÷ 2 = ${fmt(Q)}.</p><p class="small muted">Trik: rata-rata gabungan lebih dekat ke kelas yang jumlah siswanya lebih banyak. Jika jumlah siswa sama, hasilnya sama dengan rata-rata biasa.</p>`);
  }

  function pkBulat() {
    const a = ri(-5, 10), w = ri(2, 5), b = a + w, mn = a + 1, mx = b - 1;
    const pos = pick(["bawah", "atas", "dalam", "tepiA", "tepiB"]);
    let c = pos === "bawah" ? mn - ri(1, 3) : pos === "atas" ? mx + ri(1, 3) : pos === "tepiA" ? a : pos === "tepiB" ? b : ri(mn, mx);
    const k = c < mn ? "A" : c > mx ? "B" : mn === mx ? "C" : "D";
    const xs = []; for (let i = mn; i <= mx; i++) xs.push(fmt(i));
    return pk(k, `<p>x adalah bilangan bulat yang memenuhi ${fmt(a)} &lt; x &lt; ${fmt(b)}.<br>P = x<br>Q = ${fmt(c)}</p>`,
      `<p>Nilai x yang mungkin: ${xs.join(", ")}.</p><p>${k === "A" ? `Semua nilai x lebih besar dari ${fmt(c)}.` : k === "B" ? `Semua nilai x lebih kecil dari ${fmt(c)}.` : k === "C" ? `Hanya ada satu nilai x, yaitu ${fmt(mn)}, sama dengan Q.` : `Ada nilai x yang tidak lebih besar dan ada yang tidak lebih kecil dari ${fmt(c)}.`}</p><p class="small muted">Tanda &lt; berarti batasnya tidak ikut. Tulis semua nilai yang mungkin, lalu bandingkan.</p>`);
  }

  X("pk", [{ w: 0.35, f: pkSubstitusi }, { w: 0.25, f: pkPersenBerantai }, { w: 0.2, f: pkGeometri }, { w: 0.2, f: pkAkar }, { w: 0.2, f: pkPecDes }, { w: 0.2, f: pkRataGab }, { w: 0.2, f: pkBulat }]);

  // ===================================================== PENYAJIAN DATA (diagram & tabel)
  const KOM = [["Produksi padi", "ribu ton"], ["Jumlah pengunjung perpustakaan", "orang"], ["Penjualan pupuk organik", "ton"], ["Jumlah surat masuk", "surat"], ["Jumlah peserta pelatihan", "orang"], ["Ekspor kopi", "ton"], ["Produksi jagung", "ribu ton"], ["Jumlah pelanggan internet desa", "pelanggan"]];

  function tabelBatang() {
    const th = ri(2018, 2021), yrs = [0, 1, 2, 3, 4].map(i => String(th + i));
    const [nm, sat] = pick(KOM);
    const step = pick([10, 20, 25, 50]);
    const v = yrs.map(() => ri(6, 24) * step);
    const tipe = pick(["persen", "persen", "rata", "turun", "jumlah", "selisih"]);
    let i0 = 0, p = 0;
    if (tipe === "persen") { i0 = ri(0, 3); p = pick([-25, -20, -10, 10, 20, 25, 40, 50]); v[i0] = ri(5, 15) * 20; v[i0 + 1] = (v[i0] * (100 + p)) / 100; }
    const fig = `<p>Perhatikan diagram batang ${nm.toLowerCase()} (${sat}) berikut.</p>` + barSVG(yrs, [{ nama: nm, v }], sat);
    const sum = v.reduce((a, b) => a + b, 0);
    if (tipe === "persen") {
      const P = Math.abs(p), naik = p > 0;
      const op = numOpts(P, [P + 5, P - 5, P + 10, r2((Math.abs(v[i0 + 1] - v[i0]) / v[i0 + 1]) * 100), P * 2, P / 2].filter(x => x > 0), { fmt: x => fmt(r2(x)) + "%", noFill: true });
      return { sub: "Penyajian data (diagram batang)", t: fig + `<p>Persentase ${naik ? "kenaikan" : "penurunan"} dari tahun ${yrs[i0]} ke tahun ${yrs[i0 + 1]} adalah …</p>`, ...op,
        b: `<p>Perubahan = ${fmt(v[i0 + 1])} − ${fmt(v[i0])} = ${fmt(v[i0 + 1] - v[i0])}.</p><p>Persentase = ${fmt(Math.abs(v[i0 + 1] - v[i0]))}/${fmt(v[i0])} × 100% = <b>${P}%</b>. (Selalu dibagi data tahun <b>awal</b>.)</p>` };
    }
    if (tipe === "rata") {
      const avg = sum / 5;
      const op = numOpts(avg, [avg + step, avg - step, sum / 4, v.slice().sort((a, b) => a - b)[2], avg + 2 * step, avg - 2 * step].filter(x => x > 0), { noFill: true });
      return { sub: "Penyajian data (diagram batang)", t: fig + `<p>Rata-rata per tahun selama ${yrs[0]}–${yrs[4]} adalah …</p>`, ...op,
        b: `<p>Jumlah = ${v.map(fmt).join(" + ")} = ${fmt(sum)}.</p><p>Rata-rata = ${fmt(sum)} ÷ 5 = <b>${fmt(avg)}</b>.</p>` };
    }
    if (tipe === "turun") {
      const d = diffs(v), mnD = Math.min(...d);
      if (mnD >= 0 || d.filter(x => x === mnD).length > 1) throw 0;
      const per = d.map((_, i) => `${yrs[i]}–${yrs[i + 1]}`), c = per[d.indexOf(mnD)];
      const op = opts(c, per.filter(x => x !== c).concat([`${yrs[0]}–${yrs[4]}`]));
      return { sub: "Penyajian data (diagram batang)", t: fig + `<p>Penurunan terbesar terjadi pada periode …</p>`, ...op,
        b: `<p>Perubahan tiap periode: ${d.map((x, i) => `${per[i]}: ${signed(x)}`).join("; ")}.</p><p>Penurunan terbesar ${signed(mnD)} pada <b>${c}</b>.</p>` };
    }
    if (tipe === "jumlah") {
      const op = numOpts(sum, [sum + step, sum - step, sum + 2 * step, sum - v[0], sum - v[4], sum + 10 * step], { noFill: true });
      return { sub: "Penyajian data (diagram batang)", t: fig + `<p>Jumlah ${nm.toLowerCase()} selama lima tahun tersebut adalah …</p>`, ...op,
        b: `<p>${v.map(fmt).join(" + ")} = <b>${fmt(sum)}</b> ${sat}.</p><p class="small muted">Trik: jumlahkan berpasangan yang mudah dulu.</p>` };
    }
    const [a, b] = sample([0, 1, 2, 3, 4], 2).sort((x, y) => x - y);
    if (v[a] === v[b]) throw 0;
    const s = Math.abs(v[b] - v[a]);
    const op = numOpts(s, [s + step, s - step, s + 2 * step, v[b] + v[a], s * 2, s + 3 * step].filter(x => x > 0), { noFill: true });
    return { sub: "Penyajian data (diagram batang)", t: fig + `<p>Selisih ${nm.toLowerCase()} tahun ${yrs[a]} dan tahun ${yrs[b]} adalah …</p>`, ...op,
      b: `<p>Tahun ${yrs[a]} = ${fmt(v[a])}, tahun ${yrs[b]} = ${fmt(v[b])}. Selisih = <b>${fmt(s)}</b> ${sat}.</p>` };
  }

  const PIE = [
    { j: "Komposisi pegawai sebuah kantor menurut bagian", u: "orang", k: ["Umum", "Keuangan", "Perencanaan", "Kepegawaian", "Teknologi Informasi"] },
    { j: "Pekerjaan orang tua siswa sebuah sekolah", u: "siswa", k: ["Petani", "Pedagang", "Karyawan swasta", "Wiraswasta", "Lainnya"] },
    { j: "Hasil panen sebuah desa", u: "ton", k: ["Padi", "Jagung", "Kedelai", "Cabai", "Kacang tanah"] },
    { j: "Pilihan ekstrakurikuler siswa", u: "siswa", k: ["Pramuka", "Futsal", "Paduan suara", "Robotik", "PMR"] },
    { j: "Penggunaan lahan pertanian sebuah kecamatan", u: "hektare", k: ["Sawah", "Ladang", "Kebun", "Kolam", "Lainnya"] },
    { j: "Moda transportasi pegawai menuju kantor", u: "orang", k: ["Motor", "Mobil", "Bus", "Kereta", "Sepeda"] },
  ];
  function tabelLingkaran() {
    const C = pick(PIE), n = pick([4, 5]), names = C.k.slice(0, n), p = persenAcak(n);
    const N = ri(10, 60) * 20, cnt = p.map(x => (N * x) / 100);
    const items = names.map((nama, i) => ({ nama, p: p[i] }));
    const [i, j] = sample([...Array(n).keys()], 2);
    const tipe = pick(["jumlah", "selisih", "rasio", "sudut", "balik"]);
    const head = `<p>Diagram lingkaran berikut menunjukkan ${C.j.charAt(0).toLowerCase() + C.j.slice(1)}${tipe === "balik" ? "" : `. Jumlah seluruhnya ${fmt(N)} ${C.u}`}.</p>` + pieSVG(items);
    const sub = "Penyajian data (diagram lingkaran)";
    if (tipe === "jumlah") {
      const c = cnt[i];
      const op = numOpts(c, [c + N / 20, c - N / 20, p[i], (N * (p[i] + 5)) / 100, (N * (p[i] - 5)) / 100, c * 2].filter(x => x > 0), { int: true });
      return { sub, t: head + `<p>Banyaknya ${C.u} pada kategori ${names[i]} adalah …</p>`, ...op,
        b: `<p>${p[i]}% × ${fmt(N)} = ${p[i]}/100 × ${fmt(N)} = <b>${fmt(c)}</b> ${C.u}.</p>` };
    }
    if (tipe === "selisih") {
      if (p[i] === p[j]) throw 0;
      const c = Math.abs(cnt[i] - cnt[j]);
      const op = numOpts(c, [c + N / 20, c - N / 20, cnt[i] + cnt[j], Math.abs(p[i] - p[j]), c * 2].filter(x => x > 0), { int: true });
      return { sub, t: head + `<p>Selisih banyaknya ${C.u} pada kategori ${names[i]} dan ${names[j]} adalah …</p>`, ...op,
        b: `<p>Selisih persen = ${Math.max(p[i], p[j])}% − ${Math.min(p[i], p[j])}% = ${Math.abs(p[i] - p[j])}%.</p><p>${Math.abs(p[i] - p[j])}% × ${fmt(N)} = <b>${fmt(c)}</b> ${C.u}. (Kurangkan persennya dulu, baru dikali total — lebih cepat.)</p>` };
    }
    if (tipe === "rasio") {
      if (p[i] === p[j]) throw 0;
      const c = ratio(p[i], p[j]);
      const op = opts(c, [ratio(p[j], p[i]), ratio(p[i] + 5, p[j]), ratio(p[i], p[j] + 5), ratio(p[i], 100), ratio(p[i] + 5, p[j] + 5), ratio(p[i] - 5 || 1, p[j])]);
      return { sub, t: head + `<p>Perbandingan banyaknya ${C.u} kategori ${names[i]} dan ${names[j]} adalah …</p>`, ...op,
        b: `<p>Cukup bandingkan persennya: ${p[i]} : ${p[j]} = <b>${c}</b> (dibagi FPB ${gcd(p[i], p[j])}).</p>` };
    }
    if (tipe === "sudut") {
      const c = p[i] * 3.6;
      const op = numOpts(c, [c + 18, c - 18, c + 36, p[i] * 3, p[i] * 4, c / 2].filter(x => x > 0), { fmt: x => fmt(x) + "°" });
      return { sub, t: head + `<p>Besar sudut pusat juring kategori ${names[i]} adalah …</p>`, ...op,
        b: `<p>Satu lingkaran = 360° = 100%, jadi 1% = 3,6°.</p><p>${p[i]}% × 3,6° = <b>${fmt(c)}°</b>.</p>` };
    }
    const c = N;
    const op = numOpts(c, [cnt[i] * 2, c + 100, c - 100, c + 200, (cnt[i] * 100) / (p[i] + 5), c * 2].filter(x => x > 0 && Number.isInteger(x)), { int: true });
    return { sub, t: head + `<p>Jika banyaknya kategori ${names[i]} adalah ${fmt(cnt[i])} ${C.u}, jumlah seluruhnya adalah …</p>`, ...op,
      b: `<p>${p[i]}% ↔ ${fmt(cnt[i])}. Maka 100% = ${fmt(cnt[i])} × 100/${p[i]} = <b>${fmt(c)}</b> ${C.u}.</p>` };
  }

  const DUA = [
    ["Beras premium", "Beras medium", "ton"], ["Pegawai laki-laki", "Pegawai perempuan", "orang"], ["Ekspor kopi", "Ekspor kakao", "ton"],
    ["Pelamar formasi teknis", "Pelamar formasi administrasi", "orang"], ["Produksi cabai", "Produksi bawang merah", "ton"], ["Surat masuk", "Surat keluar", "surat"],
  ];
  function tabelDua() {
    const [A, B, u] = pick(DUA), th = ri(2019, 2022), yrs = [0, 1, 2, 3].map(i => String(th + i));
    const a = yrs.map(() => ri(10, 60) * 10), b = yrs.map(() => ri(10, 60) * 10);
    const tipe = pick(["kontribusi", "kontribusi", "selisihMax", "rataNaik", "rasioTotal", "grafik"]);
    const mk = () => `<p>Perhatikan tabel berikut (satuan: ${u}).</p>` + tbl(["Jenis", ...yrs], [[A, ...a], [B, ...b]]);
    if (tipe === "kontribusi") {
      const j = ri(0, 3), T = ri(10, 50) * 20, pc = pick([20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80]);
      a[j] = (T * pc) / 100; b[j] = T - a[j];
      const op = numOpts(pc, [100 - pc, r2((a[j] / b[j]) * 100), pc + 5, pc - 5, pc + 10].filter(x => x > 0 && x < 100 && x !== pc), { fmt: x => fmt(r2(x)) + "%", noFill: true });
      return { sub: "Penyajian data (tabel)", t: mk() + `<p>Persentase ${A.toLowerCase()} terhadap total ${A.toLowerCase()} dan ${B.toLowerCase()} pada tahun ${yrs[j]} adalah …</p>`, ...op,
        b: `<p>Total ${yrs[j]} = ${fmt(a[j])} + ${fmt(b[j])} = ${fmt(T)}.</p><p>${fmt(a[j])}/${fmt(T)} × 100% = <b>${pc}%</b>. (Penyebutnya total, bukan ${B.toLowerCase()}.)</p>` };
    }
    if (tipe === "selisihMax") {
      const s = a.map((x, i) => Math.abs(x - b[i])), mx = Math.max(...s);
      if (s.filter(x => x === mx).length > 1) throw 0;
      const c = yrs[s.indexOf(mx)];
      const op = opts(c, yrs.filter(y => y !== c).concat(["Selisihnya sama setiap tahun"]));
      return { sub: "Penyajian data (tabel)", t: mk() + `<p>Selisih ${A.toLowerCase()} dan ${B.toLowerCase()} paling besar terjadi pada tahun …</p>`, ...op,
        b: `<p>Selisih tiap tahun: ${yrs.map((y, i) => `${y}: ${fmt(s[i])}`).join("; ")}.</p><p>Terbesar ${fmt(mx)} pada tahun <b>${c}</b>.</p>` };
    }
    if (tipe === "rataNaik") {
      const k = ri(2, 12) * 10 * pick([1, 1, 2]); a[3] = a[0] + 3 * k;
      const c = k;
      const op = numOpts(c, [(a[3] - a[0]) / 4, a[3] - a[0], c + 10, c - 10, (a[3] - a[0]) / 2].filter(x => x > 0 && Number.isInteger(x)), { int: true });
      return { sub: "Penyajian data (tabel)", t: mk() + `<p>Rata-rata kenaikan ${A.toLowerCase()} per tahun dari ${yrs[0]} sampai ${yrs[3]} adalah …</p>`, ...op,
        b: `<p>Kenaikan total = ${fmt(a[3])} − ${fmt(a[0])} = ${fmt(a[3] - a[0])} dalam <b>3</b> kali pergantian tahun (bukan 4).</p><p>Rata-rata = ${fmt(a[3] - a[0])} ÷ 3 = <b>${fmt(c)}</b> ${u} per tahun.</p>` };
    }
    if (tipe === "rasioTotal") {
      const sa = a.reduce((x, y) => x + y, 0), sb = b.reduce((x, y) => x + y, 0);
      if (sa === sb) throw 0;
      const g = gcd(sa, sb); if (sa / g > 60 || sb / g > 60) throw 0;
      const c = ratio(sa, sb);
      const op = opts(c, [ratio(sb, sa), ratio(sa + 10, sb), ratio(sa, sb + 10), ratio(sa - 10, sb), ratio(a[0], b[0]), ratio(a[3], b[3])]);
      return { sub: "Penyajian data (tabel)", t: mk() + `<p>Perbandingan total ${A.toLowerCase()} dan total ${B.toLowerCase()} selama ${yrs[0]}–${yrs[3]} adalah …</p>`, ...op,
        b: `<p>Total ${A.toLowerCase()} = ${a.map(fmt).join(" + ")} = ${fmt(sa)}.<br>Total ${B.toLowerCase()} = ${b.map(fmt).join(" + ")} = ${fmt(sb)}.</p><p>${fmt(sa)} : ${fmt(sb)} = <b>${c}</b>.</p>` };
    }
    // grafik batang ganda: tahun dengan jumlah keduanya terbesar
    const s = a.map((x, i) => x + b[i]), mx = Math.max(...s);
    if (s.filter(x => x === mx).length > 1) throw 0;
    const c = yrs[s.indexOf(mx)];
    const op = opts(c, yrs.filter(y => y !== c).concat(["Tidak dapat ditentukan"]));
    return { sub: "Penyajian data (diagram batang)", t: `<p>Perhatikan diagram batang berikut (satuan: ${u}).</p>` + barSVG(yrs, [{ nama: A, v: a }, { nama: B, v: b }], u) + `<p>Jumlah ${A.toLowerCase()} dan ${B.toLowerCase()} paling besar terjadi pada tahun …</p>`, ...op,
      b: `<p>Jumlah tiap tahun: ${yrs.map((y, i) => `${y}: ${fmt(a[i])} + ${fmt(b[i])} = ${fmt(s[i])}`).join("; ")}.</p><p>Terbesar pada tahun <b>${c}</b>.</p>` };
  }

  function tabelLulus() {
    const lok = pick([["Kota A", "Kota B", "Kota C", "Kota D", "Kota E"], ["Sesi 1", "Sesi 2", "Sesi 3", "Sesi 4", "Sesi 5"], ["Unit P", "Unit Q", "Unit R", "Unit S", "Unit T"]]);
    const ps = lok.map(() => ri(4, 20) * 20), pc = lok.map(() => ri(4, 16) * 5);
    const lu = ps.map((x, i) => (x * pc[i]) / 100);
    const head = `<p>Tabel berikut menunjukkan jumlah peserta dan persentase kelulusan sebuah seleksi.</p>` + tbl(["Lokasi", "Peserta", "Lulus (%)"], lok.map((l, i) => [l, ps[i], pc[i] + "%"]));
    if (chance(0.55)) {
      const mx = Math.max(...lu); if (lu.filter(x => x === mx).length > 1) throw 0;
      const c = lok[lu.indexOf(mx)];
      if (c === lok[pc.indexOf(Math.max(...pc))] && c === lok[ps.indexOf(Math.max(...ps))]) throw 0; // supaya tidak terlalu mudah
      const op = opts(c, lok.filter(x => x !== c));
      return { sub: "Penyajian data (tabel)", t: head + `<p>Lokasi dengan jumlah peserta lulus terbanyak adalah …</p>`, ...op,
        b: `<p>Jumlah lulus = peserta × persentase:</p><p>${lok.map((l, i) => `${l}: ${fmt(ps[i])} × ${pc[i]}% = ${fmt(lu[i])}`).join("<br>")}</p><p>Terbanyak: <b>${c}</b> (${fmt(mx)} orang). Persentase tertinggi belum tentu jumlahnya terbanyak.</p>` };
    }
    const tot = lu.reduce((a, b) => a + b, 0);
    const op = numOpts(tot, [tot + 10, tot - 10, tot + 20, tot - 20, tot + 5], { int: true });
    return { sub: "Penyajian data (tabel)", t: head + `<p>Jumlah seluruh peserta yang lulus adalah …</p>`, ...op,
      b: `<p>${lok.map((l, i) => `${l}: ${fmt(ps[i])} × ${pc[i]}% = ${fmt(lu[i])}`).join("<br>")}</p><p>Total = ${lu.map(fmt).join(" + ")} = <b>${fmt(tot)}</b> orang.</p>` };
  }

  X("tabel", [{ w: 1, f: tabelBatang }, { w: 0.9, f: tabelLingkaran }, { w: 0.8, f: tabelDua }, { w: 0.4, f: tabelLulus }]);
  Object.assign(GEN.types.tabel, { nama: "Penyajian data (tabel & diagram)", desc: "Tabel, diagram batang, diagram lingkaran: persentase, rata-rata, selisih, perbandingan, kontribusi" });

  // ===================================================== DERET HURUF
  const peta = nums => nums.map(n => `${H(n)}=${hNum(n)}`).join(", ");
  function dhPasangan() {
    const a0 = ri(1, 8), d1 = pick([1, 2, 3]), b0 = ri(18, 26), d2 = pick([1, 2, 3]) * (chance(0.8) ? -1 : 1);
    const pr = i => H(a0 + i * d1) + H(b0 + i * d2);
    const c = pr(4), a4 = a0 + 4 * d1, b4 = b0 + 4 * d2;
    const op = opts(c, [H(a4 + 1) + H(b4), H(a4) + H(b4 + 1), H(a4 - 1) + H(b4), H(a4) + H(b4 - 1), pr(5), H(b4) + H(a4)]);
    return { sub: "Deret huruf", t: `<p>Pasangan huruf selanjutnya dari deret berikut adalah …</p>` + pre([0, 1, 2, 3].map(pr).join(", ") + ", …"), ...op,
      b: `<p>Pisahkan huruf pertama dan kedua.</p><p>Huruf pertama: ${[0, 1, 2, 3].map(i => H(a0 + i * d1)).join(", ")} → ${signed(d1)} → <b>${H(a4)}</b>.<br>Huruf kedua: ${[0, 1, 2, 3].map(i => H(b0 + i * d2)).join(", ")} → ${signed(d2)} → <b>${H(b4)}</b>.${[0, 1, 2, 3, 4].some(i => b0 + i * d2 > 26) ? " (Lewat Z kembali ke A.)" : ""}</p>` + ans(c) };
  }
  function dhFibo() {
    let s, why;
    if (chance(0.5)) {
      const st = pick([[1, 2], [1, 3], [2, 3], [1, 1], [2, 2]]);
      s = st.slice(); while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]);
      why = `Setiap suku = jumlah dua suku sebelumnya (pola Fibonacci): ${s.slice(2).map((x, i) => `${s[i]} + ${s[i + 1]} = ${x}`).join("; ")}.`;
    } else {
      const s0 = ri(1, 11); s = [s0];
      for (let i = 0; i < 5; i++) s.push(s[i] + 2 ** i);
      why = `Selisihnya selalu dikali 2: ${diffs(s).map(signed).join(", ")}.`;
    }
    const n = s.length - 1, c = H(s[n]);
    if (s.slice(0, n).some(x => x > 26) || s[n] > 52) throw 0;
    const op = opts(c, [H(s[n] + 1), H(s[n] - 1), H(s[n - 1] + (s[n - 1] - s[n - 2])), H(s[n] + 2), H(s[n] - 2)]);
    return { sub: "Deret huruf", t: `<p>Huruf selanjutnya dari deret berikut adalah …</p>` + pre(s.slice(0, n).map(H).join(", ") + ", …"), ...op,
      b: `<p>Ubah ke angka: ${s.slice(0, n).map(x => `${H(x)}=${x}`).join(", ")}.</p><p>${why}</p>${s[n] > 26 ? `<p>Suku berikutnya ${s[n]} melewati 26, jadi dikurangi 26 → ${s[n] - 26} = ${c}.</p>` : ""}` + ans(c) };
  }
  const KON = "BCDFGHJKLMNPQRSTVWXYZ".split("");
  function dhKonsonan() {
    const k = pick([1, 2, 2, 3]), i0 = ri(0, 20 - 5 * k);
    const s = [0, 1, 2, 3, 4, 5].map(j => KON[i0 + j * k]);
    const c = s[5], al = s.map(h => h.charCodeAt(0) - 64);
    const near = d => String.fromCharCode(64 + Math.min(26, Math.max(1, al[5] + d)));
    const op = opts(c, [H(al[4] + (al[4] - al[3])), near(1), near(-1), KON[i0 + 5 * k + 1], KON[i0 + 5 * k - 1], near(2)]);
    return { sub: "Deret huruf", t: `<p>Huruf selanjutnya dari deret berikut adalah …</p>` + pre(s.slice(0, 5).join(", ") + ", …"), ...op,
      b: `<p>Deret ini hanya memakai <b>huruf konsonan</b> (A, I, U, E, O dilewati). Urutan konsonan: ${KON.join(" ")}.</p><p>Setiap suku ${k === 1 ? "maju 1 konsonan" : `maju ${k} konsonan`}: ${s.slice(0, 5).join(" → ")} → <b>${c}</b>.</p>` };
  }
  function dhHurufAngka() {
    const F = [
      [n => n, "angka = urutan huruf dalam alfabet (A = 1, B = 2, …)"],
      [n => 2 * n, "angka = 2 × urutan huruf"],
      [n => n * n, "angka = kuadrat urutan huruf"],
      [n => 27 - n, "angka = urutan huruf dihitung dari belakang (Z = 1, Y = 2, …)"],
      [n => n + 10, "angka = urutan huruf + 10"],
    ];
    const [f, why] = pick(F), d = pick([2, 3, 4]), n0 = ri(1, 6);
    const ns = [0, 1, 2, 3, 4].map(i => n0 + i * d);
    if (ns[4] > 26 || (f === F[2][0] && ns[4] > 12)) throw 0;
    const it = n => H(n) + f(n), c = it(ns[4]);
    const op = opts(c, [H(ns[4]) + f(ns[4] + 1), H(ns[4] + 1) + f(ns[4]), H(ns[4] + 1) + f(ns[4] + 1), H(ns[4]) + f(ns[4] - 1), H(ns[4] - 1) + f(ns[4] - 1), H(ns[4]) + (f(ns[3]) + f(ns[3]) - f(ns[2]) + 1)]);
    return { sub: "Deret huruf", t: `<p>Suku selanjutnya dari deret berikut adalah …</p>` + pre(ns.slice(0, 4).map(it).join(", ") + ", …"), ...op,
      b: `<p>Huruf: ${ns.slice(0, 4).map(H).join(", ")} → loncat ${signed(d)} → berikutnya <b>${H(ns[4])}</b> (urutan ke-${ns[4]}).</p><p>Pola angka: ${why}. Untuk ${H(ns[4])} → <b>${f(ns[4])}</b>.</p>` + ans(c) };
  }
  function dhMissing() {
    const s0 = ri(1, 10), naik = chance(0.5), d = pick([2, 3, 4]), d0 = ri(1, 2);
    const s = [s0]; for (let i = 0; i < 6; i++) s.push(s[i] + (naik ? d0 + i : d));
    const h = ri(2, 4), c = H(s[h]);
    const op = opts(c, [H(s[h] + 1), H(s[h] - 1), H(s[h] + 2), H(s[h] - 2), H(s[h - 1] + (s[h - 1] - s[h - 2]) + 1)]);
    return { sub: "Deret huruf", t: `<p>Huruf yang tepat untuk mengganti tanda tanya adalah …</p>` + pre(s.map((n, i) => (i === h ? "?" : H(n))).join(", ")), ...op,
      b: `<p>Ubah ke angka: ${peta(s)}.</p><p>${naik ? `Selisihnya bertambah 1: ${diffs(s).map(signed).join(", ")}.` : `Selalu ${signed(d)}.`}${s.some(n => n > 26) ? " Lewat Z kembali ke A (kurangi 26)." : ""}</p>` + ans(c) };
  }
  X("deretHuruf", [{ w: 0.4, f: dhPasangan }, { w: 0.35, f: dhFibo }, { w: 0.3, f: dhKonsonan }, { w: 0.35, f: dhHurufAngka }, { w: 0.35, f: dhMissing }]);
  Object.assign(GEN.types.deretHuruf, { desc: "Pola huruf, loncat, pasangan huruf, konsonan, Fibonacci huruf, huruf-angka, huruf hilang" });

  // ===================================================== PECAHAN & DESIMAL
  const campur = () => { const d = pick([2, 3, 4, 5, 6, 8]); let n = ri(1, d - 1); while (gcd(n, d) !== 1) n = ri(1, d - 1); const w = ri(1, 4); return Fr.of(w * d + n, d); };
  const asCampur = f => `${Math.floor(f.n / f.d)} ${f.n % f.d}/${f.d}`;
  function pcCampuranKaliBagi() {
    const a = campur(), b = campur(), kali = chance(0.5);
    const v = kali ? Fr.mul(a, b) : Fr.div(a, b);
    if (v.d > 40 || v.n > 200) throw 0;
    const wa = Math.floor(a.n / a.d), wb = Math.floor(b.n / b.d), fa = Fr.of(a.n % a.d, a.d), fb = Fr.of(b.n % b.d, b.d);
    const naive = kali ? Fr.add(Fr.of(wa * wb), Fr.mul(fa, fb)) : Fr.add(Fr.of(wa, wb), Fr.div(fa, fb));
    const flip = kali ? Fr.div(a, b) : Fr.mul(a, b);
    const op = frOpts(v, [naive, flip, Fr.add(v, Fr.of(1, v.d)), Fr.sub(v, Fr.of(1, v.d)), Fr.add(v, Fr.of(1)), Fr.div(b, a)]);
    return { sub: "Pecahan campuran", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${asCampur(a)} ${kali ? "×" : "÷"} ${asCampur(b)}`), ...op,
      b: `<p>Ubah ke pecahan biasa: ${asCampur(a)} = (${wa} × ${a.d} + ${a.n % a.d})/${a.d} = ${FS(a)}; ${asCampur(b)} = ${FS(b)}.</p><p>${kali ? `${FS(a)} × ${FS(b)} = ${a.n * b.n}/${a.d * b.d}` : `${FS(a)} ÷ ${FS(b)} = ${FS(a)} × ${b.d}/${b.n} = ${a.n * b.d}/${a.d * b.n}`} = <b>${Fr.str(v)}</b>.</p><p class="small muted">Jangan mengalikan bilangan bulat dan pecahannya secara terpisah.</p>` };
  }
  function pcTerbesar() {
    const pool = [];
    for (let d = 3; d <= 15; d++) for (let n = 1; n < d; n++) if (gcd(n, d) === 1) pool.push(Fr.of(n, d));
    const c0 = pick(pool), lo = Fr.val(c0) - 0.12, hi = Fr.val(c0) + 0.12;
    const near = shuffle(pool.filter(f => Fr.val(f) > lo && Fr.val(f) < hi));
    const ch = [];
    for (const f of near) { if (ch.every(g => Math.abs(Fr.val(g) - Fr.val(f)) >= 0.008)) ch.push(f); if (ch.length === 5) break; }
    if (ch.length < 5) throw 0;
    const besar = chance(0.6), srt = ch.slice().sort((a, b) => Fr.val(a) - Fr.val(b));
    const c = besar ? srt[4] : srt[0];
    const op = opts(FS(c), ch.filter(f => f !== c).map(FS));
    return { sub: "Pecahan (membandingkan)", t: `<p>Di antara pecahan berikut, yang nilainya paling ${besar ? "besar" : "kecil"} adalah …</p>`, ...op,
      b: `<p>Ubah ke desimal (cukup 3 angka di belakang koma):</p><p>${srt.map(f => `${FS(f)} ≈ ${(Math.floor(Fr.val(f) * 1000) / 1000).toFixed(3).replace(".", ",")}`).join("<br>")}</p><p>Paling ${besar ? "besar" : "kecil"}: <b>${FS(c)}</b>.</p><p class="small muted">Cara lain: kali silang dua-dua pecahan.</p>` };
  }
  function pcCampurBentuk() {
    const DEC = [["0,25", 1, 4], ["0,5", 1, 2], ["0,75", 3, 4], ["0,2", 1, 5], ["0,4", 2, 5], ["0,6", 3, 5], ["0,125", 1, 8], ["0,375", 3, 8], ["1,25", 5, 4], ["1,5", 3, 2]];
    const FR = [[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [4, 5], [3, 8], [5, 8], [7, 8], [1, 8]];
    const PC = [["12,5%", 1, 8], ["25%", 1, 4], ["37,5%", 3, 8], ["20%", 1, 5], ["40%", 2, 5], ["60%", 3, 5], ["75%", 3, 4], ["50%", 1, 2], ["5%", 1, 20], ["15%", 3, 20]];
    const d = pick(DEC), f = pick(FR), p = pick(PC), op2 = pick(["+", "−"]), sh = shuffle([0, 1, 2]);
    const tt = [{ s: d[0], v: Fr.of(d[1], d[2]) }, { s: `${f[0]}/${f[1]}`, v: Fr.of(f[0], f[1]) }, { s: p[0], v: Fr.of(p[1], p[2]) }];
    const [A, B, C] = sh.map(i => tt[i]);
    const v = op2 === "+" ? Fr.add(Fr.add(A.v, B.v), C.v) : Fr.sub(Fr.add(A.v, B.v), C.v);
    if (v.n <= 0) throw 0;
    const vv = Fr.val(v); Fr.dec(v);
    const op = numOpts(vv, [vv + 0.125, vv - 0.125, vv + 0.25, vv - 0.25, vv + 0.1, vv - 0.05].filter(x => x > 0), { noFill: true });
    return { sub: "Pecahan, desimal & persen", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${A.s} + ${B.s} ${op2} ${C.s}`), ...op,
      b: `<p>Ubah semua ke desimal: ${tt.map(x => `${x.s} = ${Fr.dec(x.v)}`).join("; ")}.</p><p>${Fr.dec(A.v)} + ${Fr.dec(B.v)} ${op2} ${Fr.dec(C.v)} = <b>${Fr.dec(v)}</b>.</p>` };
  }
  function pcDariBilangan() {
    const FRC = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7], [3, 7], [3, 8], [5, 8], [2, 9], [4, 9]];
    const PCT = [["10%", 1, 10], ["15%", 3, 20], ["20%", 1, 5], ["25%", 1, 4], ["30%", 3, 10], ["35%", 7, 20], ["40%", 2, 5], ["45%", 9, 20], ["60%", 3, 5], ["75%", 3, 4]];
    const persen = chance(0.4);
    const L = persen ? PCT.map(x => [x[1], x[2], x[0]]) : FRC.map(x => [x[0], x[1], `${x[0]}/${x[1]}`]);
    const [a, b] = sample(L, 2);
    const N = lcm(a[1], b[1]) * ri(2, 12);
    if (N > 1500) throw 0;
    const Kn = (N * a[0]) / a[1], v = (N * b[0]) / b[1];
    const op = numOpts(v, [N, (Kn * b[0]) / b[1], v + b[0], v * 2, (v * a[0]) / a[1] || 0, Kn].filter(x => x > 0 && Number.isInteger(x)), { int: true });
    return { sub: "Pecahan & persen dari bilangan", t: `<p>Jika ${a[2]} dari suatu bilangan adalah ${fmt(Kn)}, maka ${b[2]} dari bilangan tersebut adalah …</p>`, ...op,
      b: `<p>Bilangan = ${fmt(Kn)} ÷ ${a[2]} = ${fmt(Kn)} × ${a[1]}/${a[0]} = ${fmt(N)}.</p><p>${b[2]} × ${fmt(N)} = <b>${fmt(v)}</b>.</p><p class="small muted">Trik cepat: ${fmt(Kn)} × (${b[0]}/${b[1]}) ÷ (${a[0]}/${a[1]}).</p>` };
  }
  function pcDiAntara() {
    const pool = [];
    for (let d = 2; d <= 12; d++) for (let n = 1; n < d; n++) if (gcd(n, d) === 1) pool.push(Fr.of(n, d));
    const lo = pick(pool.filter(f => f.d <= 9));
    const his = pool.filter(f => f.d <= 9 && Fr.val(f) - Fr.val(lo) >= 0.12 && Fr.val(f) - Fr.val(lo) <= 0.35);
    if (!his.length) throw 0;
    const hi = pick(his), L = Fr.val(lo), Hh = Fr.val(hi);
    const ins = pool.filter(f => Fr.val(f) > L && Fr.val(f) < Hh && !(f.n === lo.n && f.d === lo.d));
    const out = shuffle(pool.filter(f => (Fr.val(f) < L && Fr.val(f) > L - 0.2) || (Fr.val(f) > Hh && Fr.val(f) < Hh + 0.2)));
    if (!ins.length || out.length < 3) throw 0;
    const c = pick(ins);
    const traps = [`${lo.n * 2}/${lo.d * 2}`, `${hi.n * 3}/${hi.d * 3}`];
    const op = opts(FS(c), [pick(traps)].concat(out.slice(0, 5).map(FS)));
    const dc = f => (Math.round(Fr.val(f) * 1000) / 1000).toFixed(3).replace(".", ",");
    return { sub: "Pecahan (membandingkan)", t: `<p>Pecahan yang nilainya terletak di antara ${FS(lo)} dan ${FS(hi)} adalah …</p>`, ...op,
      b: `<p>${FS(lo)} ≈ ${dc(lo)} dan ${FS(hi)} ≈ ${dc(hi)}.</p><p>${FS(c)} ≈ ${dc(c)} → berada di antara keduanya.</p><p class="small muted">Waspadai pecahan senilai (mis. ${traps[0]} = ${FS(lo)}): nilainya sama dengan batas, jadi tidak "di antara".</p>` };
  }
  X("pecahan", [{ w: 0.45, f: pcCampuranKaliBagi }, { w: 0.35, f: pcTerbesar }, { w: 0.4, f: pcCampurBentuk }, { w: 0.4, f: pcDariBilangan }, { w: 0.3, f: pcDiAntara }]);
  Object.assign(GEN.types.pecahan, { desc: "Operasi pecahan & pecahan campuran, desimal, persen, membandingkan pecahan, pecahan dari bilangan" });

  // ===================================================== BERHITUNG
  const N = x => (x < 0 ? `(${fmt(x)})` : fmt(x));
  function bhNegatif() {
    const a = ri(-15, -3), b = ri(2, 9) * (chance(0.3) ? -1 : 1);
    const q = ri(2, 9) * (chance(0.6) ? -1 : 1), r = ri(2, 12) * (chance(0.5) ? -1 : 1), p = q * r;
    const e = ri(-20, 20) || 5;
    const v = a * b - r + e;
    const op = numOpts(v, [a * b + r + e, a * b - r - e, -v, v + 2, v - 2, -a * b - r + e], { int: true, pos: false });
    return { sub: "Berhitung (bilangan bulat)", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${N(a)} × ${N(b)} − ${N(p)} ÷ ${N(q)} + ${N(e)}`), ...op,
      b: `<p>Kali/bagi dulu: ${N(a)} × ${N(b)} = ${fmt(a * b)}; ${N(p)} ÷ ${N(q)} = ${fmt(r)}.</p><p>${fmt(a * b)} − ${N(r)} + ${N(e)} = <b>${fmt(v)}</b>.</p><p class="small muted">Tanda: (−) × (−) = (+), (−) × (+) = (−). Mengurangi bilangan negatif = menambah.</p>` };
  }
  function bhPangkat() {
    const b = pick([2, 2, 3, 5]), maxE = { 2: 10, 3: 6, 5: 4 }[b];
    const f = pick(["kali", "pangkat", "negatif", "gabung"]);
    let t, e, why;
    if (f === "kali") { e = ri(2, maxE); const m = ri(3, 8), k = m + ri(1, 6) - e; const n = e + k - m; if (n < 2 || k < 2) throw 0; t = `${sup(b, m)} × ${sup(b, n)} ÷ ${sup(b, k)}`; why = `Basis sama: pangkat dijumlah saat kali dan dikurang saat bagi → ${b}<sup>${m} + ${n} − ${k}</sup> = ${sup(b, e)}`; }
    else if (f === "pangkat") { const m = ri(2, 3), n = ri(2, 3), k = m * n - ri(2, maxE); e = m * n - k; if (k < 1 || e < 1) throw 0; t = `(${sup(b, m)})<sup>${n}</sup> ÷ ${sup(b, k)}`; why = `(a<sup>m</sup>)<sup>n</sup> = a<sup>m × n</sup> → ${sup(b, m * n)}; dibagi ${sup(b, k)} → ${sup(b, e)}`; }
    else if (f === "negatif") { e = ri(1, Math.min(maxE, 6)); const m = -ri(1, 4), n = e - m; t = `${sup(b, "−" + -m)} × ${sup(b, n)}`; why = `${sup(b, "−" + -m)} × ${sup(b, n)} = ${b}<sup>−${-m} + ${n}</sup> = ${sup(b, e)}`; }
    else { const c = b === 2 ? 5 : b === 5 ? 2 : 0; if (!c) throw 0; const m = ri(2, 5); e = m; const v0 = 10 ** m; const t2 = `${sup(b, m)} × ${sup(c, m)}`; const op0 = numOpts(v0, [v0 / 10, v0 * 10, 7 ** m, 10 * m, (b + c) * m], { int: true }); return { sub: "Berhitung (sifat pangkat)", t: `<p>Hasil dari ${t2} adalah …</p>`, ...op0, b: `<p>Pangkat sama: a<sup>n</sup> × b<sup>n</sup> = (a × b)<sup>n</sup> → (${b} × ${c})<sup>${m}</sup> = 10<sup>${m}</sup> = <b>${fmt(v0)}</b>.</p>` }; }
    const v = b ** e;
    const op = numOpts(v, [b ** (e + 1), b ** Math.max(0, e - 1), b * e, v + b, v * 2, b ** (e + 2)].filter(x => x !== v), { int: true });
    return { sub: "Berhitung (sifat pangkat)", t: `<p>Hasil dari ${t} adalah …</p>`, ...op, b: `<p>${why} = <b>${fmt(v)}</b>.</p>` };
  }
  function bhBentukAkar() {
    const b = pick([2, 3, 5, 6, 7]), a1 = ri(2, 6), a2 = ri(1, 5);
    const r1 = a1 * a1 * b, r2_ = a2 * a2 * b;
    if (chance(0.3)) {
      const v = a1 * a2 * b;
      const op = numOpts(v, [a1 * a2, (a1 + a2) * b, v + b, v - b, a1 * a2 * b * b], { int: true });
      return { sub: "Berhitung (bentuk akar)", t: `<p>Hasil dari √${r1} × √${r2_} adalah …</p>`, ...op,
        b: `<p>√${r1} = ${a1}√${b} dan √${r2_} = ${a2 === 1 ? "" : a2}√${b}.</p><p>${a1}√${b} × ${a2 === 1 ? "" : a2}√${b} = ${a1 * a2} × ${b} = <b>${fmt(v)}</b>.</p>` };
    }
    const plus = chance(0.6) || a1 === a2;
    if (!plus && a1 < a2) throw 0;
    const co = plus ? a1 + a2 : a1 - a2;
    const s = k => (k === 1 ? `√${b}` : `${k}√${b}`);
    const op = opts(s(co), [`√${plus ? r1 + r2_ : r1 - r2_}`, s(co + 1), co > 1 ? s(co - 1) : s(co + 2), `${co}√${2 * b}`, s(a1 * a2), `${co * b}`]);
    return { sub: "Berhitung (bentuk akar)", t: `<p>Bentuk sederhana dari √${r1} ${plus ? "+" : "−"} √${r2_} adalah …</p>`, ...op,
      b: `<p>Cari faktor kuadrat: √${r1} = √(${a1 * a1} × ${b}) = ${s(a1)}; √${r2_} = √(${a2 * a2} × ${b}) = ${s(a2)}.</p><p>${s(a1)} ${plus ? "+" : "−"} ${s(a2)} = <b>${s(co)}</b>.</p><p class="small muted">√a + √b ≠ √(a + b). Bentuk akar hanya bisa dijumlah jika angka di dalam akarnya sama.</p>` };
  }
  function bhRataCepat() {
    const B = pick([50, 75, 100, 150, 200, 250, 500, 1000]), n = pick([5, 6]);
    const o = Array.from({ length: n - 1 }, () => ri(-9, 9));
    const m0 = ri(-4, 5), last = m0 * n - o.reduce((a, b) => a + b, 0);
    if (Math.abs(last) > 12) throw 0;
    o.push(last);
    const vals = o.map(x => B + x), v = B + m0;
    const op = numOpts(v, [v + 1, v - 1, v + 2, v - 2, B, v + 3].filter(x => x !== v), { int: true, noFill: true });
    return { sub: "Berhitung (rata-rata cepat)", t: `<p>Rata-rata dari ${list(vals)} adalah …</p>`, ...op,
      b: `<p>Pakai angka acuan ${B}. Selisih tiap data: ${o.map(signed).join(", ")}.</p><p>Jumlah selisih = ${fmt(m0 * n)} → dibagi ${n} = ${signed(m0)}.</p><p>Rata-rata = ${B} ${signed(m0)} = <b>${fmt(v)}</b>.</p>` };
  }
  function bhCariPersen() {
    const PCT = [["5%", 1, 20], ["12,5%", 1, 8], ["15%", 3, 20], ["20%", 1, 5], ["25%", 1, 4], ["30%", 3, 10], ["35%", 7, 20], ["37,5%", 3, 8], ["40%", 2, 5], ["45%", 9, 20], ["60%", 3, 5], ["62,5%", 5, 8], ["75%", 3, 4], ["120%", 6, 5], ["150%", 3, 2]];
    const [p, n, d] = pick(PCT), B = d * ri(3, Math.floor(800 / d)), A = (n * B) / d, pv = (n / d) * 100;
    if (chance(0.5)) {
      const op = numOpts(B, [A * 2, (A * d) / (n + 1), B + 10 * d, B - 10 * d, (A * n) / d, B * 2].filter(x => x > 0 && Number.isInteger(x)), { int: true });
      return { sub: "Berhitung (persen)", t: `<p>${p} dari suatu bilangan adalah ${fmt(A)}. Bilangan tersebut adalah …</p>`, ...op,
        b: `<p>${p} = ${n}/${d}. Bilangan = ${fmt(A)} ÷ ${n}/${d} = ${fmt(A)} × ${d}/${n} = <b>${fmt(B)}</b>.</p>` };
    }
    const op = numOpts(pv, [pv + 5, pv - 5, pv * 2, pv / 2, pv + 10, pv + 2.5].filter(x => x > 0), { fmt: x => fmt(x) });
    return { sub: "Berhitung (persen)", t: `<p>Jika x% × ${fmt(B)} = ${fmt(A)}, maka nilai x adalah …</p>`, ...op,
      b: `<p>x = ${fmt(A)}/${fmt(B)} × 100 = ${n}/${d} × 100 = <b>${fmt(pv)}</b>.</p>` };
  }
  X("berhitung", [{ w: 0.35, f: bhNegatif }, { w: 0.35, f: bhPangkat }, { w: 0.3, f: bhBentukAkar }, { w: 0.25, f: bhRataCepat }, { w: 0.25, f: bhCariPersen }]);
  Object.assign(GEN.types.berhitung, { desc: "Operasi campuran, bilangan bulat negatif, sifat pangkat, bentuk akar, trik kuadrat, rata-rata cepat, taksiran, persen" });

  // ===================================================== DERET ANGKA (pola baru)
  const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const DPOLA = {
    tambahKali() {
      const c = pick([1, 2, 3, 4, 5]), m = pick([2, 3]), s = [ri(1, 6)];
      for (let i = 0; i < 7; i++) s.push(i % 2 === 0 ? s[i] + c : s[i] * m);
      if (s[7] > 3000) throw 0;
      return { s, e: () => `Polanya bergantian: <b>+${c}</b>, lalu <b>×${m}</b>, dan seterusnya. ${s.slice(0, 4).map(fmt).join(" → ")} …` };
    },
    tribonacci() {
      const s = [ri(0, 3), ri(1, 3), ri(2, 5)];
      while (s.length < 8) s.push(s[s.length - 1] + s[s.length - 2] + s[s.length - 3]);
      return { s, e: () => `Setiap suku = jumlah <b>tiga suku sebelumnya</b>: ${s.slice(3, 6).map((x, i) => `${s[i]} + ${s[i + 1]} + ${s[i + 2]} = ${x}`).join("; ")}.` };
    },
    selisihPrima() {
      const p0 = ri(0, 1), s = [ri(1, 20)];
      for (let i = 0; i < 7; i++) s.push(s[i] + PR[p0 + i]);
      return { s, e: () => `Selisihnya berupa <b>bilangan prima berurutan</b>: ${diffs(s).slice(0, 6).map(signed).join(", ")}.` };
    },
    periodik() {
      const per = pick([[pick([2, 3, 4]), pick([5, 6, 7])], [pick([3, 4, 5]), -pick([1, 2]), pick([6, 7, 8])], [pick([7, 9, 10]), -pick([3, 4, 5])]]);
      const s = [ri(5, 25)];
      for (let i = 0; i < 8; i++) s.push(s[i] + per[i % per.length]);
      return { s, e: () => `Selisihnya berulang: ${per.map(signed).join(", ")}, lalu kembali lagi → ${diffs(s).slice(0, 6).map(signed).join(", ")}.` };
    },
    kaliBergantian() {
      const [m1, m2] = pick([[2, 3], [3, 2], [2, 4], [2, 1]]), s = [ri(1, 4)];
      for (let i = 0; i < 6; i++) s.push(s[i] * (i % 2 === 0 ? m1 : m2) + (m2 === 1 ? (i % 2 ? 3 : 0) : 0));
      if (s[6] > 3000) throw 0;
      return { s, e: () => (m2 === 1 ? `Polanya bergantian: <b>×${m1}</b>, lalu <b>+3</b>.` : `Polanya bergantian: <b>×${m1}</b>, lalu <b>×${m2}</b>.`) + ` ${s.slice(0, 4).map(fmt).join(" → ")} …` };
    },
    duaPangkat() {
      const n0 = ri(1, 3), add = pick([[n => n, "n"], [n => -n, "−n"], [n => 1, "1"], [n => n * n, "n²"]]);
      const s = Array.from({ length: 7 }, (_, i) => 2 ** (n0 + i) + add[0](n0 + i));
      return { s, e: () => `Suku ke-n berbentuk <b>2<sup>n</sup> ${add[1].startsWith("−") ? "− " + add[1].slice(1) : "+ " + add[1]}</b>: ${s.slice(0, 4).map((x, i) => `2<sup>${n0 + i}</sup> ${add[1].startsWith("−") ? "−" : "+"} ${Math.abs(add[0](n0 + i))} = ${x}`).join("; ")}.` };
    },
  };
  function deretV2() {
    const nm = pick(Object.keys(DPOLA)), p = DPOLA[nm](), show = Math.min(6, p.s.length - 1);
    if (chance(0.65)) {
      const c = p.s[show], prev = p.s[show - 1], prev2 = p.s[show - 2], naive = prev + (prev - prev2);
      const op = numOpts(c, [naive, c + 1, c - 1, c + 2, c - 2, Math.round(c * 1.1), c + (c - prev)], { int: true, pos: false });
      return { sub: "Deret angka", t: `<p>Bilangan selanjutnya dari deret berikut adalah …</p>` + pre(list(p.s.slice(0, show)) + ", …"), ...op,
        b: `<p>${p.e()}</p>` + ans(fmt(c)) };
    }
    const h = ri(2, show - 1), c = p.s[h];
    const op = numOpts(c, [(p.s[h - 1] + p.s[h + 1]) / 2, c + 1, c - 1, c + 2, c - 2, c + 3].filter(x => Number.isInteger(x)), { int: true, pos: false });
    return { sub: "Deret angka", t: `<p>Bilangan yang tepat untuk mengganti tanda tanya pada deret berikut adalah …</p>` + pre(p.s.slice(0, show + 1).map((x, i) => (i === h ? "?" : fmt(x))).join(", ")), ...op,
      b: `<p>${p.e()}</p>` + ans(fmt(c)) };
  }
  // deret / pola bilangan dalam tabel: setiap baris (atau kolom) mengikuti aturan yang sama
  const ATURAN = [
    [(a, b) => a + b, "kolom ke-3 = kolom ke-1 + kolom ke-2", "a + b"],
    [(a, b) => a * b, "kolom ke-3 = kolom ke-1 × kolom ke-2", "a × b"],
    [(a, b) => (a + b) * 2, "kolom ke-3 = (kolom ke-1 + kolom ke-2) × 2", "(a + b) × 2"],
    [(a, b) => a * a + b, "kolom ke-3 = (kolom ke-1)² + kolom ke-2", "a² + b"],
    [(a, b) => a * 2 + b, "kolom ke-3 = 2 × kolom ke-1 + kolom ke-2", "2 × a + b"],
    [(a, b) => a * b - a, "kolom ke-3 = kolom ke-1 × kolom ke-2 − kolom ke-1", "a × b − a"],
    [(a, b) => (a - b) * 3, "kolom ke-3 = (kolom ke-1 − kolom ke-2) × 3", "(a − b) × 3"],
    [(a, b) => a * b + 1, "kolom ke-3 = kolom ke-1 × kolom ke-2 + 1", "a × b + 1"],
  ];
  function deretTabel() {
    const kolom = chance(0.35); // aturan berlaku per kolom (tabel ditransposisi)
    const kata = s => (kolom ? s.replace(/kolom/g, "baris") : s);
    if (chance(0.35)) {
      // setiap baris = deret aritmetika/geometri dengan beda yang ikut berpola
      const geo = chance(0.3), d0 = geo ? 2 : ri(2, 5), k = geo ? 1 : ri(1, 3);
      const rows = [0, 1, 2].map(i => { const a = ri(1, 9), d = d0 + i * k; return [0, 1, 2, 3].map(j => (geo ? a * d ** j : a + j * d)); });
      const c = rows[2][3];
      const grid = rows.map((r, i) => r.map((x, j) => (i === 2 && j === 3 ? "?" : fmt(x))));
      const show = kolom ? grid[0].map((_, j) => grid.map(r => r[j])) : grid;
      const op = numOpts(c, [c + 1, c - 1, rows[2][2] + (rows[1][3] - rows[1][2]), c + (geo ? rows[2][0] : k), c - (geo ? rows[2][0] : k), c + 2], { int: true, noFill: true });
      const L = kolom ? "Kolom" : "Baris";
      return { sub: "Deret angka (tabel)", t: `<p>Bilangan yang tepat untuk mengganti tanda tanya pada tabel berikut adalah …</p>` + tbl2(show), ...op,
        b: `<p>Setiap ${L.toLowerCase()} adalah deret ${geo ? "geometri" : "aritmetika"}: ${rows.map((r, i) => `${L} ${i + 1}: ${geo ? "×" + (d0 + i * k) : signed(d0 + i * k)}`).join("; ")}.</p><p>${geo ? "Pengalinya" : "Bedanya"} naik ${k} setiap ${L.toLowerCase()}. ${L} 3: ${rows[2].slice(0, 3).map(fmt).join(", ")} → ${geo ? `× ${d0 + 2 * k}` : signed(d0 + 2 * k)} → <b>${fmt(c)}</b>.</p>` };
    }
    const [f, why, rumus] = pick(ATURAN);
    const rows = [0, 1, 2].map(() => { const a = ri(2, 9); let b = ri(1, 9); if (rumus.includes("a − b") && b >= a) b = ri(1, a - 1); return [a, b, f(a, b)]; });
    if (rows.some(r => r[2] <= 0 || r[2] > 999) || new Set(rows.map(r => r.join())).size < 3) throw 0;
    const pos = pick([2, 2, 2, 0, 1]), c = rows[2][pos];
    // jawaban harus tunggal
    const cocok = [];
    for (let x = 0; x <= 999; x++) { const r = rows[2].slice(); r[pos] = x; if (f(r[0], r[1]) === r[2]) cocok.push(x); }
    if (cocok.length !== 1) throw 0;
    const grid = rows.map((r, i) => r.map((x, j) => (i === 2 && j === pos ? "?" : fmt(x))));
    const show = kolom ? grid[0].map((_, j) => grid.map(r => r[j])) : grid;
    const alt = ATURAN.filter(a => a[2] !== rumus).map(a => a[0](rows[2][0], rows[2][1]));
    const op = numOpts(c, (pos === 2 ? alt : []).concat([c + 1, c - 1, c + 2, c - 2, c * 2]).filter(x => x > 0 && x !== c), { int: true, noFill: true });
    return { sub: "Deret angka (tabel)", t: `<p>Bilangan yang tepat untuk mengganti tanda tanya pada tabel berikut adalah …</p>` + tbl2(show), ...op,
      b: `<p>Cari aturan yang berlaku di setiap ${kolom ? "kolom" : "baris"}: <b>${kata(why)}</b>.</p><p>${rows.slice(0, 2).map(r => `${fmt(r[0])}, ${fmt(r[1])} → ${rumus.replace(/a/g, r[0]).replace(/b/g, r[1])} = ${fmt(r[2])}`).join("<br>")}</p><p>${kolom ? "Baris" : "Kolom"} ke-${pos + 1} pada ${kolom ? "kolom" : "baris"} ke-3: <b>${fmt(c)}</b> (cek: ${rumus.replace(/a/g, rows[2][0]).replace(/b/g, rows[2][1])} = ${fmt(rows[2][2])}).</p><p class="small muted">Uji aturan di ${kolom ? "kolom" : "baris"} pertama, pastikan berlaku juga di ${kolom ? "kolom" : "baris"} kedua, baru terapkan.</p>` };
  }
  const tbl2 = g => `<div class="table-wrap"><table class="angka" style="width:auto;margin:6px 0">${g.map(r => `<tr>${r.map(x => `<td class="num" style="text-align:center;min-width:46px;font-weight:600">${x}</td>`).join("")}</tr>`).join("")}</table></div>`;
  X("deret", [{ w: 0.5, f: deretV2 }, { w: 0.15, f: deretTabel }]);
  Object.assign(GEN.types.deret, { desc: "Aritmetika, bertingkat, geometri, loncat, Fibonacci/tribonacci, selisih prima, pola berulang, 2ⁿ, deret dalam tabel" });

  // ===================================================== SOAL CERITA
  function ceritaKeran() {
    const buang = chance(0.5);
    const a = pick([2, 3, 4, 5, 6]), b = pick([3, 4, 6, 8, 12]), c = pick([6, 8, 10, 12, 15, 20]);
    let r = Fr.add(Fr.of(1, a), Fr.of(1, b));
    if (buang) r = Fr.sub(r, Fr.of(1, c));
    if (r.n <= 0) throw 0;
    const mnt = (60 * r.d) / r.n;
    if (!Number.isInteger(mnt) || mnt > 900) throw 0;
    const naive = buang ? Math.round((60 * a * b) / (a + b)) + 15 : Math.round(((a + b) / 2) * 60);
    const op = numOpts(mnt, [naive, mnt + 15, mnt - 15, mnt + 30, mnt - 30, mnt + 20].filter(x => x > 0 && x % 5 === 0), { fmt: durasi, noFill: true });
    return { sub: "Soal cerita (pekerjaan)", t: `<p>Sebuah bak air dapat diisi penuh oleh keran A dalam ${a} jam dan oleh keran B dalam ${b} jam.${buang ? ` Bak tersebut memiliki kebocoran yang dapat mengosongkan bak penuh dalam ${c} jam.` : ""} Jika bak mula-mula kosong dan kedua keran dibuka bersamaan${buang ? " (kebocoran tetap terjadi)" : ""}, bak akan penuh dalam waktu …</p>`, ...op,
      b: `<p>Dalam 1 jam: keran A mengisi 1/${a} bak, keran B 1/${b} bak${buang ? `, kebocoran membuang 1/${c} bak` : ""}.</p><p>Bersama: 1/${a} + 1/${b}${buang ? ` − 1/${c}` : ""} = ${FS(r)} bak per jam.</p><p>Waktu = 1 ÷ ${FS(r)} = ${FS(Fr.of(r.d, r.n))} jam = ${fmt(mnt)} menit = <b>${durasi(mnt)}</b>.</p>` };
  }
  function ceritaCampuranHarga() {
    const brg = pick([["beras", "kg"], ["kopi bubuk", "kg"], ["gula aren", "kg"], ["kacang tanah", "kg"]]);
    const p1 = ri(8, 16) * 1000, p2 = p1 + ri(2, 8) * 1000, m1 = ri(2, 12) * 5;
    if (chance(0.5)) {
      const m2 = ri(2, 12) * 5, v = (p1 * m1 + p2 * m2) / (m1 + m2);
      if (!Number.isInteger(v) || v % 50) throw 0;
      const op = numOpts(v, [(p1 + p2) / 2, v + 500, v - 500, v + 250, v - 250].filter(x => x !== v && Number.isInteger(x)), { fmt: rp });
      return { sub: "Soal cerita (campuran harga)", t: `<p>Seorang pedagang mencampur ${m1} ${brg[1]} ${brg[0]} jenis A seharga ${rp(p1)} per ${brg[1]} dengan ${m2} ${brg[1]} ${brg[0]} jenis B seharga ${rp(p2)} per ${brg[1]}. Agar tidak untung dan tidak rugi, harga ${brg[0]} campuran per ${brg[1]} adalah …</p>`, ...op,
        b: `<p>Total harga = ${m1} × ${rp(p1)} + ${m2} × ${rp(p2)} = ${rp(p1 * m1)} + ${rp(p2 * m2)} = ${rp(p1 * m1 + p2 * m2)}.</p><p>Harga per ${brg[1]} = ${rp(p1 * m1 + p2 * m2)} ÷ ${m1 + m2} = <b>${rp(v)}</b>. (Bukan rata-rata biasa ${rp((p1 + p2) / 2)}, karena beratnya berbeda.)</p>` };
    }
    const p = p1 + ri(1, (p2 - p1) / 1000 - 1) * 1000;
    if (p <= p1 || p >= p2) throw 0;
    const m2 = (m1 * (p - p1)) / (p2 - p);
    if (!Number.isInteger(m2) || m2 > 200) throw 0;
    const op = numOpts(m2, [m1, (m1 * (p2 - p)) / (p - p1), m2 + 5, m2 - 5, m2 * 2, m2 + 10].filter(x => x > 0 && Number.isInteger(x)), { fmt: x => fmt(x) + " " + brg[1] });
    return { sub: "Soal cerita (campuran harga)", t: `<p>${brg[0][0].toUpperCase() + brg[0].slice(1)} jenis A seharga ${rp(p1)} per ${brg[1]} sebanyak ${m1} ${brg[1]} akan dicampur dengan ${brg[0]} jenis B seharga ${rp(p2)} per ${brg[1]}. Agar harga campurannya ${rp(p)} per ${brg[1]}, ${brg[0]} jenis B yang diperlukan sebanyak …</p>`, ...op,
      b: `<p>Selisih A terhadap harga campuran: ${rp(p - p1)}; selisih B: ${rp(p2 - p)}.</p><p>Banyak A : banyak B = ${fmt(p2 - p)} : ${fmt(p - p1)} (berbalik dengan selisihnya).</p><p>B = ${m1} × ${fmt(p - p1)}/${fmt(p2 - p)} = <b>${fmt(m2)} ${brg[1]}</b>.</p>` };
  }
  function ceritaLembur() {
    const jam = ri(8, 20) * 2000, L = ri(2, 5), nm = pick(NAMA);
    if (chance(0.5)) {
      const v = 1.5 * jam + 2 * jam * (L - 1);
      const op = numOpts(v, [1.5 * jam * L, 2 * jam * L, jam * L, v + jam, v - jam / 2], { fmt: rp });
      return { sub: "Soal cerita (upah)", t: `<p>Upah lembur di sebuah perusahaan dihitung sebagai berikut: jam lembur pertama dibayar 1,5 kali upah per jam, dan setiap jam lembur berikutnya dibayar 2 kali upah per jam. Upah per jam ${nm} adalah ${rp(jam)}. Jika ${nm} lembur selama ${L} jam, upah lembur yang diterimanya adalah …</p>`, ...op,
        b: `<p>Jam pertama: 1,5 × ${rp(jam)} = ${rp(1.5 * jam)}.</p><p>${L - 1} jam berikutnya: ${L - 1} × 2 × ${rp(jam)} = ${rp(2 * jam * (L - 1))}.</p><p>Total = <b>${rp(v)}</b>.</p>` };
    }
    const hari = ri(20, 26), harian = jam * 8, v = harian * hari + 1.5 * jam * L;
    const op = numOpts(v, [harian * hari, harian * hari + jam * L, harian * hari + 2 * jam * L, v + harian, v - jam], { fmt: rp });
    return { sub: "Soal cerita (upah)", t: `<p>${nm} bekerja 8 jam sehari dengan upah ${rp(jam)} per jam. Upah lembur dibayar 1,5 kali upah per jam. Dalam sebulan ${nm} bekerja ${hari} hari dan lembur total ${L} jam. Total upah ${nm} bulan itu adalah …</p>`, ...op,
      b: `<p>Upah normal = ${hari} × 8 × ${rp(jam)} = ${rp(harian * hari)}.</p><p>Upah lembur = ${L} × 1,5 × ${rp(jam)} = ${rp(1.5 * jam * L)}.</p><p>Total = <b>${rp(v)}</b>.</p>` };
  }
  function ceritaLintasan() {
    const L = pick([400, 600, 800, 1000, 1200]), v2 = pick([100, 120, 150, 160, 200]), v1 = v2 + pick([20, 40, 50, 80, 100]);
    const searah = chance(0.5), t = L / (searah ? v1 - v2 : v1 + v2);
    if (!Number.isInteger(t * 2)) throw 0;
    const [a, b] = sample(NAMA, 2);
    const other = L / (searah ? v1 + v2 : v1 - v2);
    const f = x => fmt(x) + " menit";
    const op = numOpts(t, [other, t + 1, t * 2, t + 2, t - 1, L / v1].filter(x => x > 0 && Number.isInteger(x * 2)), { fmt: f, noFill: true });
    return { sub: "Soal cerita (kecepatan)", t: `<p>${a} dan ${b} berlari pada lintasan melingkar sepanjang ${fmt(L)} m. Mereka berangkat dari titik yang sama pada saat yang sama, ${searah ? "dengan arah yang sama" : "dengan arah berlawanan"}. Kecepatan ${a} ${v1} m/menit dan kecepatan ${b} ${v2} m/menit. Mereka pertama kali bertemu setelah …</p>`, ...op,
      b: `<p>${searah ? `Searah: ${a} harus "menyusul" satu putaran penuh. Kecepatan relatif = ${v1} − ${v2} = ${v1 - v2} m/menit.` : `Berlawanan arah: jarak tempuh keduanya dijumlah sampai satu putaran. Kecepatan relatif = ${v1} + ${v2} = ${v1 + v2} m/menit.`}</p><p>Waktu = ${fmt(L)} ÷ ${searah ? v1 - v2 : v1 + v2} = <b>${f(t)}</b>.</p>` };
  }
  function ceritaRasioTransfer() {
    const s = ri(5, 12), a = ri(1, s - 3), c = ri(a + 1, Math.min(a + 3, s - 2)), b = s - a, d = s - c;
    if (gcd(a, b) !== 1 || gcd(c, d) !== 1) throw 0;
    const u = ri(2, 20) * 5000, t = (c - a) * u, [x, y] = sample(NAMA, 2);
    const ask = pick(["awalA", "total", "awalB"]);
    const v = ask === "awalA" ? a * u : ask === "awalB" ? b * u : s * u;
    const op = numOpts(v, [a * u, b * u, s * u, c * u, d * u, v + t, t].filter(z => z !== v), { fmt: rp });
    return { sub: "Soal cerita (perbandingan)", t: `<p>Perbandingan uang ${x} dan ${y} adalah ${a} : ${b}. Jika ${y} memberikan ${rp(t)} kepada ${x}, perbandingan uang mereka menjadi ${c} : ${d}. ${ask === "awalA" ? `Uang ${x} mula-mula adalah …` : ask === "awalB" ? `Uang ${y} mula-mula adalah …` : `Jumlah uang mereka berdua adalah …`}</p>`, ...op,
      b: `<p>Jumlah uang tidak berubah: ${a} + ${b} = ${c} + ${d} = ${s} bagian.</p><p>Bagian ${x} naik dari ${a} menjadi ${c} → ${c - a} bagian = ${rp(t)} → 1 bagian = ${rp(u)}.</p><p>${ask === "awalA" ? `Uang ${x} mula-mula = ${a} × ${rp(u)}` : ask === "awalB" ? `Uang ${y} mula-mula = ${b} × ${rp(u)}` : `Jumlah = ${s} × ${rp(u)}`} = <b>${rp(v)}</b>.</p>` };
  }
  X("cerita", [{ w: 0.2, f: ceritaKeran }, { w: 0.2, f: ceritaCampuranHarga }, { w: 0.15, f: ceritaLembur }, { w: 0.2, f: ceritaLintasan }, { w: 0.2, f: ceritaRasioTransfer }]);
  Object.assign(GEN.types.cerita, { desc: "Kecepatan & lintasan, pekerjaan & keran, untung-rugi & diskon, campuran harga, upah lembur, rata-rata, KPK/FPB, umur, bunga, himpunan, perbandingan" });

  // ===================================================== GEOMETRI (bangun datar & ruang tambahan)
  function geoDatar() {
    const tipe = pick(["trapesium", "jajar", "layang", "ketupat"]);
    if (tipe === "trapesium") {
      const a = ri(4, 20), b = a + ri(2, 14), t = (a + b) % 2 ? ri(2, 8) * 2 : ri(3, 15);
      const v = ((a + b) * t) / 2;
      if (!Number.isInteger(v)) throw 0;
      const op = numOpts(v, [(a + b) * t, a * b, v + t, v - t, (a + b + t) * 2], { int: true, fmt: x => fmt(x) + " cm²" });
      return { sub: "Geometri (luas)", t: `<p>Sebuah trapesium memiliki sisi sejajar ${a} cm dan ${b} cm, serta tinggi ${t} cm. Luas trapesium tersebut adalah …</p>`, ...op,
        b: `<p>L = (a + b) × t ÷ 2 = (${a} + ${b}) × ${t} ÷ 2 = <b>${fmt(v)} cm²</b>.</p>` };
    }
    if (tipe === "jajar") {
      const a = ri(5, 25), t = ri(3, 15), mir = t + ri(1, 5);
      const v = a * t;
      const op = numOpts(v, [a * mir, (a * t) / 2, a * mir / 2, v + a, v - a].filter(x => Number.isInteger(x)), { int: true, fmt: x => fmt(x) + " cm²" });
      return { sub: "Geometri (luas)", t: `<p>Sebuah jajar genjang memiliki alas ${a} cm, tinggi ${t} cm, dan sisi miring ${mir} cm. Luasnya adalah …</p>`, ...op,
        b: `<p>L = alas × tinggi = ${a} × ${t} = <b>${fmt(v)} cm²</b>. (Sisi miring tidak dipakai untuk luas.)</p>` };
    }
    if (tipe === "layang") {
      const d1 = ri(3, 15) * 2, d2 = ri(4, 20);
      const v = (d1 * d2) / 2;
      const op = numOpts(v, [d1 * d2, v + d1, v - d2, (d1 + d2) * 2, v * 3 / 2].filter(x => Number.isInteger(x)), { int: true, fmt: x => fmt(x) + " cm²" });
      return { sub: "Geometri (luas)", t: `<p>Sebuah layang-layang memiliki diagonal ${d1} cm dan ${d2} cm. Luasnya adalah …</p>`, ...op,
        b: `<p>L = d₁ × d₂ ÷ 2 = ${d1} × ${d2} ÷ 2 = <b>${fmt(v)} cm²</b>.</p>` };
    }
    const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), k = pick([1, 2]);
    const s = r * k, v = 4 * s;
    const op = numOpts(v, [4 * (p + q) * k, 2 * (p + q) * 2 * k, v + 4, v - 4, s * 2, 2 * p * k * 2 * q * k / 2].filter(x => x > 0 && x !== v), { int: true, fmt: x => fmt(x) + " cm" });
    return { sub: "Geometri (keliling)", t: `<p>Sebuah belah ketupat memiliki panjang diagonal ${2 * p * k} cm dan ${2 * q * k} cm. Keliling belah ketupat tersebut adalah …</p>`, ...op,
      b: `<p>Diagonal saling membagi dua tegak lurus: setengah diagonal = ${p * k} cm dan ${q * k} cm.</p><p>Sisi = √(${p * k}² + ${q * k}²) = √${(p * k) ** 2 + (q * k) ** 2} = ${s} cm.</p><p>Keliling = 4 × ${s} = <b>${fmt(v)} cm</b>.</p>` };
  }
  function geoRuang() {
    const tipe = pick(["kubusLuas", "balokLuas", "skala", "kubusDiag"]);
    if (tipe === "kubusLuas") {
      const s = ri(2, 12), V = s ** 3, v = 6 * s * s;
      const op = numOpts(v, [4 * s * s, s * s, 6 * s, v + 6, 12 * s].filter(x => x !== v), { int: true, fmt: x => fmt(x) + " cm²" });
      return { sub: "Geometri (bangun ruang)", t: `<p>Sebuah kubus memiliki volume ${fmt(V)} cm³. Luas permukaan kubus tersebut adalah …</p>`, ...op,
        b: `<p>Rusuk = ∛${fmt(V)} = ${s} cm.</p><p>Luas permukaan = 6 × s² = 6 × ${s * s} = <b>${fmt(v)} cm²</b>.</p>` };
    }
    if (tipe === "balokLuas") {
      const p = ri(5, 15), l = ri(3, p - 1), t = ri(2, 10), v = 2 * (p * l + p * t + l * t);
      const op = numOpts(v, [p * l * t, p * l + p * t + l * t, v + 2 * l, 4 * (p + l + t), v - 2 * t].filter(x => x !== v), { int: true, fmt: x => fmt(x) + " cm²" });
      return { sub: "Geometri (bangun ruang)", t: `<p>Sebuah balok berukuran panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Luas permukaan balok tersebut adalah …</p>`, ...op,
        b: `<p>L = 2 × (pl + pt + lt) = 2 × (${p * l} + ${p * t} + ${l * t}) = <b>${fmt(v)} cm²</b>.</p>` };
    }
    if (tipe === "skala") {
      const k = pick([2, 3, 4]), ukur = pick(["volume", "luas permukaan"]), v = ukur === "volume" ? k ** 3 : k * k;
      const op = numOpts(v, [k, k * k, k ** 3, 2 * k, k ** 4, 6 * k].filter(x => x !== v), { int: true, noFill: true, fmt: x => fmt(x) + " kali" });
      return { sub: "Geometri (bangun ruang)", t: `<p>Panjang rusuk sebuah kubus diperbesar menjadi ${k} kali semula. ${ukur === "volume" ? "Volume" : "Luas permukaan"} kubus yang baru menjadi … semula.</p>`, ...op,
        b: `<p>${ukur === "volume" ? `Volume sebanding dengan s³ → ${k}³ = <b>${v} kali</b>.` : `Luas sebanding dengan s² → ${k}² = <b>${v} kali</b>.`}</p>` };
    }
    const s = ri(2, 12);
    const st = k => (k === 1 ? "" : k);
    const op = opts(`${s}√3 cm`, [`${s}√2 cm`, `${3 * s} cm`, `${s * s}√3 cm`, `${s}√6 cm`, `${2 * s}√3 cm`]);
    return { sub: "Geometri (bangun ruang)", t: `<p>Panjang diagonal ruang kubus dengan rusuk ${s} cm adalah …</p>`, ...op,
      b: `<p>Diagonal ruang kubus = s√3 = <b>${st(s)}√3 cm</b>. (Diagonal sisi = s√2.)</p>` };
  }
  X("geometri", [{ w: 0.3, f: geoDatar }, { w: 0.3, f: geoRuang }]);
  Object.assign(GEN.types.geometri, { desc: "Pythagoras, keliling & luas bangun datar, lingkaran (π = 22/7), kubus & balok, volume & debit, sudut" });

  // ===================================================== PELUANG (kartu bridge)
  function peluangKartu() {
    const E = [
      ["kartu As", 4, "ada 4 kartu As"],
      ["kartu bergambar (J, Q, atau K)", 12, "3 gambar × 4 jenis = 12"],
      ["kartu berwarna merah", 26, "hati dan wajik = 26"],
      ["kartu hati", 13, "satu jenis = 13 kartu"],
      ["kartu bernomor genap (2, 4, 6, 8, atau 10)", 20, "5 nomor × 4 jenis = 20"],
      ["kartu King berwarna hitam", 2, "King sekop dan King keriting"],
      ["kartu As atau kartu hati", 16, "13 hati + 4 As − 1 (As hati dihitung dua kali) = 16"],
      ["kartu bergambar atau kartu merah", 32, "12 bergambar + 26 merah − 6 (gambar merah) = 32"],
      ["kartu King atau kartu Queen", 8, "4 King + 4 Queen = 8"],
      ["kartu merah bergambar", 6, "J, Q, K hati dan wajik = 6"],
      ["kartu bukan As", 48, "52 − 4 = 48"],
    ];
    const [nm, n, why] = pick(E), v = Fr.of(n, 52);
    const op = frOpts(v, [Fr.of(n + 1, 52), Fr.of(Math.max(1, n - 1), 52), Fr.of(52 - n, 52), Fr.of(n, 13), Fr.of(n + 4, 52), Fr.of(1, 52), Fr.of(n * 2, 52)].filter(f => f.n > 0 && f.n < f.d));
    return { sub: "Peluang", t: `<p>Dari satu set kartu bridge (52 kartu, tanpa joker) diambil satu kartu secara acak. Peluang terambil ${nm} adalah …</p>`, ...op,
      b: `<p>Banyak kejadian: ${why}.</p><p>P = ${n}/52 = <b>${Fr.str(v)}</b>.</p><p class="small muted">Satu set kartu: 4 jenis (hati ♥ & wajik ♦ merah; sekop ♠ & keriting ♣ hitam), masing-masing 13 kartu (As, 2–10, J, Q, K).</p>` };
  }
  X("peluang", [{ w: 0.3, f: peluangKartu }]);
  Object.assign(GEN.types.peluang, { desc: "Peluang koin/dadu/bola/kartu, frekuensi harapan, permutasi, kombinasi, susunan huruf" });
  // ===================================================== DERET ANGKA BENTUK TABEL (jenis baru)
  const cellX = x => (x === "x" ? `<b style="color:var(--accent)">x</b>` : x);
  const gridT = (rows, head) => `<div class="table-wrap"><table class="angka" style="width:auto;margin:6px 0">${head ? `<tr>${head.map(h => `<th style="text-align:center;border:1px solid var(--line)">${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(x => `<td style="text-align:center;min-width:48px;font-weight:600;border:1px solid var(--line)">${cellX(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const TANYA_X = "<p>Nilai x yang tepat adalah …</p>";
  const unik = (test, lo = 0, hi = 2000) => { const r = []; for (let x = lo; x <= hi; x++) if (test(x)) r.push(x); return r; };
  const isi = (s, m) => s.replace(/\b([abc])\b/g, ch => (m[ch] < 0 ? `(${fmt(m[ch])})` : fmt(m[ch])));
  // aturan 3 kolom: c = f(a, b)
  const R3 = [
    [k => (a, b) => a * b - k, k => `a × b − ${k}`, [1, 9]],
    [k => (a, b) => a * b + k, k => `a × b + ${k}`, [1, 9]],
    [k => (a, b) => (a - 1) * b, () => "(a − 1) × b", [0, 0]],
    [k => (a, b) => (a + 1) * b, () => "(a + 1) × b", [0, 0]],
    [k => (a, b) => (a + b) * k, k => `(a + b) × ${k}`, [2, 4]],
    [k => (a, b) => a * k + b, k => `${k} × a + b`, [2, 5]],
    [k => (a, b) => a * a - b, () => "a² − b", [0, 0]],
    [k => (a, b) => a * a + b * b, () => "a² + b²", [0, 0]],
    [k => (a, b) => (a - b) * k, k => `(a − b) × ${k}`, [2, 5]],
    [k => (a, b) => a + b + k, k => `a + b + ${k}`, [2, 9]],
    [k => (a, b) => a * (b + k), k => `a × (b + ${k})`, [1, 4]],
    [k => (a, b) => a * b - a - b, () => "a × b − a − b", [0, 0]],
    [k => (a, b) => (a + b) * (a - b), () => "(a + b) × (a − b)", [0, 0]],
  ];
  function dtBaris() {
    const [mk, lab, [k1, k2]] = pick(R3), k = ri(k1, k2), f = mk(k), rumus = lab(k);
    const nR = pick([3, 3, 4]), kolom = chance(0.35);
    const rows = Array.from({ length: nR }, () => { const a = ri(2, 12); let b = ri(1, 9); if (/a − b/.test(rumus) && b >= a) b = ri(1, a - 1); return [a, b, f(a, b)]; });
    if (rows.some(r => r[2] <= 0 || r[2] > 999) || new Set(rows.map(r => r.join())).size < nR) throw 0;
    const pos = pick([2, 2, 0, 1]), last = rows[nR - 1], c = last[pos];
    const cocok = unik(x => { const r = last.slice(); r[pos] = x; return x > 0 && f(r[0], r[1]) === r[2]; }, 1, 999);
    if (cocok.length !== 1) throw 0;
    // pastikan tidak ada aturan lain yang juga cocok tetapi memberi x berbeda
    for (const [m2, l2, [q1, q2]] of R3) for (let q = q1; q <= q2; q++) {
      if (l2(q) === rumus) continue;
      const g2 = m2(q);
      if (!rows.slice(0, nR - 1).every(r => g2(r[0], r[1]) === r[2])) continue;
      if (unik(x => { const r = last.slice(); r[pos] = x; return g2(r[0], r[1]) === r[2]; }, 1, 999).some(x => x !== c)) throw 0;
    }
    const g = rows.map((r, i) => r.map((x, j) => (i === nR - 1 && j === pos ? "x" : fmt(x))));
    const show = kolom ? g[0].map((_, j) => g.map(r => r[j])) : g;
    const B = kolom ? "kolom" : "baris", Kk = kolom ? "baris" : "kolom";
    const alt = R3.map(([m2, , [q1]]) => { try { return m2(Math.max(q1, 1))(last[0], last[1]); } catch (e) { return 0; } });
    const op = numOpts(c, (pos === 2 ? alt : []).concat([c + 1, c - 1, c + 2, c - 2, c + k, c * 2]).filter(x => Number.isInteger(x) && x > 0 && x !== c), { int: true, noFill: true });
    return { sub: `Deret tabel (pola per ${B})`, t: `<p>Perhatikan tabel berikut!</p>` + gridT(show) + TANYA_X, ...op,
      b: `<p>Cari hubungan angka dalam setiap <b>${B}</b> (a = ${Kk} ke-1, b = ${Kk} ke-2): <b>${Kk} ke-3 = ${rumus}</b>.</p><p>${rows.slice(0, nR - 1).map(r => `${B[0].toUpperCase() + B.slice(1)}: ${fmt(r[0])}, ${fmt(r[1])} → ${isi(rumus, { a: r[0], b: r[1] })} = ${fmt(r[2])} ✓`).join("<br>")}</p><p>${B[0].toUpperCase() + B.slice(1)} terakhir: ${isi(rumus, { a: last[0], b: last[1] })} = ${fmt(last[2])} → x = <b>${fmt(c)}</b>.</p><p class="small muted">Uji rumus di ${B} pertama, cocokkan di ${B} kedua, baru hitung x.</p>` };
  }
  const R4 = [
    [(a, b, c) => a * b - c, "a × b − c"], [(a, b, c) => a * b + c, "a × b + c"], [(a, b, c) => (a + b) * c, "(a + b) × c"],
    [(a, b, c) => (a - b) * c, "(a − b) × c"], [(a, b, c) => a + b * c, "a + b × c"], [(a, b, c) => a * c - b, "a × c − b"], [(a, b, c) => a + b + c, "a + b + c"],
  ];
  function dt4Kolom() {
    const [f, rumus] = pick(R4);
    const rows = [0, 1, 2].map(() => { const a = ri(2, 12), b = ri(1, rumus.includes("a − b") ? a - 1 : 9), c = ri(1, 9); return [a, b, c, f(a, b, c)]; });
    if (rows.some(r => r[1] < 1 || r[3] <= 0 || r[3] > 999)) throw 0;
    const pos = pick([3, 3, 0, 1, 2]), last = rows[2], v = last[pos];
    const cocok = unik(x => { const r = last.slice(); r[pos] = x; return f(r[0], r[1], r[2]) === r[3]; }, 1, 999);
    if (cocok.length !== 1) throw 0;
    for (const [h, r2s] of R4) if (r2s !== rumus && rows.slice(0, 2).every(r => h(r[0], r[1], r[2]) === r[3]) && unik(x => { const r = last.slice(); r[pos] = x; return h(r[0], r[1], r[2]) === r[3]; }, 1, 999).some(x => x !== v)) throw 0;
    const g = rows.map((r, i) => r.map((x, j) => (i === 2 && j === pos ? "x" : fmt(x))));
    const op = numOpts(v, R4.map(([h]) => h(last[0], last[1], last[2])).concat([v + 1, v - 1, v + 2, v - 2, v + last[2]]).filter(x => x > 0 && x !== v && Number.isInteger(x)).filter(x => pos === 3 || x < 60), { int: true, noFill: true });
    return { sub: "Deret tabel (4 kolom)", t: `<p>Perhatikan tabel berikut!</p>` + gridT(g) + TANYA_X, ...op,
      b: `<p>Setiap baris memakai rumus yang sama (a, b, c = kolom ke-1, 2, 3): <b>kolom ke-4 = ${rumus}</b>.</p><p>${rows.slice(0, 2).map(r => `${isi(rumus, { a: r[0], b: r[1], c: r[2] })} = ${fmt(r[3])} ✓`).join("<br>")}</p><p>Baris ke-3: ${isi(rumus, { a: last[0], b: last[1], c: last[2] })} = ${fmt(last[3])} → x = <b>${fmt(v)}</b>.</p>` };
  }
  function dtFungsiXY() {
    const m = ri(2, 7), c = ri(-9, 15), xs = sample(Array.from({ length: 28 }, (_, i) => i + 1), 5).sort((a, b) => a - b);
    const ys = xs.map(x => m * x + c);
    const mode = pick(["M", "N", "MN"]);
    const rows = xs.map((x, i) => [i === 0 && mode !== "M" ? "N" : fmt(x), i === 4 && mode !== "N" ? "M" : fmt(ys[i])]);
    const M = ys[4], Nn = xs[0], v = mode === "M" ? M : mode === "N" ? Nn : M + Nn;
    const tanya = mode === "M" ? "Nilai M adalah …" : mode === "N" ? "Nilai N adalah …" : "Nilai M + N adalah …";
    const op = numOpts(v, [v + m, v - m, v + 1, v - 1, v + c || v + 3, v + 2 * m].filter(x => x !== v), { int: true, pos: false, noFill: true });
    const cs = c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${-c}`;
    return { sub: "Deret tabel (kolom X–Y)", t: `<p>Perhatikan tabel berikut! Setiap nilai pada Kolom Y diperoleh dari nilai Kolom X dengan aturan yang sama.</p>` + gridT(rows, ["Kolom X", "Kolom Y"]) + `<p>${tanya}</p>`, ...op,
      b: `<p>Ambil dua baris yang lengkap: X naik ${xs[2] - xs[1]} → Y naik ${ys[2] - ys[1]}, jadi Y naik ${m} untuk setiap X naik 1.</p><p>Aturannya: <b>Y = ${m}X${cs}</b> (cek: ${m} × ${xs[1]}${cs} = ${fmt(ys[1])} ✓).</p><p>${mode !== "N" ? `M = ${m} × ${xs[4]}${cs} = ${fmt(M)}. ` : ""}${mode !== "M" ? `N: ${m}N${cs} = ${fmt(ys[0])} → N = ${Nn}. ` : ""}${mode === "MN" ? `M + N = ${fmt(M)} + ${Nn} = ` : "Jawaban "}<b>${fmt(v)}</b>.</p>` };
  }
  function dtSukuNilai() {
    const tipe = pick(["linear", "linear", "linear", "kuadrat", "tingkat2", "geometri"]);
    const loncat = tipe === "linear" && chance(0.6);
    const ns = tipe === "geometri" ? [1, 2, 3, 4] : loncat ? sample([...Array(12).keys()].map(i => i + 1), 4).sort((a, b) => a - b) : chance(0.5) ? [1, 2, 3, 4, 5] : [1, 2, 3, 5, 6];
    let U, why, rumus;
    if (tipe === "linear") {
      const a = ri(2, 9) * (chance(0.12) ? -1 : 1), b = ri(-8, 15); U = n => a * n + b; rumus = `${a}n ${b >= 0 ? "+ " + b : "− " + -b}`;
      const [n1, n2] = [ns[ns.length - 2], ns[ns.length - 1]];
      why = loncat
        ? `Beda tiap naik 1 urutan = (${fmt(U(n2))} − ${fmt(U(n1))}) ÷ (${n2} − ${n1}) = ${fmt(U(n2) - U(n1))} ÷ ${n2 - n1} = <b>${a}</b>. Rumus U<sub>n</sub> = ${a}n + b; dari urutan ke-${ns[0]}: ${a} × ${ns[0]} + b = ${fmt(U(ns[0]))} → b = ${fmt(b)}. Jadi U<sub>n</sub> = ${rumus}.`
        : `Nilai naik ${signed(a)} setiap urutan naik 1 (beda tetap). Rumus: U<sub>n</sub> = ${rumus} (cek U<sub>1</sub> = ${a} ${b >= 0 ? "+ " + b : "− " + -b} = ${U(1)}).`;
    }
    else if (tipe === "kuadrat") { const a = pick([1, 1, 2, 3]), b = ri(-5, 10); U = n => a * n * n + b; rumus = `${a === 1 ? "" : a}n² ${b >= 0 ? "+ " + b : "− " + -b}`; why = `Nilai = ${a === 1 ? "" : a + " × "}kuadrat nomor urutan ${b >= 0 ? "+ " + b : "− " + -b}. Rumus: U<sub>n</sub> = ${rumus}.`; }
    else if (tipe === "tingkat2") { const p = ri(1, 3), q = ri(-2, 6), r = ri(0, 10); U = n => p * n * n + q * n + r; rumus = `${p === 1 ? "" : p}n² ${q >= 0 ? "+ " + q : "− " + -q}n ${r >= 0 ? "+ " + r : "− " + -r}`; why = `Selisih tingkat 1 bertambah ${2 * p} terus (selisih tingkat 2 tetap) → rumus kuadrat. U<sub>n</sub> = an² + bn + c dengan 2a = ${2 * p} → a = ${p}; dari U<sub>1</sub> dan U<sub>2</sub> diperoleh U<sub>n</sub> = ${rumus}.`; }
    else { const a = ri(1, 5), r = pick([2, 2, 3]); U = n => a * r ** (n - 1); rumus = `${a === 1 ? "" : a + " × "}${r}<sup>n − 1</sup>`; why = `Setiap suku dikali ${r} (deret geometri). U<sub>n</sub> = ${rumus}.`; }
    const kTanya = tipe === "geometri" ? pick([7, 8]) : tipe === "linear" ? pick([15, 20, 25, 30, 40, 50]) : pick([8, 10, 12, 15]);
    const v = U(kTanya);
    if (Math.abs(v) > 99999 || ns.some(n => U(n) < -50)) throw 0;
    const head = pick([["Suku ke-", "Nilai"], ["Urutan ke-", "Nilai"]]), kata = head[0].replace(" ke-", "").toLowerCase();
    const rows = ns.map(n => [fmt(n), fmt(U(n))]);
    if (tipe === "linear" && chance(0.3)) {
      const op = numOpts(kTanya, [kTanya + 1, kTanya - 1, kTanya + 2, kTanya - 2, kTanya + 5, kTanya * 2].filter(x => x > 0), { int: true, noFill: true });
      return { sub: "Deret tabel (suku & nilai)", t: `<p>Perhatikan tabel berikut!</p>` + gridT(rows, head) + `<p>Nilai ${fmt(v)} terdapat pada ${kata} ke- …</p>`, ...op,
        b: `<p>${why}</p><p>${rumus} = ${fmt(v)} → n = <b>${kTanya}</b>.</p>` };
    }
    const near = [U(kTanya - 1), U(kTanya + 1), v + (U(2) - U(1)), U(kTanya) - U(1), v + 1, v - 1, U(kTanya) - (U(2) - U(1)) * 2];
    const op = numOpts(v, near.filter(x => x !== v), { int: true, pos: false, noFill: true });
    return { sub: "Deret tabel (suku & nilai)", t: `<p>Perhatikan tabel berikut!</p>` + gridT(rows, head) + `<p>Nilai pada ${kata} ke-${kTanya} adalah …</p>`, ...op,
      b: `<p>${why}</p><p>${head[0]}${kTanya}: ${isiN(rumus, kTanya)} = <b>${fmt(v)}</b>.</p><p class="small muted">Jangan menulis deret sampai ${kata} ke-${kTanya}; cari rumus U<sub>n</sub> lalu substitusi.</p>` };
  }
  const isiN = (r, n) => r.replace(/(\d)n/g, `$1 × ${n}`).replace(/n²/g, `${n}²`).replace(/n<\/sup>/g, `${n}</sup>`).replace(/\bn\b/g, n);
  function dtKotak() {
    const RK = [[(a, b, c) => a * b - c, "a × b − c"], [(a, b, c) => a + b + c, "a + b + c"], [(a, b, c) => (a + b) * c, "(a + b) × c"], [(a, b, c) => a * c - b, "a × c − b"], [(a, b, c) => a * b + c, "a × b + c"], [(a, b, c) => (a - c) * b, "(a − c) × b"]];
    const [f, why] = pick(RK), nb = pick([2, 3, 3]);
    const box = Array.from({ length: nb }, () => { const a = ri(2, 12), b = ri(2, 9), c = ri(1, 12); return [a, b, c, f(a, b, c)]; });
    if (box.some(x => x[3] <= 0 || x[3] > 500)) throw 0;
    const pos = pick([3, 3, 0, 1, 2]), last = box[nb - 1], v = last[pos];
    if (unik(x => { const r = last.slice(); r[pos] = x; return f(r[0], r[1], r[2]) === r[3]; }, 1, 999).length !== 1) throw 0;
    for (const [h, w2] of RK) if (w2 !== why && box.slice(0, nb - 1).every(x => h(x[0], x[1], x[2]) === x[3]) && unik(x => { const r = last.slice(); r[pos] = x; return h(r[0], r[1], r[2]) === r[3]; }, 1, 999).some(x => x !== v)) throw 0;
    const html = `<div style="display:flex;gap:14px;flex-wrap:wrap">${box.map((x, i) => { const s = x.map((y, j) => (i === nb - 1 && j === pos ? "x" : fmt(y))); return `<div>${gridT([[s[0], s[1]], [s[2], s[3]]])}</div>`; }).join("")}</div>`;
    const op = numOpts(v, RK.map(([h]) => h(last[0], last[1], last[2])).concat([v + 1, v - 1, v + 2, v - 2, v * 2]).filter(x => x > 0 && x !== v && Number.isInteger(x)).filter(x => pos === 3 || x < 60), { int: true, noFill: true });
    return { sub: "Deret tabel (pola kotak)", t: `<p>Perhatikan pola kotak berikut! Setiap kotak memakai aturan yang sama.</p>` + html + TANYA_X, ...op,
      b: `<p>Misalkan a = kiri atas, b = kanan atas, c = kiri bawah. Aturannya: <b>kanan bawah = ${why}</b>.</p><p>${box.slice(0, nb - 1).map(x => `${isi(why, { a: x[0], b: x[1], c: x[2] })} = ${fmt(x[3])} ✓`).join("<br>")}</p><p>Kotak terakhir: ${isi(why, { a: last[0], b: last[1], c: last[2] })} = ${fmt(last[3])} → x = <b>${fmt(v)}</b>.</p>` };
  }
  function dtDeretBaris() {
    const geo = chance(0.3), d0 = geo ? 2 : ri(2, 5), k = geo ? 1 : ri(1, 3), kolom = chance(0.35);
    const rows = [0, 1, 2].map(i => { const a = ri(1, 9), d = d0 + i * k; return [0, 1, 2, 3].map(j => (geo ? a * d ** j : a + j * d)); });
    const pos = pick([3, 3, 2, 1]), c = rows[2][pos];
    const g = rows.map((r, i) => r.map((x, j) => (i === 2 && j === pos ? "x" : fmt(x))));
    const show = kolom ? g[0].map((_, j) => g.map(r => r[j])) : g;
    const op = numOpts(c, [c + 1, c - 1, c + 2, c - 2, c + (geo ? rows[2][0] : k), c - (geo ? rows[2][0] : k), c + (rows[1][1] - rows[1][0])].filter(x => x > 0 && x !== c), { int: true, noFill: true });
    const L = kolom ? "kolom" : "baris";
    return { sub: "Deret tabel (deret per baris)", t: `<p>Perhatikan tabel berikut!</p>` + gridT(show) + TANYA_X, ...op,
      b: `<p>Setiap ${L} adalah deret ${geo ? "geometri" : "aritmetika"}: ${rows.map((r, i) => `${L} ${i + 1}: ${geo ? "×" + (d0 + i * k) : signed(d0 + i * k)}`).join("; ")}.</p><p>${geo ? "Pengalinya" : "Bedanya"} naik ${k} setiap ${L}. ${L[0].toUpperCase() + L.slice(1)} ke-3: ${rows[2].map(fmt).join(", ")} → x = <b>${fmt(c)}</b>.</p>` };
  }
  function dtGrid4() {
    const sama = chance(0.7), d0 = ri(2, 7), e = ri(1, 6), n = 4;
    const rows = Array.from({ length: n }, (_, i) => { const a = sama ? ri(1, 4) + i * e : ri(1, 12), d = sama ? d0 : ri(2, 7); return [0, 1, 2, 3].map(j => a + j * d); });
    if (new Set(rows.map(r => r[0])).size < n) throw 0;
    const ri_ = ri(0, n - 1), cj = ri(0, 3), c = rows[ri_][cj], r = rows[ri_], d = r[1] - r[0];
    const g = rows.map((row, i) => row.map((x, j) => (i === ri_ && j === cj ? "x" : fmt(x))));
    const op = numOpts(c, [c + 1, c - 1, c + 2, c - 2, c + d, c - d].filter(x => x > 0 && x !== c), { int: true, noFill: true });
    const tampil = r.map((x, j) => (j === cj ? "x" : fmt(x))).join(", ");
    const cara = cj === 0 ? `x = ${fmt(r[1])} − ${d} = ${fmt(c)}` : `x = ${fmt(r[cj - 1])} + ${d} = ${fmt(c)}`;
    return { sub: "Deret tabel (pola per baris)", t: `<p>Perhatikan pola angka pada tabel berikut. Berapakah nilai x?</p>` + gridT(g), ...op,
      b: `<p>${sama ? `Pola setiap baris bertambah <b>${d}</b>.` : `Setiap baris adalah deret aritmetika dengan bedanya sendiri; baris ke-${ri_ + 1} bertambah <b>${d}</b> (lihat dua angka yang berdampingan).`}</p><p>Baris ke-${ri_ + 1}: ${tampil}. Maka ${cara}.</p>` + ans(fmt(c)) };
  }
  GEN.reg("deretTabel", { nama: "Deret angka bentuk tabel", kat: "numerik", grup: "Numerik", desc: "Pola per baris/kolom, tabel 4 kolom, Kolom X–Y, Suku & Nilai (rumus Un), pola kotak, deret per baris", gen() {
    const r = pick([dtBaris, dtBaris, dtBaris, dt4Kolom, dt4Kolom, dtFungsiXY, dtSukuNilai, dtSukuNilai, dtSukuNilai, dtKotak, dtDeretBaris, dtGrid4, dtGrid4, dtGrid4]);
    return r();
  } });
})();
