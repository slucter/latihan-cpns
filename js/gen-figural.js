/* =========================================================
   Generator soal FIGURAL bergambar (kisi-kisi TIU 2026:
   serial, analogi, penalaran matriks)
   ========================================================= */
(() => {
  const { ri, pick, chance, shuffle, sample, figOpts } = GEN.U;
  const R = GEN.reg;
  const F = FIG;
  const INK = "currentColor";
  const ARAH = { 0: "atas", 45: "kanan atas", 90: "kanan", 135: "kanan bawah", 180: "bawah", 225: "kiri bawah", 270: "kiri", 315: "kiri atas" };
  const norm = a => ((a % 360) + 360) % 360;
  const putar = s => (s > 0 ? `${s}° searah jarum jam` : `${-s}° berlawanan arah jarum jam`);
  const Q = s => `<p>${s}</p>`;

  // ---------- bangun dasar dengan 3 jenis isian ----------
  const SHAPES = ["circle", "triangle", "square", "diamond", "pent", "hex"];
  const NAMA_BANGUN = { circle: "lingkaran", triangle: "segitiga", square: "persegi", diamond: "belah ketupat", pent: "segilima", hex: "segienam" };
  const NAMA_ISI = { kosong: "putih", hitam: "hitam", titik: "bertitik" };
  function bangun(kind, cx, cy, mode) {
    const fill = mode === "hitam";
    let s = kind === "pent" ? F.poly(5, cx, cy, 21, fill) : kind === "hex" ? F.poly(6, cx, cy, 21, fill) : F.shape(kind, cx, cy, 20, { fill });
    if (mode === "titik") s += `<circle cx="${cx}" cy="${cy + (kind === "triangle" ? 4 : 0)}" r="4.5" fill="${INK}"/>`;
    return s;
  }
  const B = (kind, mode) => (cx, cy) => bangun(kind, cx, cy, mode);

  // ---------- kisi 3×3 kecil (sel hitam) ----------
  const KELILING = [0, 1, 2, 5, 8, 7, 6, 3];
  function grid(cells, cx, cy) {
    let s = "";
    for (let i = 0; i < 9; i++) {
      const x = cx - 21 + (i % 3) * 14, y = cy - 21 + Math.floor(i / 3) * 14;
      s += `<rect x="${x}" y="${y}" width="14" height="14" fill="${cells.includes(i) ? INK : "none"}" stroke="${INK}" stroke-width="1.6"/>`;
    }
    return s;
  }
  const G = cells => (cx, cy) => grid(cells, cx, cy);

  // ---------- garis & lingkaran untuk XOR/OR/AND ----------
  const ELM = ["h", "v", "d1", "d2", "o"];
  const NAMA_ELM = { h: "garis mendatar", v: "garis tegak", d1: "garis miring \\", d2: "garis miring /", o: "lingkaran kecil" };
  function elemen(set, cx, cy) {
    const L = 22;
    return set.map(k => k === "o" ? `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="${INK}" stroke-width="3"/>`
      : F.lines([k], cx, cy, L)).join("");
  }
  const E = set => (cx, cy) => elemen(set, cx, cy);
  const keySet = s => s.slice().sort().join("+") || "kosong";

  // ---------- bentuk asimetris + orientasi (matriks 2×2) ----------
  const ASIM = {
    L: "M-14,-22 L-4,-22 L-4,12 L16,12 L16,22 L-14,22 Z",
    bendera: "M-14,-22 L-10,-22 L16,-13 L-10,-4 L-10,22 L-14,22 Z",
    P: "M-14,-22 L12,-22 L12,2 L-4,2 L-4,22 L-14,22 Z",
  };
  const TRANS = [
    { m: [0, 1, -1, 0], t: "diputar 90° searah jarum jam" },
    { m: [-1, 0, 0, -1], t: "diputar 180°" },
    { m: [0, -1, 1, 0], t: "diputar 90° berlawanan arah jarum jam" },
    { m: [-1, 0, 0, 1], t: "dicerminkan kiri-kanan" },
    { m: [1, 0, 0, -1], t: "dicerminkan atas-bawah" },
  ];
  const I = [1, 0, 0, 1];
  const mul = (T, O) => [T[0] * O[0] + T[2] * O[1], T[1] * O[0] + T[3] * O[1], T[0] * O[2] + T[2] * O[3], T[1] * O[2] + T[3] * O[3]];
  const ALL_OR = (() => { const out = []; [I, [-1, 0, 0, 1]].forEach(mir => [I, ...TRANS.slice(0, 3).map(x => x.m)].forEach(r => out.push(mul(r, mir)))); return out; })();
  function orient(o, cx, cy) {
    const [a, b, c, d] = o.m;
    return `<g transform="translate(${cx} ${cy}) matrix(${a} ${b} ${c} ${d} 0 0)"><path d="${ASIM[o.s]}" fill="${o.f ? INK : "none"}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
  }
  const O = o => (cx, cy) => orient(o, cx, cy);
  const keyO = o => o.s + o.m.join(",") + (o.f ? "H" : "P");

  // ---------- kotak latin 3×3 acak ----------
  function latin() {
    const base = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
    const r = shuffle([0, 1, 2]), c = shuffle([0, 1, 2]), s = shuffle([0, 1, 2]);
    return r.map(i => c.map(j => s[base[i][j]]));
  }

  // ===================================================== SERIAL
  R("serial", { nama: "Figural: serial", kat: "figural", grup: "Figural", desc: "Urutan gambar: rotasi, perpindahan titik, jumlah sisi & warna, jumlah & bentuk, sel hitam bergerak", gen() {
    const tipe = pick(["panah", "sudut", "poligon", "jumlah", "grid", "grid"]);
    const tanya = Q(pick(["Gambar selanjutnya dari pola berikut adalah …", "Gambar yang tepat untuk melanjutkan seri berikut adalah …"]));
    if (tipe === "panah") {
      const a0 = 45 * ri(0, 7), naik = chance(0.35);
      const st = naik ? [45, 90, 135, 180] : Array(4).fill(pick([45, 90, 135, -45, -90]));
      if (naik && chance(0.5)) st.forEach((_, i) => (st[i] = -st[i]));
      const ang = [a0]; st.forEach(s => ang.push(norm(ang.at(-1) + s)));
      const ans = ang[4];
      const op = figOpts(ans, shuffle([0, 45, 90, 135, 180, 225, 270, 315].filter(a => a !== ans)).sort((x, y) => Math.abs(norm(x - ans + 180) - 180) - Math.abs(norm(y - ans + 180) - 180)), a => String(a), a => F.opt(F.A(a)));
      return { sub: "Figural (serial)", fig: true, t: tanya + F.row(ang.slice(0, 4).map(a => F.A(a)).concat([null])), ...op,
        b: `<p>${naik ? `Putarannya <b>bertambah</b>: ${st.slice(0, 3).map(putar).join(", ")}, berikutnya ${putar(st[3])}.` : `Panah selalu berputar <b>${putar(st[0])}</b>.`}</p><p>Arah panah: ${ang.slice(0, 4).map(a => ARAH[a]).join(" → ")} → <b>${ARAH[ans]}</b>.</p>` };
    }
    if (tipe === "sudut") {
      const POS = ["tl", "tr", "br", "bl"], NM = { tl: "kiri atas", tr: "kanan atas", br: "kanan bawah", bl: "kiri bawah", c: "tengah" };
      const st = pick([1, -1, 2, 1]), i0 = ri(0, 3);
      const seq = [0, 1, 2, 3, 4].map(i => POS[(((i0 + i * st) % 4) + 4) % 4]);
      const ans = seq[4];
      const op = figOpts(ans, ["tl", "tr", "br", "bl", "c"].filter(x => x !== ans), x => x, x => F.opt(F.K(x)));
      return { sub: "Figural (serial)", fig: true, t: tanya + F.row(seq.slice(0, 4).map(F.K).concat([null])), ...op,
        b: `<p>Titik berpindah ${Math.abs(st) === 2 ? "<b>dua sudut</b> (ke sudut seberang)" : `satu sudut <b>${st > 0 ? "searah" : "berlawanan arah"} jarum jam</b>`} setiap langkah.</p><p>${seq.slice(0, 4).map(x => NM[x]).join(" → ")} → <b>${NM[ans]}</b>.</p>` };
    }
    if (tipe === "poligon") {
      const s0 = ri(3, 4), mode = pick(["seling", "seling", "tetap"]), f0 = chance(0.5);
      const seq = [0, 1, 2, 3, 4].map(i => ({ n: s0 + i, f: mode === "tetap" ? f0 : (i % 2 === 0 ? f0 : !f0) }));
      const ans = seq[4];
      const op = figOpts(ans, [{ n: ans.n, f: !ans.f }, { n: ans.n + 1, f: ans.f }, { n: ans.n - 1, f: ans.f }, { n: ans.n + 1, f: !ans.f }, { n: ans.n - 1, f: !ans.f }], x => x.n + (x.f ? "H" : "P"), x => F.opt(F.P(x.n, x.f)));
      return { sub: "Figural (serial)", fig: true, t: tanya + F.row(seq.slice(0, 4).map(x => F.P(x.n, x.f)).concat([null])), ...op,
        b: `<p>Ada dua pola: (1) jumlah sisi bertambah 1: ${seq.slice(0, 4).map(x => x.n).join(", ")} → <b>${ans.n}</b>; (2) warna ${mode === "tetap" ? "selalu " + (f0 ? "hitam" : "putih") : "selang-seling hitam/putih"} → <b>${ans.f ? "hitam" : "putih"}</b>.</p><p>Jawaban: bangun bersisi ${ans.n} berwarna ${ans.f ? "hitam" : "putih"}.</p>` };
    }
    if (tipe === "jumlah") {
      const d = pick([1, 1, 2]), n0 = ri(1, d === 2 ? 1 : 3), alt = chance(0.6), k0 = pick(["circle", "square"]);
      const other = k0 === "circle" ? "square" : "circle";
      const seq = [0, 1, 2, 3, 4].map(i => ({ n: n0 + i * d, k: alt && i % 2 ? other : k0 }));
      const ans = seq[4];
      if (ans.n > 9) throw 0;
      const flip = ans.k === "circle" ? "square" : "circle";
      const op = figOpts(ans, [{ n: ans.n, k: flip }, { n: ans.n + 1, k: ans.k }, { n: ans.n - 1, k: ans.k }, { n: ans.n + d, k: flip }, { n: ans.n - 1, k: flip }], x => x.n + x.k, x => F.opt(F.M(x.k, x.n), 64));
      return { sub: "Figural (serial)", fig: true, t: tanya + F.row(seq.slice(0, 4).map(x => F.M(x.k, x.n)).concat([null])), ...op,
        b: `<p>Jumlah bangun bertambah ${d}: ${seq.slice(0, 4).map(x => x.n).join(", ")} → <b>${ans.n}</b>.</p><p>Bentuk ${alt ? "bergantian lingkaran/persegi" : "tetap " + (k0 === "circle" ? "lingkaran" : "persegi")} → <b>${ans.k === "circle" ? "lingkaran" : "persegi"}</b>.</p>` };
    }
    // grid: satu/dua sel hitam berjalan di keliling kisi 3×3
    const dua = chance(0.55), a0 = ri(0, 7), sa = pick([1, 2, -1]), b0 = ri(0, 7), sb = pick([-1, 1, -2, 3]);
    const cellsAt = i => { const c = [KELILING[(((a0 + i * sa) % 8) + 8) % 8]]; if (dua) c.push(KELILING[(((b0 + i * sb) % 8) + 8) % 8]); return [...new Set(c)].sort((x, y) => x - y); };
    const seq = [0, 1, 2, 3, 4].map(cellsAt);
    const ans = seq[4];
    const cands = [];
    const shift = (c, d) => KELILING[(KELILING.indexOf(c) + d + 8) % 8];
    ans.forEach((c, j) => [1, -1, 2].forEach(d => { const x = ans.slice(); x[j] = shift(c, d); cands.push([...new Set(x)].sort((p, q) => p - q)); }));
    cands.push(seq[3], [4], ans.length > 1 ? [ans[0]] : [shift(ans[0], 4)]);
    const op = figOpts(ans, shuffle(cands), x => x.join(","), x => F.opt(G(x)));
    return { sub: "Figural (serial)", fig: true, t: tanya + F.row(seq.slice(0, 4).map(G).concat([null])), ...op,
      b: `<p>Perhatikan sel hitam di pinggir kisi. ${dua ? "Ada <b>dua</b> sel hitam yang bergerak sendiri-sendiri: sel pertama" : "Sel hitam"} bergeser ${Math.abs(sa)} kotak ${sa > 0 ? "searah" : "berlawanan arah"} jarum jam${dua ? `, sel kedua bergeser ${Math.abs(sb)} kotak ${sb > 0 ? "searah" : "berlawanan arah"} jarum jam` : ""} setiap langkah.</p><p>Terapkan sekali lagi dari gambar ke-4 untuk mendapat jawaban.</p><p class="small muted">Trik: lacak satu sel dulu sampai jelas polanya, baru sel berikutnya.</p>` };
  } });

  // ===================================================== ANALOGI
  R("analogiGambar", { nama: "Figural: analogi", kat: "figural", grup: "Figural", desc: "A : B = C : ?, yaitu rotasi, pencerminan, warna, dan perubahan jumlah", gen() {
    const tanya = Q("Gambar yang tepat untuk menggantikan tanda tanya adalah …");
    if (chance(0.7)) {
      const [sA, sC] = sample(Object.keys(ASIM), 2);
      const T = pick(TRANS), tog = chance(0.45);
      const A = { s: sA, m: pick(ALL_OR), f: chance(0.4) }, C = { s: sC, m: pick(ALL_OR), f: chance(0.4) };
      const Bo = { s: sA, m: mul(T.m, A.m), f: tog ? !A.f : A.f };
      const D = { s: sC, m: mul(T.m, C.m), f: tog ? !C.f : C.f };
      const cands = [{ ...D, f: !D.f }, C, { ...C, f: D.f }];
      TRANS.filter(x => x !== T).forEach(x => cands.push({ s: sC, m: mul(x.m, C.m), f: D.f }));
      const op = figOpts(D, shuffle(cands.slice(0, 2)).concat(shuffle(cands.slice(2))), keyO, x => F.opt(O(x)));
      return { sub: "Figural (analogi)", fig: true, t: tanya + F.analogy(O(A), O(Bo), O(C)), ...op,
        b: `<p>Perubahan gambar 1 → 2: <b>${T.t}</b>${tog ? " <b>dan warnanya dibalik</b>" : ""}.</p><p>Terapkan perubahan yang sama pada gambar 3.</p><p class="small muted">Jebakan: rotasi ≠ pencerminan. Cek bagian yang tidak simetris (kaki/bendera) untuk membedakannya.</p>` };
    }
    // analogi jumlah
    const rule = pick(["tambah", "kali"]), k = ri(1, 3);
    const f = n => (rule === "tambah" ? n + k : n * 2);
    const [k1, k2] = shuffle(["circle", "square"]);
    const n1 = ri(1, 4), n3 = ri(1, 4);
    if (n1 === n3 || f(n1) > 9 || f(n3) > 9) throw 0;
    const ans = { n: f(n3), k: k2 };
    const op = figOpts(ans, [{ n: f(n3) + 1, k: k2 }, { n: f(n3) - 1, k: k2 }, { n: f(n3), k: k1 }, { n: n3, k: k2 }, { n: f(n3) + 2, k: k2 }], x => x.n + x.k, x => F.opt(F.M(x.k, x.n), 64));
    return { sub: "Figural (analogi)", fig: true, t: tanya + F.analogy(F.M(k1, n1), F.M(k1, f(n1)), F.M(k2, n3)), ...op,
      b: `<p>Gambar 1 → 2: jumlah bangun ${rule === "tambah" ? `bertambah ${k}` : "menjadi dua kali lipat"} (${n1} → ${f(n1)}), bentuk tetap.</p><p>Gambar 3 punya ${n3} ${k2 === "circle" ? "lingkaran" : "persegi"} → <b>${f(n3)} ${k2 === "circle" ? "lingkaran" : "persegi"}</b>.</p>` };
  } });

  // ===================================================== PENALARAN MATRIKS
  R("matriks", { nama: "Figural: penalaran matriks", kat: "figural", grup: "Figural", desc: "Materi BARU 2026: kotak 3×3 dengan pola latin square, XOR/OR/AND, hitungan titik, rotasi", gen() {
    const tipe = pick(["latin", "latin", "logika", "logika", "titik", "rotasi"]);
    const tanya = Q("Gambar yang tepat untuk mengisi kotak bertanda tanya adalah …");
    if (tipe === "latin") {
      const shp = sample(SHAPES, 3), mk = sample(["kosong", "hitam", "titik"], 3);
      const LS = latin(), LM = chance(0.7) ? latin() : [[0, 0, 0], [1, 1, 1], [2, 2, 2]].map(r => shuffle([0, 1, 2]).map(() => r[0]));
      const cell = (i, j) => ({ s: shp[LS[i][j]], m: mk[LM[i][j]] });
      const ans = cell(2, 2);
      const notIn = SHAPES.filter(x => !shp.includes(x));
      const cands = [];
      mk.filter(m => m !== ans.m).forEach(m => cands.push({ s: ans.s, m }));
      shp.filter(s => s !== ans.s).forEach(s => cands.push({ s, m: ans.m }));
      cands.push({ s: pick(notIn), m: ans.m }, { s: shp.find(s => s !== ans.s), m: mk.find(m => m !== ans.m) });
      const op = figOpts(ans, cands, x => x.s + x.m, x => F.opt(B(x.s, x.m)));
      const items = [];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) items.push(i === 2 && j === 2 ? null : B(cell(i, j).s, cell(i, j).m));
      const rowsM = LM.every(r => r[0] === r[1] && r[1] === r[2]);
      return { sub: "Figural (penalaran matriks)", fig: true, t: tanya + F.matrix(items), ...op,
        b: `<p><b>Bentuk:</b> setiap baris dan kolom memuat ${shp.map(s => NAMA_BANGUN[s]).join(", ")} masing-masing satu kali → kotak kosong = <b>${NAMA_BANGUN[ans.s]}</b>.</p><p><b>Isian:</b> ${rowsM ? "setiap baris memiliki isian yang sama" : `setiap baris dan kolom memuat isian ${mk.map(m => NAMA_ISI[m]).join(", ")} masing-masing satu kali`} → <b>${NAMA_ISI[ans.m]}</b>.</p><p class="small muted">Trik: cek bentuk dan isian secara terpisah.</p>` };
    }
    if (tipe === "logika") {
      const OPS = {
        XOR: { f: (a, b) => ELM.filter(e => a.includes(e) !== b.includes(e)), t: "bagian yang <b>sama</b> di kolom 1 dan 2 <b>hilang</b>, bagian yang berbeda tetap muncul (XOR)" },
        OR: { f: (a, b) => ELM.filter(e => a.includes(e) || b.includes(e)), t: "kolom 3 = <b>gabungan</b> kolom 1 dan kolom 2 (semua bagian muncul)" },
        AND: { f: (a, b) => ELM.filter(e => a.includes(e) && b.includes(e)), t: "kolom 3 hanya memuat bagian yang ada di <b>kedua</b> gambar (irisan)" },
      };
      const opName = pick(["XOR", "XOR", "OR", "AND"]);
      const alt = Object.keys(OPS).filter(k => k !== opName);
      const sub = () => sample(ELM, ri(opName === "AND" ? 2 : 1, 3));
      const rows = [0, 1, 2].map(() => { const a = sub(), b = sub(); return [a, b, OPS[opName].f(a, b)]; });
      if (rows.some(r => r[2].length === 0)) throw 0;
      const rk = r => keySet(r[0]) + "|" + keySet(r[1]);
      if (rk(rows[2]) === rk(rows[0]) || rk(rows[2]) === rk(rows[1])) throw 0;
      for (const k of alt) if (!rows.slice(0, 2).some(r => keySet(OPS[k].f(r[0], r[1])) !== keySet(r[2]))) throw 0;
      const ans = rows[2][2];
      const [a, b] = rows[2];
      const cands = alt.map(k => OPS[k].f(a, b)).concat([a, b]);
      ELM.forEach(e => cands.push(ans.includes(e) ? ans.filter(x => x !== e) : ans.concat([e])));
      const op = figOpts(ans, cands.filter(x => x.length), keySet, x => F.opt(E(x)));
      const items = [];
      rows.forEach((r, i) => r.forEach((c, j) => items.push(i === 2 && j === 2 ? null : E(c))));
      return { sub: "Figural (penalaran matriks)", fig: true, t: tanya + F.matrix(items), ...op,
        b: `<p>Lihat per baris: ${OPS[opName].t}.</p><p>Cek di baris 1 dan 2. Pola lain (${alt.join(" / ")}) tidak cocok dengan salah satu baris tersebut.</p><p>Baris 3: ${keySet(a).split("+").map(x => NAMA_ELM[x]).join(", ")} dengan ${keySet(b).split("+").map(x => NAMA_ELM[x]).join(", ")} → <b>${ans.map(x => NAMA_ELM[x]).join(", ")}</b>.</p>` };
    }
    if (tipe === "titik") {
      const RULES = {
        jumlah: { fit: r => r[0] + r[1] === r[2], pred: r => r[0] + r[1], t: "kolom 3 = kolom 1 + kolom 2" },
        selisih: { fit: r => r[0] - r[1] === r[2], pred: r => r[0] - r[1], t: "kolom 3 = kolom 1 − kolom 2" },
        deret: { fit: r => r[1] - r[0] === r[2] - r[1] && r[1] !== r[0], pred: r => 2 * r[1] - r[0], t: "dalam satu baris jumlah titik bertambah/berkurang tetap" },
      };
      const name = pick(Object.keys(RULES));
      const mk = () => {
        if (name === "jumlah") { const a = ri(1, 5), b = ri(1, 9 - a); return [a, b, a + b]; }
        if (name === "selisih") { const a = ri(3, 9), b = ri(1, a - 1); return [a, b, a - b]; }
        const d = pick([1, 2, -1, -2]), a = d > 0 ? ri(1, 9 - 2 * d) : ri(1 - 2 * d, 9); return [a, a + d, a + 2 * d];
      };
      const rows = [mk(), mk(), mk()];
      for (const k of Object.keys(RULES)) if (k !== name && rows.slice(0, 2).every(RULES[k].fit) && RULES[k].pred(rows[2]) !== rows[2][2]) throw 0;
      if (rows[0].join() === rows[1].join()) throw 0;
      const ans = rows[2][2];
      const cands = [ans + 1, ans - 1, ans + 2, ans - 2, rows[2][0], rows[2][1]].filter(x => x >= 1 && x <= 9);
      const op = figOpts(ans, cands, String, x => F.opt(F.D(x), 70));
      const items = [];
      rows.forEach((r, i) => r.forEach((c, j) => items.push(i === 2 && j === 2 ? null : F.D(c))));
      return { sub: "Figural (penalaran matriks)", fig: true, t: tanya + F.matrix(items, 84), ...op,
        b: `<p>Hitung titik tiap kotak. Baris 1: ${rows[0].join(", ")}; baris 2: ${rows[1].join(", ")} → pola: <b>${RULES[name].t}</b>.</p><p>Baris 3: ${rows[2][0]}, ${rows[2][1]}, ? → <b>${ans} titik</b>.</p>` };
    }
    // rotasi per baris
    const st = pick([45, 90, -45, -90, 135]);
    const starts = sample([0, 45, 90, 135, 180, 225, 270, 315], 3);
    const ang = (i, j) => norm(starts[i] + j * st);
    const ans = ang(2, 2);
    const op = figOpts(ans, [0, 45, 90, 135, 180, 225, 270, 315].filter(a => a !== ans).sort((x, y) => Math.abs(norm(x - ans + 180) - 180) - Math.abs(norm(y - ans + 180) - 180)), String, a => F.opt(F.A(a)));
    const items = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) items.push(i === 2 && j === 2 ? null : F.A(ang(i, j)));
    return { sub: "Figural (penalaran matriks)", fig: true, t: tanya + F.matrix(items), ...op,
      b: `<p>Di setiap baris, panah berputar <b>${putar(st)}</b> dari kiri ke kanan.</p><p>Baris 3: ${ARAH[ang(2, 0)]} → ${ARAH[ang(2, 1)]} → <b>${ARAH[ans]}</b>.</p>` };
  } });

  // ===================================================== KETIDAKSAMAAN (cari yang berbeda) — cadangan
  R("ketidaksamaan", { nama: "Figural: ketidaksamaan", kat: "figural", grup: "Figural", desc: "Cari satu gambar yang berbeda (rotasi vs pencerminan, jumlah elemen). Cadangan kisi-kisi lama", gen() {
    const tanya = Q("Gambar yang <b>berbeda</b> dari gambar lainnya adalah …");
    if (chance(0.6)) {
      const s0 = pick(Object.keys(ASIM)), f = chance(0.35);
      const rots = shuffle([I, ...TRANS.slice(0, 3).map(x => x.m)]);
      const mir = mul(pick([I, ...TRANS.slice(0, 3).map(x => x.m)]), [-1, 0, 0, 1]);
      const odd = { s: s0, m: mir, f };
      const op = figOpts(odd, rots.map(m => ({ s: s0, m, f })), keyO, x => F.opt(O(x)));
      return { sub: "Figural (ketidaksamaan)", fig: true, t: tanya, ...op,
        b: `<p>Empat gambar adalah bentuk yang sama yang hanya <b>diputar</b>. Satu gambar adalah <b>cerminan</b>-nya, dan cerminan tidak bisa didapat hanya dengan memutar.</p><p>Jawaban: <b>${op.k}</b>.</p><p class="small muted">Trik: bayangkan memutar gambar sampai posisinya sama dengan gambar lain. Kalau "kaki"/"bendera"-nya tetap menghadap ke arah sebaliknya, itu cerminan.</p>` };
    }
    const k = ri(2, 3);
    const sets = [];
    for (let t = 0; t < 40 && sets.length < 4; t++) { const x = sample(ELM, k); if (!sets.some(y => keySet(y) === keySet(x))) sets.push(x); }
    const odd = sample(ELM, k + (chance(0.5) ? 1 : -1));
    if (sets.length < 4 || !odd.length) throw 0;
    const op = figOpts(odd, sets, keySet, x => F.opt(E(x)));
    return { sub: "Figural (ketidaksamaan)", fig: true, t: tanya, ...op,
      b: `<p>Hitung banyak unsur (garis dan lingkaran) di setiap gambar. Empat gambar memuat <b>${k}</b> unsur, sedangkan satu gambar memuat <b>${odd.length}</b> unsur.</p><p>Jawaban: <b>${op.k}</b>.</p>` };
  } });
})();
