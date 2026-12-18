/* =========================================================
   Generator soal NUMERIK (kisi-kisi TIU 2026: berhitung, deret angka,
   perbandingan kuantitatif, soal cerita) + aljabar & tabel data
   ========================================================= */
(() => {
  const { ri, pick, chance, shuffle, gcd, lcm, fmt, rp, sup, Fr, opts, numOpts, frOpts, PK, PK_INFO } = GEN.U;
  const R = GEN.reg;
  const signed = n => (n >= 0 ? "+" : "−") + fmt(Math.abs(n));
  const list = a => a.map(fmt).join(", ");
  const diffs = a => a.slice(1).map((x, i) => x - a[i]);
  const pre = s => `<pre class="teks">${s}</pre>`;
  const ans = v => `<p>Jadi, jawabannya <b>${v}</b>.</p>`;
  const clock = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + "." + String(m % 60).padStart(2, "0"); };
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  const pk = (k, t, b) => ({ t: t + PK_INFO, o: PK, k, b });

  // ===================================================== DERET ANGKA
  const POLA = {
    arit() {
      const d = pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]) * (chance(0.25) ? -1 : 1);
      const a = d < 0 ? ri(100, 170) : ri(2, 40);
      return { s: Array.from({ length: 9 }, (_, i) => a + i * d), dua: true,
        e: sub => `Selisih antarsuku tetap: ${diffs(sub).map(signed).join(", ")} → deret aritmetika dengan beda <b>${signed(d)}</b>.` };
    },
    tingkat2() {
      let e = ri(1, 4), d0 = ri(1, 6);
      if (chance(0.2)) { e = -e; d0 = ri(14, 22); }
      const s = [ri(1, 25)];
      for (let i = 0; i < 8; i++) s.push(s[i] + d0 + i * e);
      return { s, e: sub => { const d = diffs(sub); return `Selisih tingkat 1: ${d.map(signed).join(", ")}.<br>Selisih tingkat 2: ${diffs(d).map(signed).join(", ")} → tetap, jadi selisihnya bertambah ${signed(e)} setiap langkah.`; } };
    },
    selisihKali() {
      const m = pick([2, 3]), d0 = ri(1, m === 2 ? 4 : 2), len = m === 2 ? 8 : 7;
      const s = [ri(1, 15)];
      for (let i = 0; i < len - 1; i++) s.push(s[i] + d0 * m ** i);
      return { s, e: sub => `Selisih: ${diffs(sub).map(signed).join(", ")} → selisihnya selalu <b>dikali ${m}</b>.` };
    },
    geo() {
      const r = pick([2, 2, 3]), len = r === 2 ? 8 : 6, a = ri(1, r === 2 ? 5 : 4);
      let s = Array.from({ length: len }, (_, i) => a * r ** i);
      const turun = chance(0.35);
      if (turun) s = s.reverse();
      return { s, e: sub => `Setiap suku <b>${turun ? "dibagi" : "dikali"} ${r}</b>: ${sub.slice(0, 3).map(fmt).join(" → ")} → … (deret geometri).` };
    },
    kaliTambah() {
      const m = pick([2, 3]), c = pick([-2, -1, 1, 2, 3]), len = m === 2 ? 7 : 6;
      const s = [ri(2, m === 2 ? 7 : 4)];
      for (let i = 0; i < len - 1; i++) s.push(s[i] * m + c);
      if (s.some((x, i) => i && x <= s[i - 1])) throw 0;
      return { s, e: sub => `Pola: suku berikutnya = suku sebelumnya <b>×${m} ${c > 0 ? "+" : "−"} ${Math.abs(c)}</b>.<br>Contoh: ${fmt(sub[0])} × ${m} ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${fmt(sub[1])}; ${fmt(sub[1])} × ${m} ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${fmt(sub[2])}.` };
    },
    loncat2() {
      const geoA = chance(0.35);
      const a1 = ri(1, geoA ? 4 : 20), d1 = geoA ? 2 : pick([2, 3, 4, 5, 6, 7]);
      const desc = chance(0.4);
      const d2 = pick([2, 3, 4, 5, 6, 8, 10]) * (desc ? -1 : 1), b1 = desc ? ri(60, 99) : ri(1, 30);
      const s = [];
      for (let i = 0; i < 6; i++) { s.push(geoA ? a1 * 2 ** i : a1 + i * d1); s.push(b1 + i * d2); }
      return { s, show: 9, dua: true, e: sub => {
        const g = sub.filter((_, i) => i % 2 === 0), h = sub.filter((_, i) => i % 2 === 1);
        return `Deret <b>loncat</b> (dua deret bergantian).<br>Suku ke-1, 3, 5, …: ${list(g)} → ${geoA ? "dikali 2" : "selisih " + signed(d1)}.<br>Suku ke-2, 4, 6, …: ${list(h)} → selisih ${signed(d2)}.`; } };
    },
    loncat3() {
      const g = [0, 1, 2].map(() => ({ a: ri(1, 30), d: pick([1, 2, 3, 4, 5, 6, 10]) * (chance(0.3) ? -1 : 1) }));
      g.forEach(x => { if (x.d < 0) x.a = ri(40, 80); });
      const s = [];
      for (let i = 0; i < 4; i++) g.forEach(x => s.push(x.a + i * x.d));
      return { s, show: 9, e: sub => {
        const parts = [0, 1, 2].map(k => sub.filter((_, i) => i % 3 === k));
        return `Deret <b>loncat tiga</b> (tiga deret selang-seling).<br>${parts.map((p, k) => `Kelompok ${k + 1} (suku ke-${k + 1}, ${k + 4}, ${k + 7}, …): ${list(p)} → selisih ${signed(g[k].d)}`).join("<br>")}`; } };
    },
    fibo() {
      const tri = chance(0.25);
      const s = tri ? [ri(1, 3), ri(1, 4), ri(2, 6)] : [ri(1, 7), ri(2, 9)];
      while (s.length < 9) s.push(tri ? s.at(-1) + s.at(-2) + s.at(-3) : s.at(-1) + s.at(-2));
      return { s, show: tri ? 7 : 7, e: sub => tri
        ? `Setiap suku = jumlah <b>tiga</b> suku sebelumnya: ${fmt(sub[0])} + ${fmt(sub[1])} + ${fmt(sub[2])} = ${fmt(sub[3])}, dst.`
        : `Setiap suku = jumlah <b>dua</b> suku sebelumnya (pola Fibonacci): ${fmt(sub[0])} + ${fmt(sub[1])} = ${fmt(sub[2])}, ${fmt(sub[1])} + ${fmt(sub[2])} = ${fmt(sub[3])}, dst.` };
    },
    kuadrat() {
      const n0 = ri(1, 9), st = pick([1, 1, 2]), c = pick([-2, -1, 0, 0, 1, 2, 3]);
      const s = Array.from({ length: 8 }, (_, i) => (n0 + i * st) ** 2 + c);
      const cs = c ? (c > 0 ? ` + ${c}` : ` − ${-c}`) : "";
      return { s, e: sub => `Bilangan kuadrat${c ? (c > 0 ? " ditambah " + c : " dikurangi " + -c) : ""}: ${sub.map((_, i) => `${n0 + i * st}²${cs}`).join(", ")}.` };
    },
    kubik() {
      const n0 = ri(1, 4), c = pick([-1, 0, 0, 1, 2]);
      const s = Array.from({ length: 7 }, (_, i) => (n0 + i) ** 3 + c);
      const cs = c ? (c > 0 ? ` + ${c}` : ` − ${-c}`) : "";
      return { s, show: 5, e: sub => `Bilangan pangkat tiga${c ? (c > 0 ? " ditambah " + c : " dikurangi " + -c) : ""}: ${sub.map((_, i) => `${n0 + i}³${cs}`).join(", ")}.` };
    },
    bergantian() {
      const tipe = pick(["tk", "tk", "tb", "kb"]);
      let ops;
      if (tipe === "tk") { const a = ri(2, 9), b = pick([2, 3]); ops = [[x => x + a, "+" + a], [x => x * b, "×" + b]]; }
      else if (tipe === "tb") { const a = ri(5, 12), b = ri(1, a - 2); ops = [[x => x + a, "+" + a], [x => x - b, "−" + b]]; }
      else { const b = 2, c = ri(1, 5); ops = [[x => x * b, "×" + b], [x => x - c, "−" + c]]; }
      if (chance(0.5)) ops.reverse();
      const len = tipe === "tb" ? 10 : 8;
      const s = [ri(2, 9)];
      for (let i = 0; i < len - 1; i++) s.push(ops[i % 2][0](s[i]));
      if (s.some(x => x <= 0) || s.at(-1) > 3000) throw 0;
      return { s, show: tipe === "tb" ? 8 : 6, dua: true, e: () => `Operasi <b>bergantian</b>: ${ops[0][1]}, ${ops[1][1]}, ${ops[0][1]}, ${ops[1][1]}, …` };
    },
    pengaliNaik() {
      const m0 = pick([1, 2]), a = ri(1, m0 === 1 ? 4 : 3);
      const s = [a];
      for (let i = 0; i < 6; i++) s.push(s[i] * (m0 + i));
      return { s, show: 5, e: sub => `Pengalinya bertambah: ${sub.slice(1).map((_, i) => "×" + (m0 + i)).join(", ")}.` };
    },
    prima() {
      const i0 = ri(0, 2), s = [ri(1, 20)];
      for (let i = 0; i < 8; i++) s.push(s[i] + PRIMES[i0 + i]);
      return { s, e: sub => `Selisihnya bilangan <b>prima</b> berurutan: ${diffs(sub).map(signed).join(", ")}.` };
    },
    selangTambahKali() {
      // pola: +1, ×2, +3, ×4 ... (penambah & pengali naik)
      const s = [ri(1, 6)];
      for (let i = 1; i <= 6; i++) s.push(i % 2 ? s.at(-1) + i : s.at(-1) * i);
      return { s, show: 6, e: sub => `Operasinya naik bergantian: ${sub.slice(1).map((_, i) => ((i + 1) % 2 ? "+" : "×") + (i + 1)).join(", ")}.` };
    },
  };
  const POLA_KEYS = Object.keys(POLA);
  const TANYA = ["Bilangan selanjutnya dari deret berikut adalah …", "Angka yang tepat untuk melanjutkan deret berikut adalah …", "Lanjutan deret bilangan berikut adalah …"];

  R("deret", { nama: "Deret angka", kat: "numerik", grup: "Numerik", desc: "Aritmetika, bertingkat, geometri, loncat, Fibonacci, kuadrat, pola bergantian, prima", gen() {
    if (chance(0.12)) {
      // deret pecahan: pembilang & penyebut punya pola sendiri-sendiri
      const a0 = ri(1, 5), da = ri(1, 3), b0 = a0 + ri(1, 4), geoB = chance(0.35), db = geoB ? 2 : ri(1, 4);
      const num = i => a0 + i * da, den = i => (geoB ? b0 * 2 ** i : b0 + i * db);
      const fr = i => `${num(i)}/${den(i)}`;
      const c = fr(5);
      const op = opts(c, [`${num(5)}/${den(4)}`, `${num(4)}/${den(5)}`, `${num(5) + 1}/${den(5)}`, `${num(5)}/${den(5) + 1}`, `${num(6)}/${den(6)}`, `${den(5)}/${num(5)}`]);
      return { sub: "Deret pecahan", t: `<p>${pick(TANYA)}</p>` + pre([0, 1, 2, 3, 4].map(fr).join(", ") + ", …"), ...op,
        b: `<p>Pisahkan pembilang dan penyebut.</p><p>Pembilang: ${[0, 1, 2, 3, 4].map(num).join(", ")} → selalu ${signed(da)} → berikutnya <b>${num(5)}</b>.</p><p>Penyebut: ${[0, 1, 2, 3, 4].map(den).join(", ")} → ${geoB ? "selalu dikali 2" : "selalu " + signed(db)} → berikutnya <b>${den(5)}</b>.</p>` + ans(c) };
    }
    const nama = pick(POLA_KEYS);
    const p = POLA[nama]();
    const show = p.show || Math.min(7, p.s.length - 2);
    let mode = pick(["next", "next", "next", "missing", "missing"]);
    if (p.dua && chance(0.25) && p.s.length >= show + 2) mode = "dua";
    if (mode === "next") {
      const c = p.s[show], prev = p.s[show - 1], prev2 = p.s[show - 2];
      const naive = prev + (prev - prev2);
      const op = numOpts(c, [naive, c + (c - prev), c - (c - prev) / 2, Math.round(c * 1.1), Math.round(c * 0.9), c + 2, c - 2], { int: true, pos: false });
      return { sub: "Deret angka", t: `<p>${pick(TANYA)}</p>` + pre(list(p.s.slice(0, show)) + ", …"), ...op,
        b: `<p>${p.e(p.s.slice(0, show + 1))}</p>` + ans(fmt(c)) };
    }
    if (mode === "missing") {
      const h = ri(2, show - 2);
      const c = p.s[h];
      const shown = p.s.slice(0, show).map((x, i) => (i === h ? "?" : fmt(x))).join(", ");
      const mid = (p.s[h - 1] + p.s[h + 1]) / 2;
      const op = numOpts(c, [mid, c + 1, c - 1, c + 2, c - 2, c + 4, c - 4], { int: true, pos: false });
      return { sub: "Deret angka", t: `<p>Bilangan yang tepat untuk mengganti tanda tanya pada deret berikut adalah …</p>` + pre(shown), ...op,
        b: `<p>${p.e(p.s.slice(0, show))}</p>` + ans(fmt(c)) };
    }
    // dua suku berikutnya
    const x = p.s[show], y = p.s[show + 1];
    const f = (a, b) => `${fmt(a)}, ${fmt(b)}`;
    const d1 = x - p.s[show - 1] || 1;
    const op = opts(f(x, y), [f(y, x), f(x + 1, y), f(x, y + 1), f(x - 1, y - 1), f(x + d1, y), f(x, y - d1), f(x + 2, y + 2)]);
    return { sub: "Deret angka", t: `<p>Dua bilangan berikutnya dari deret berikut adalah …</p>` + pre(list(p.s.slice(0, show)) + ", …, …"), ...op,
      b: `<p>${p.e(p.s.slice(0, show + 2))}</p>` + ans(f(x, y)) };
  } });

  // ===================================================== DERET HURUF
  const H = n => String.fromCharCode(65 + ((((n - 1) % 26) + 26) % 26));
  const hNum = n => ((((n - 1) % 26) + 26) % 26) + 1;
  R("deretHuruf", { nama: "Deret huruf", kat: "numerik", grup: "Numerik", desc: "Pola huruf, huruf loncat, campuran huruf-angka, kelompok huruf", gen() {
    const tipe = pick(["step", "naik", "loncat", "campur", "kelompok"]);
    const peta = nums => nums.map(n => `${H(n)}=${hNum(n)}`).join(", ");
    const tanya = "Huruf selanjutnya dari deret berikut adalah …";
    if (tipe === "step" || tipe === "naik") {
      const s0 = ri(1, 12), nums = [s0];
      const d = pick([2, 3, 4, 5, 6, -2, -3]), d0 = ri(1, 2);
      for (let i = 0; i < 6; i++) nums.push(nums[i] + (tipe === "step" ? d : d0 + i));
      if (tipe === "step" && d < 0) nums.forEach((_, i) => (nums[i] += 26));
      const c = H(nums[6]);
      const op = opts(c, [H(nums[6] + 1), H(nums[6] - 1), H(nums[6] + 2), H(nums[6] - 2), H(nums[5] + (nums[5] - nums[4]))]);
      return { sub: "Deret huruf", t: `<p>${tanya}</p>` + pre(nums.slice(0, 6).map(H).join(", ") + ", …"), ...op,
        b: `<p>Ubah ke angka: ${peta(nums)}.</p><p>${tipe === "step" ? `Selalu ${signed(d)}.` : `Selisihnya bertambah: ${diffs(nums).map(signed).join(", ")}.`}${nums.some(n => n > 26) ? " Lewat Z kembali ke A (kurangi 26)." : ""}</p>` + ans(c) };
    }
    if (tipe === "loncat") {
      const a = ri(1, 8), da = pick([2, 3, 4]), b = ri(10, 20), db = pick([1, 2, 3, -1, -2]);
      const nums = [];
      for (let i = 0; i < 5; i++) { nums.push(a + i * da); nums.push(b + i * db + 26); }
      const c = H(nums[7]);
      const op = opts(c, [H(nums[7] + 1), H(nums[7] - 1), H(nums[6] + da), H(nums[7] + 2), H(nums[7] - 2)]);
      return { sub: "Deret huruf", t: `<p>${tanya}</p>` + pre(nums.slice(0, 7).map(H).join(", ") + ", …"), ...op,
        b: `<p>Deret loncat. Suku ganjil: ${nums.filter((_, i) => i % 2 === 0).slice(0, 4).map(H).join(", ")} (${signed(da)}). Suku genap: ${nums.filter((_, i) => i % 2).slice(0, 4).map(H).join(", ")} (${signed(db)}).</p><p>Suku ke-8 masuk kelompok genap: ${H(nums[5])} ${signed(db)} = <b>${c}</b>.</p>` };
    }
    if (tipe === "campur") {
      const a = ri(1, 6), d = pick([2, 3, 4]), n0 = ri(1, 5), e = pick([2, 3, 4]);
      const items = [];
      for (let i = 0; i < 4; i++) { items.push(H(a + i * d)); items.push(String(n0 + i * e)); }
      const c = items[6];
      const op = opts(c, [H(a + 3 * d + 1), H(a + 3 * d - 1), H(a + 3 * d + 2), String(n0 + 3 * e), H(a + 2 * d + 1)]);
      return { sub: "Deret huruf", t: `<p>Lanjutan deret berikut adalah …</p>` + pre(items.slice(0, 6).join(", ") + ", …"), ...op,
        b: `<p>Huruf dan angka bergantian. Huruf: ${items.filter((_, i) => i % 2 === 0).join(", ")} → ${signed(d)} (${peta([a, a + d, a + 2 * d, a + 3 * d])}). Angka: ${items.filter((_, i) => i % 2).join(", ")} → ${signed(e)}.</p><p>Suku ke-7 adalah huruf → <b>${c}</b>.</p>` };
    }
    // kelompok tiga huruf
    const st = [ri(1, 3), ri(1, 3), ri(2, 4)], s0 = [ri(1, 5), ri(2, 8), ri(3, 10)];
    const grp = i => s0.map((x, j) => H(x + i * st[j])).join("");
    const c = grp(3);
    const alt = j => s0.map((x, k) => H(x + 3 * st[k] + (k === j ? 1 : 0))).join("");
    const op = opts(c, [alt(0), alt(1), alt(2), s0.map((x, k) => H(x + 3 * st[k] - (k === 1 ? 1 : 0))).join(""), s0.map((x, k) => H(x + 4 * st[k])).join("")]);
    return { sub: "Deret huruf", t: `<p>Kelompok huruf selanjutnya adalah …</p>` + pre([0, 1, 2].map(grp).join(", ") + ", …"), ...op,
      b: `<p>Lihat per posisi. Huruf ke-1 ${signed(st[0])}, huruf ke-2 ${signed(st[1])}, huruf ke-3 ${signed(st[2])} setiap kelompok.</p>` + ans(c) };
  } });

  // ===================================================== BERHITUNG CAMPURAN
  const PCT = [["5%", 1, 20], ["10%", 1, 10], ["12,5%", 1, 8], ["15%", 3, 20], ["20%", 1, 5], ["25%", 1, 4], ["30%", 3, 10], ["37,5%", 3, 8], ["40%", 2, 5], ["45%", 9, 20], ["50%", 1, 2], ["60%", 3, 5], ["75%", 3, 4], ["80%", 4, 5]];
  const FRC = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6], [3, 8], [5, 8], [7, 8], [2, 9], [4, 9], [5, 12], [7, 12]];
  const DEC = [["0,125", 1, 8], ["0,25", 1, 4], ["0,375", 3, 8], ["0,5", 1, 2], ["0,75", 3, 4], ["0,2", 1, 5], ["0,4", 2, 5], ["0,6", 3, 5], ["0,05", 1, 20], ["1,5", 3, 2], ["2,5", 5, 2], ["0,625", 5, 8], ["1,25", 5, 4]];
  const DIV = [["0,25", 1, 4], ["0,125", 1, 8], ["0,5", 1, 2], ["0,2", 1, 5], ["1,5", 3, 2], ["0,75", 3, 4], ["2,5", 5, 2]];
  function term() {
    const t = pick(["pct", "frc", "dec", "div"]);
    if (t === "pct") { const [p, n, d] = pick(PCT); const X = d * ri(2, Math.floor(600 / d)); return { t: `${p} × ${fmt(X)}`, v: (n * X) / d, why: `${p} = ${n}/${d}` }; }
    if (t === "frc") { const [n, d] = pick(FRC); const X = d * ri(2, Math.floor(400 / d)); return { t: `${n}/${d} × ${fmt(X)}`, v: (n * X) / d, why: `${fmt(X)} ÷ ${d} × ${n}` }; }
    if (t === "dec") { const [s, n, d] = pick(DEC); const X = d * ri(2, Math.floor(400 / d)); return { t: `${s} × ${fmt(X)}`, v: (n * X) / d, why: `${s} = ${n}/${d}` }; }
    const [s, n, d] = pick(DIV); const k = ri(3, 40); const X = n * k; return { t: `${fmt(X)} ÷ ${s}`, v: k * d, why: `÷ ${s} = × ${d}/${n}` };
  }
  R("berhitung", { nama: "Berhitung cepat", kat: "numerik", grup: "Numerik", desc: "Operasi campuran persen, pecahan, desimal; trik kuadrat & perkalian; akar & pangkat; taksiran", gen() {
    const tipe = pick(["campur", "campur", "trik", "akar", "taksir", "persenBerapa"]);
    if (tipe === "campur") {
      const ts = [term(), term(), term()];
      const ops = [pick(["+", "−"]), pick(["+", "−"])];
      let v = ts[0].v; ops.forEach((o, i) => (v = o === "+" ? v + ts[i + 1].v : v - ts[i + 1].v));
      if (v <= 0 || !Number.isInteger(v)) throw 0;
      const flip = ops[1] === "+" ? v - 2 * ts[2].v : v + 2 * ts[2].v;
      const op = numOpts(v, [flip, v + 10, v - 10, v + 5, v - 5, v + ts[0].v / 2], { int: true });
      return { sub: "Berhitung (campuran)", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${ts[0].t} ${ops[0]} ${ts[1].t} ${ops[1]} ${ts[2].t}`), ...op,
        b: `<ul>${ts.map(x => `<li>${x.t} = <b>${fmt(x.v)}</b> <span class="muted small">(${x.why})</span></li>`).join("")}</ul><p>${fmt(ts[0].v)} ${ops[0]} ${fmt(ts[1].v)} ${ops[1]} ${fmt(ts[2].v)} = <b>${fmt(v)}</b>.</p><p class="small muted">Trik: ubah persen/desimal ke pecahan dulu, lalu coret.</p>` };
    }
    if (tipe === "trik") {
      const sub = pick(["selisih", "apit", "dekat", "lima", "kali"]);
      let t, v, b;
      if (sub === "selisih") { const s = pick([50, 100, 100, 150, 200]); const a = ri(s / 2 + 3, s - 4), c = s - a; t = `${a}² − ${c}²`; v = a * a - c * c; b = `a² − b² = (a + b)(a − b) = ${a + c} × ${a - c} = <b>${fmt(v)}</b>.`; }
      else if (sub === "apit") { const m = pick([20, 30, 40, 50, 60, 70, 80, 90]), k = ri(1, 4); const x = m + k, y = m - k, z = ri(11, 25); t = `${x} × ${y} + ${z}²`; v = x * y + z * z; b = `${x} × ${y} = (${m} + ${k})(${m} − ${k}) = ${m * m} − ${k * k} = ${fmt(x * y)}; ${z}² = ${z * z}. Total <b>${fmt(v)}</b>.`; }
      else if (sub === "dekat") { const up = chance(0.4); const a = up ? ri(101, 109) : ri(88, 99), c = up ? ri(101, 109) : ri(88, 99); t = `${a} × ${c}`; v = a * c; const da = a - 100, dc = c - 100; b = `Dekat 100: (${a} ${dc >= 0 ? "+" : "−"} ${Math.abs(dc)}) × 100 + (${da}) × (${dc}) = ${fmt((a + dc) * 100)} + ${fmt(da * dc)} = <b>${fmt(v)}</b>.`; }
      else if (sub === "lima") { const a = ri(1, 9), c = ri(1, 9); if (a === c) throw 0; const x = 10 * a + 5, y = 10 * c + 5; t = `${x}² + ${y}²`; v = x * x + y * y; b = `Kuadrat akhiran 5: ${x}² → ${a}×${a + 1} = ${a * (a + 1)}, tempel 25 → ${x * x}. ${y}² → ${c}×${c + 1} = ${c * (c + 1)} → ${y * y}. Jumlah <b>${fmt(v)}</b>.`; }
      else { const a = ri(2, 24) * 4, c = ri(12, 60); t = `${a} × 125 + ${c} × 25`; v = a * 125 + c * 25; b = `${a} × 125 = ${a} × 1000 ÷ 8 = ${fmt(a * 125)}; ${c} × 25 = ${c} × 100 ÷ 4 = ${fmt(c * 25)}. Total <b>${fmt(v)}</b>.`; }
      const op = numOpts(v, [v + 100, v - 100, v + 10, v - 10, v + 4, v - 4, v + 1000], { int: true });
      return { sub: "Berhitung (trik)", t: `<p>Hasil dari ${t} adalah …</p>`, ...op, b: `<p>${b}</p>` };
    }
    if (tipe === "akar") {
      const a = ri(11, 30), c = ri(2, 9), d = ri(5, 15), e = ri(2, 6);
      const v = a + c * d * d - e;
      const t = `√${fmt(a * a)} + ${c} × ${d}² − ∛${e ** 3}`;
      const op = numOpts(v, [a + (c * d) ** 2 - e, v + 2 * e, v + 10, v - 10, v + a], { int: true });
      return { sub: "Berhitung (akar & pangkat)", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(t), ...op,
        b: `<p>√${fmt(a * a)} = ${a} · ${d}² = ${d * d} → ${c} × ${d * d} = ${c * d * d} · ∛${e ** 3} = ${e}.</p><p>${a} + ${c * d * d} − ${e} = <b>${fmt(v)}</b>. (Kali dikerjakan sebelum tambah/kurang.)</p>` };
    }
    if (tipe === "taksir") {
      const [p, n, dd] = pick(PCT.filter(x => [10, 20, 25, 50].includes(Math.round((x[1] / x[2]) * 100))));
      const B = dd * ri(10, 60) * 10, C = ri(11, 49), D = ri(11, 39) * 10;
      const pv = Math.round((n / dd) * 100);
      const bp = (pv - 0.2).toFixed(1).replace(".", ","), Bb = B + ri(1, 4), Cc = (C - 0.03).toFixed(2).replace(".", ","), Dd = (D + 0.4).toFixed(1).replace(".", ",");
      const exact = ((pv - 0.2) / 100) * Bb + (C - 0.03) * (D + 0.4);
      const nice = (n / dd) * B + C * D;
      const step = Math.max(50, Math.round(nice * 0.12 / 50) * 50);
      if (Math.abs(exact - nice) > step / 3) throw 0;
      const op = numOpts(nice, [nice - 2 * step, nice - step, nice + step, nice + 2 * step], { int: true, noFill: true });
      return { sub: "Berhitung (taksiran)", t: `<p>Nilai yang paling mendekati hasil operasi berikut adalah …</p>` + pre(`${bp}% × ${fmt(Bb)} + ${Cc} × ${Dd}`), ...op,
        b: `<p>Bulatkan: ${bp}% ≈ ${p}, ${fmt(Bb)} ≈ ${fmt(B)}, ${Cc} ≈ ${C}, ${Dd} ≈ ${D}.</p><p>${p} × ${fmt(B)} + ${C} × ${D} = ${fmt((n / dd) * B)} + ${fmt(C * D)} = <b>${fmt(nice)}</b> (nilai sebenarnya ±${fmt(Math.round(exact))}).</p><p class="small muted">Soal "paling mendekati" = jangan hitung persis, bulatkan dulu.</p>` };
    }
    // persenBerapa: a adalah berapa persen dari b
    const [p, n, d] = pick(PCT);
    const B = d * ri(3, Math.floor(900 / d));
    const A = (n * B) / d;
    const pv = (n / d) * 100;
    const op = numOpts(pv, [pv + 5, pv - 5, pv * 2, pv / 2, pv + 10, pv - 2.5].filter(x => x < 100), { fmt: x => fmt(x) + "%" });
    return { sub: "Berhitung (persen)", t: `<p>${fmt(A)} adalah berapa persen dari ${fmt(B)}?</p>`, ...op,
      b: `<p>${fmt(A)} ÷ ${fmt(B)} = ${n}/${d} = <b>${p}</b>.</p><p class="small muted">Sederhanakan pecahannya dulu, lalu cocokkan dengan hafalan pecahan ↔ persen.</p>` };
  } });

  // ===================================================== PECAHAN & DESIMAL
  R("pecahan", { nama: "Pecahan & desimal", kat: "numerik", grup: "Numerik", desc: "Operasi pecahan (KPK penyebut), desimal kali-bagi, persen dari pecahan", gen() {
    const tipe = pick(["frac", "frac", "dec", "dec", "pctfrac"]);
    if (tipe === "frac") {
      const den = [2, 3, 4, 5, 6, 8, 9, 10, 12];
      const fs = [0, 1, 2].map(() => { const d = pick(den); let n = ri(1, d - 1); while (gcd(n, d) !== 1) n = ri(1, d - 1); if (chance(0.25)) n += d; return Fr.of(n, d); });
      const ops = [pick(["+", "−"]), pick(["+", "−"])];
      let v = fs[0]; ops.forEach((o, i) => (v = o === "+" ? Fr.add(v, fs[i + 1]) : Fr.sub(v, fs[i + 1])));
      if (v.n <= 0) throw 0;
      const l = [fs[0].d, fs[1].d, fs[2].d].reduce(lcm);
      const unit = Fr.of(1, l);
      const wrong = Fr.of(Math.abs(fs[0].n + fs[1].n - fs[2].n) || 1, fs[0].d + fs[1].d + fs[2].d);
      const flip = ops[1] === "+" ? Fr.sub(v, Fr.mul(fs[2], Fr.of(2))) : Fr.add(v, Fr.mul(fs[2], Fr.of(2)));
      const op = frOpts(v, [Fr.add(v, unit), Fr.sub(v, unit), flip, wrong, Fr.add(v, Fr.of(1)), Fr.add(v, Fr.of(2, l))]);
      const s = x => Fr.str(x, false);
      return { sub: "Pecahan", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${s(fs[0])} ${ops[0]} ${s(fs[1])} ${ops[1]} ${s(fs[2])}`), ...op,
        b: `<p>KPK penyebut ${fs[0].d}, ${fs[1].d}, ${fs[2].d} = <b>${l}</b>.</p><p>${fs.map(f => `${f.n * (l / f.d)}/${l}`).reduce((acc, x, i) => (i ? acc + " " + ops[i - 1] + " " + x : x), "")} = ${v.n * (l / v.d)}/${l}${v.d === l ? "" : ""} → <b>${Fr.str(v)}</b>${v.d !== l ? " (disederhanakan)" : ""}.</p>` };
    }
    if (tipe === "dec") {
      const dec = s => Fr.of(Math.round(parseFloat(s.replace(",", ".")) * 1000), 1000);
      const A = pick(["0,25", "0,4", "0,5", "0,75", "1,2", "1,5", "2,5", "0,15", "0,35", "0,8", "0,12"]);
      const Bv = pick(["0,4", "0,8", "1,2", "1,6", "2,4", "3,2", "0,6", "12", "16", "24", "0,5"]);
      const dv = pick(["0,2", "0,25", "0,4", "0,5", "0,12", "0,15", "1,2", "0,3", "0,04"]);
      const q = pick(["2", "3", "4", "5", "6", "8", "12", "15", "20", "1,5", "2,5"]);
      const dividend = Fr.mul(dec(dv), dec(q));
      const v = Fr.add(Fr.mul(dec(A), dec(Bv)), dec(q));
      const vv = Fr.val(v);
      const op = numOpts(vv, [vv * 10, vv / 10, vv + 0.1, vv - 0.1, vv + 1, vv - 1, vv + 0.5], { pos: true });
      return { sub: "Desimal", t: `<p>Hasil dari operasi berikut adalah …</p>` + pre(`${A} × ${Bv} + ${Fr.dec(dividend)} ÷ ${dv}`), ...op,
        b: `<p>${A} × ${Bv} = ${Fr.dec(Fr.mul(dec(A), dec(Bv)))}.</p><p>${Fr.dec(dividend)} ÷ ${dv} = ${q} <span class="muted small">(geser koma: kalikan pembilang & penyebut dengan 10 atau 100 sampai pembagi bulat)</span>.</p><p>${Fr.dec(Fr.mul(dec(A), dec(Bv)))} + ${q} = <b>${Fr.dec(v)}</b>.</p>` };
    }
    // persen dari pecahan dari bilangan
    const [p, n, d] = pick(PCT);
    const [fn, fd] = pick(FRC);
    const X = (d * fd) / gcd(d * fd, fn * n) * ri(1, 6) * (chance(0.5) ? 2 : 1);
    const v = (X * fn * n) / (fd * d);
    if (!Number.isInteger(v) || X > 2000 || !Number.isInteger((X * fn) / fd)) throw 0;
    const mid = (X * fn) / fd;
    const op = numOpts(v, [v * 2, v / 2, mid, v + 10, v - 10, (X * n) / d], { int: true });
    return { sub: "Persen & pecahan", t: `<p>${p} dari ${fn}/${fd} dari ${fmt(X)} adalah …</p>`, ...op,
      b: `<p>${fn}/${fd} × ${fmt(X)} = ${fmt(mid)}.</p><p>${p} × ${fmt(mid)} = ${n}/${d} × ${fmt(mid)} = <b>${fmt(v)}</b>.</p>` };
  } });

  // ===================================================== PERBANDINGAN KUANTITATIF
  const POLY = (b, c) => { let s = "x²"; if (b) s += (b > 0 ? " + " : " − ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x"; if (c) s += (c > 0 ? " + " : " − ") + Math.abs(c); return s + " = 0"; };
  R("pk", { nama: "Perbandingan kuantitatif", kat: "numerik", grup: "Numerik", desc: "Bandingkan P dan Q: persen, pecahan, pangkat, variabel, persamaan, rata-rata/median", gen() {
    const tipe = pick(["persen", "pecahan", "pangkat", "kuadrat", "interval", "spl", "statistik", "waktu"]);
    const K = (P, Q) => (Math.abs(P - Q) < 1e-9 ? "C" : P > Q ? "A" : "B");
    if (tipe === "persen") {
      const L1 = [12, 15, 16, 18, 24, 25, 35, 40, 45, 48, 60, 64, 75];
      const a = pick(L1); let b = pick(L1); if (a === b) b = a + 5;
      const eq = chance(0.55), dlt = eq ? 0 : pick([-5, -2, -1, 1, 2, 5]);
      const P = (a * b) / 100, Q = ((b + dlt) * a) / 100;
      return { sub: "Perbandingan kuantitatif", ...pk(K(P, Q), `<p>P = ${a}% dari ${b}<br>Q = ${b + dlt}% dari ${a}</p>`,
        `<p>Ingat: a% dari b = b% dari a.</p><p>P = ${fmt(P)}; Q = ${fmt(Q)} → <b>${K(P, Q) === "C" ? "P = Q" : K(P, Q) === "A" ? "P &gt; Q" : "P &lt; Q"}</b>.</p>`) };
    }
    if (tipe === "pecahan") {
      let a, b, c, d;
      do { b = ri(4, 15); d = ri(4, 15); a = ri(Math.ceil(b / 2), b - 1); c = ri(Math.ceil(d / 2), d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c || Math.abs(a / b - c / d) > 0.06);
      const k = a * d > b * c ? "A" : "B";
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>P = ${a}/${b}<br>Q = ${c}/${d}</p>`,
        `<p>Kali silang: ${a} × ${d} = ${a * d} dan ${c} × ${b} = ${c * b}.</p><p>${a * d} ${k === "A" ? "&gt;" : "&lt;"} ${c * b} → <b>P ${k === "A" ? "&gt;" : "&lt;"} Q</b>.</p>`) };
    }
    if (tipe === "pangkat") {
      const cand = [];
      for (const x of [2, 3, 4, 5, 6, 7, 8, 9, 10]) for (let e = 2; e <= 10; e++) { const v = x ** e; if (v >= 30 && v <= 70000) cand.push([x, e, v]); }
      const p1 = pick(cand);
      const near = cand.filter(c => c[0] !== p1[0] && c[2] / p1[2] >= 0.8 && c[2] / p1[2] <= 1.25);
      if (!near.length) throw 0;
      const p2 = pick(near);
      const k = K(p1[2], p2[2]);
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>P = ${sup(p1[0], p1[1])}<br>Q = ${sup(p2[0], p2[1])}</p>`,
        `<p>P = ${fmt(p1[2])}; Q = ${fmt(p2[2])} → <b>${k === "C" ? "P = Q" : k === "A" ? "P &gt; Q" : "P &lt; Q"}</b>.</p><p class="small muted">Trik: samakan basis bila bisa (mis. 4 = 2², 8 = 2³, 9 = 3²).</p>`) };
    }
    if (tipe === "kuadrat") {
      if (chance(0.4)) {
        const k0 = ri(2, 15), cond = pick(["", "", "x &gt; 0", "x &lt; 0"]);
        const k = cond === "" ? "D" : cond === "x &gt; 0" ? "C" : "B";
        return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>x² = ${k0 * k0}${cond ? ", " + cond : ""}<br>P = x<br>Q = ${k0}</p>`,
          `<p>x² = ${k0 * k0} → x = ${k0} atau x = −${k0}.</p><p>${cond === "" ? `Tanpa syarat, P bisa sama dengan Q (x = ${k0}) atau lebih kecil (x = −${k0}) → <b>tidak dapat ditentukan</b>.` : cond === "x &gt; 0" ? `Karena x &gt; 0, x = ${k0} → <b>P = Q</b>.` : `Karena x &lt; 0, x = −${k0} → <b>P &lt; Q</b>.`}</p>`) };
      }
      let p = ri(-5, 8), q = ri(-5, 9); if (p === q) q = p + ri(1, 4); if (p > q) [p, q] = [q, p];
      const pos = pick(["bawah", "atas", "antara", "akar"]);
      const c = pos === "bawah" ? p - ri(1, 3) : pos === "atas" ? q + ri(1, 3) : pos === "antara" ? (q - p >= 2 ? ri(p + 1, q - 1) : p) : pick([p, q]);
      const k = pos === "bawah" ? "A" : pos === "atas" ? "B" : "D";
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>${POLY(-(p + q), p * q)}<br>P = x<br>Q = ${fmt(c)}</p>`,
        `<p>Faktorkan: (x ${p >= 0 ? "−" : "+"} ${Math.abs(p)})(x ${q >= 0 ? "−" : "+"} ${Math.abs(q)}) = 0 → x = ${fmt(p)} atau x = ${fmt(q)}.</p><p>${k === "A" ? `Kedua nilai x lebih besar dari ${fmt(c)} → <b>P &gt; Q</b>.` : k === "B" ? `Kedua nilai x lebih kecil dari ${fmt(c)} → <b>P &lt; Q</b>.` : `Satu nilai x tidak lebih besar dan yang lain tidak lebih kecil dari ${fmt(c)} → <b>tidak dapat ditentukan</b>.`}</p>`) };
    }
    if (tipe === "interval") {
      const T = [
        ["0 &lt; x &lt; 1", "x²", "x", "B", "Contoh x = 0,5: x² = 0,25 &lt; 0,5. Bilangan antara 0 dan 1 jika dikuadratkan makin kecil."],
        ["0 &lt; x &lt; 1", "1/x", "x", "A", "Contoh x = 0,5: 1/x = 2 &gt; 0,5."],
        ["0 &lt; x &lt; 1", "√x", "x", "A", "Contoh x = 0,25: √x = 0,5 &gt; 0,25."],
        ["x &gt; 1", "x²", "x", "A", "Contoh x = 2: x² = 4 &gt; 2."],
        ["x &gt; 1", "1/x", "x", "B", "Contoh x = 2: 1/x = 0,5 &lt; 2."],
        ["x bilangan real", "x²", "x", "D", "x = 2 → x² &gt; x; x = 0,5 → x² &lt; x; x = 1 → sama. Hasil berubah-ubah."],
        ["x &lt; 0", "x³", "x²", "B", "x negatif → x³ negatif, x² positif."],
        ["x &lt; −1", "x²", "−x", "A", "Contoh x = −2: x² = 4 &gt; −x = 2."],
        ["x bilangan bulat", "2x", "x + 2", "D", "x = 3 → 6 &gt; 5; x = 1 → 2 &lt; 3; x = 2 → sama."],
      ];
      const [cond, P, Q, k, why] = pick(T);
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>Jika ${cond}:<br>P = ${P}<br>Q = ${Q}</p>`,
        `<p>Uji dengan angka: ${why}</p><p>Jawaban: <b>${["P &gt; Q", "P &lt; Q", "P = Q", "tidak dapat ditentukan"][["A", "B", "C", "D"].indexOf(k)]}</b>.</p>`) };
    }
    if (tipe === "spl") {
      const x = ri(1, 15), y = chance(0.2) ? x : ri(1, 15);
      const a1 = ri(1, 4), b1 = ri(1, 4), a2 = ri(1, 4), b2 = ri(1, 4);
      if (a1 * -b2 - b1 * a2 === 0) throw 0;
      const c1 = a1 * x + b1 * y, c2 = a2 * x - b2 * y;
      const t1 = `${a1 === 1 ? "" : a1}x + ${b1 === 1 ? "" : b1}y = ${c1}`, t2 = `${a2 === 1 ? "" : a2}x − ${b2 === 1 ? "" : b2}y = ${fmt(c2)}`;
      const k = K(x, y);
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>${t1}<br>${t2}<br>P = x<br>Q = y</p>`,
        `<p>Selesaikan dengan eliminasi/substitusi: x = ${x}, y = ${y}. (Cek: ${a1}·${x} + ${b1}·${y} = ${c1} ✓)</p><p>Jadi <b>${k === "C" ? "P = Q" : k === "A" ? "P &gt; Q" : "P &lt; Q"}</b>.</p>`) };
    }
    if (tipe === "statistik") {
      const arr = Array.from({ length: 5 }, () => ri(2, 20));
      const srt = arr.slice().sort((a, b) => a - b);
      const mean = arr.reduce((a, b) => a + b, 0) / 5, med = srt[2];
      const k = K(mean, med);
      return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>Data: ${arr.join(", ")}<br>P = rata-rata data<br>Q = median data</p>`,
        `<p>Rata-rata = ${arr.reduce((a, b) => a + b, 0)} ÷ 5 = ${fmt(mean)}.</p><p>Urutkan: ${srt.join(", ")} → median (data tengah) = ${med}.</p><p>Jadi <b>${k === "C" ? "P = Q" : k === "A" ? "P &gt; Q" : "P &lt; Q"}</b>.</p>`) };
    }
    // waktu tempuh
    const v1 = pick([40, 45, 50, 60, 72, 80]), v2 = pick([30, 40, 48, 54, 60, 75]);
    const t1 = pick([30, 45, 60, 75, 90, 120]), t2 = pick([30, 40, 45, 60, 80, 90, 100]);
    const d1 = (v1 * t1) / 60, d2 = (v2 * t2) / 60;
    if (!Number.isInteger(d1) || !Number.isInteger(d2)) throw 0;
    const k = K(t1, t2);
    return { sub: "Perbandingan kuantitatif", ...pk(k, `<p>P = waktu (menit) untuk menempuh ${d1} km dengan kecepatan ${v1} km/jam<br>Q = waktu (menit) untuk menempuh ${d2} km dengan kecepatan ${v2} km/jam</p>`,
      `<p>P = ${d1}/${v1} jam = ${t1} menit. Q = ${d2}/${v2} jam = ${t2} menit.</p><p>Jadi <b>${k === "C" ? "P = Q" : k === "A" ? "P &gt; Q" : "P &lt; Q"}</b>.</p>`) };
  } });

  // ===================================================== ALJABAR (persamaan linear & non-linear)
  R("aljabar", { nama: "Persamaan linear & non-linear", kat: "numerik", grup: "Numerik", desc: "Persamaan linear, SPLDV, kuadrat, eksponen, fungsi, pertidaksamaan, perbandingan", gen() {
    const tipe = pick(["linear", "spldv", "spldv", "kuadrat", "eksponen", "fungsi", "pertidaksamaan", "rasio"]);
    const co = (a, v) => (a === 1 ? v : a === -1 ? "−" + v : fmt(a) + v);
    const side = (a, b) => co(a, "x") + (b ? (b > 0 ? " + " : " − ") + fmt(Math.abs(b)) : "");
    if (tipe === "linear") {
      const x = ri(-8, 15) || 3, a = ri(3, 9), c = ri(1, a - 1), b = ri(-15, 15);
      const d = (a - c) * x + b;
      const e = ri(2, 6), f = ri(-9, 9);
      const v = e * x + f;
      const op = numOpts(v, [e * (x + 1) + f, e * (x - 1) + f, e * x - f, x, -e * x + f, v + e], { int: true, pos: false });
      return { sub: "Persamaan linear", t: `<p>Jika ${side(a, b)} = ${side(c, d)}, maka nilai ${side(e, f)} adalah …</p>`, ...op,
        b: `<p>${co(a, "x")} − ${co(c, "x")} = ${fmt(d)} ${b >= 0 ? "−" : "+"} ${fmt(Math.abs(b))} → ${a - c === 1 ? `x = ${fmt(x)}` : `${co(a - c, "x")} = ${fmt(d - b)} → x = ${fmt(x)}`}.</p><p>${e}·(${fmt(x)}) ${f >= 0 ? "+" : "−"} ${Math.abs(f)} = <b>${fmt(v)}</b>.</p>` };
    }
    if (tipe === "spldv") {
      const x = ri(-3, 12), y = ri(-3, 12);
      const a1 = ri(1, 5), b1 = ri(1, 5) * (chance(0.4) ? -1 : 1), a2 = ri(1, 5), b2 = ri(1, 5) * (chance(0.5) ? -1 : 1);
      if (a1 * b2 - a2 * b1 === 0) throw 0;
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      const eq = (a, b, c) => `${co(a, "x")} ${b > 0 ? "+" : "−"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y = ${fmt(c)}`;
      const asks = [["x + y", x + y], ["x − y", x - y], ["xy", x * y], ["2x + y", 2 * x + y], ["x + 2y", x + 2 * y]];
      const [aTxt, v] = pick(asks);
      const op = numOpts(v, asks.map(z => z[1]).concat([v + 1, v - 1, v + 2]), { int: true, pos: false });
      return { sub: "Sistem persamaan linear (SPLDV)", t: `<p>Diketahui:</p>${pre(eq(a1, b1, c1) + "\n" + eq(a2, b2, c2))}<p>Nilai ${aTxt} adalah …</p>`, ...op,
        b: `<p>Eliminasi/substitusi menghasilkan <b>x = ${fmt(x)}</b> dan <b>y = ${fmt(y)}</b>.</p><p>Cek persamaan 1: ${a1}(${fmt(x)}) ${b1 > 0 ? "+" : "−"} ${Math.abs(b1)}(${fmt(y)}) = ${fmt(c1)} ✓</p><p>${aTxt} = <b>${fmt(v)}</b>.</p><p class="small muted">Trik cepat: masukkan opsi atau coba jumlahkan/kurangkan kedua persamaan, sering langsung keluar x + y.</p>` };
    }
    if (tipe === "kuadrat") {
      let p = ri(-6, 9), q = ri(-6, 9); if (p === q) q = p + ri(1, 3);
      const B = -(p + q), C = p * q;
      const pr = (u, w) => { const [s1, s2] = [u, w].sort((a, b) => a - b); return `x = ${fmt(s1)} atau x = ${fmt(s2)}`; };
      if (chance(0.6)) {
        const op = opts(pr(p, q), [pr(-p, -q), pr(p, -q), pr(-p, q), pr(p + 1, q - 1), pr(C, 1), pr(p, q + 1)]);
        return { sub: "Persamaan kuadrat", t: `<p>Penyelesaian dari ${POLY(B, C)} adalah …</p>`, ...op,
          b: `<p>Cari dua bilangan yang dikali = ${fmt(C)} dan dijumlah = ${fmt(-B)}: yaitu ${fmt(p)} dan ${fmt(q)}.</p><p>(x ${p >= 0 ? "−" : "+"} ${Math.abs(p)})(x ${q >= 0 ? "−" : "+"} ${Math.abs(q)}) = 0 → <b>${pr(p, q)}</b>.</p><p class="small muted">Trik: masukkan opsi ke persamaan, cari yang hasilnya 0.</p>` };
      }
      const v = p * p + q * q;
      const op = numOpts(v, [(p + q) ** 2, v + 2 * p * q, v - 2, v + 4, p * q * 2], { int: true });
      return { sub: "Persamaan kuadrat", t: `<p>Jika x₁ dan x₂ adalah akar-akar ${POLY(B, C)}, nilai x₁² + x₂² adalah …</p>`, ...op,
        b: `<p>Akarnya ${fmt(p)} dan ${fmt(q)} (atau pakai rumus x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = (${fmt(p + q)})² − 2(${fmt(p * q)})).</p><p>(${fmt(p)})² + (${fmt(q)})² = ${p * p} + ${q * q} = <b>${fmt(v)}</b>.</p>` };
    }
    if (tipe === "eksponen") {
      if (chance(0.5)) {
        const b = pick([2, 2, 3, 5]), maxE = { 2: 10, 3: 6, 5: 4 }[b];
        const m = ri(1, 3), x = ri(1, 4), c = ri(-3, 3), e = m * x + c;
        if (e < 1 || e > maxE) throw 0;
        const ex = `${m === 1 ? "" : m}x${c ? (c > 0 ? " + " + c : " − " + -c) : ""}`;
        const op = numOpts(x, [x + 1, x - 1, x + 2, e, -x], { int: true, pos: false });
        return { sub: "Persamaan eksponen", t: `<p>Nilai x yang memenuhi ${b}<sup>${ex}</sup> = ${fmt(b ** e)} adalah …</p>`, ...op,
          b: `<p>${fmt(b ** e)} = ${sup(b, e)}. Samakan pangkat: ${ex} = ${e} → x = <b>${x}</b>.</p>` };
      }
      const bases = [[2, 1], [4, 2], [8, 3]];
      const [B1, p1] = pick(bases), [B2, p2] = pick(bases.filter(z => z[1] !== p1));
      let found = null;
      for (let t = 0; t < 40 && !found; t++) { const x = ri(1, 8), c1 = ri(-3, 3); const num = p1 * (x + c1) - p2 * x; if (num % p2 === 0) found = { x, c1, c2: num / p2 }; }
      if (!found) throw 0;
      const { x, c1, c2 } = found;
      const ex = c => `x${c ? (c > 0 ? " + " + c : " − " + -c) : ""}`;
      const op = numOpts(x, [x + 1, x - 1, x + 2, x * 2, -x], { int: true, pos: false });
      return { sub: "Persamaan eksponen", t: `<p>Nilai x yang memenuhi ${B1}<sup>${ex(c1)}</sup> = ${B2}<sup>${ex(c2)}</sup> adalah …</p>`, ...op,
        b: `<p>Samakan basis jadi 2: ${B1} = 2<sup>${p1}</sup>, ${B2} = 2<sup>${p2}</sup>.</p><p>${p1}(${ex(c1)}) = ${p2}(${ex(c2)}) → x = <b>${x}</b>.</p>` };
    }
    if (tipe === "fungsi") {
      const a = ri(2, 6) * (chance(0.2) ? -1 : 1), b = ri(-9, 9), m = ri(-3, 6), n = ri(-3, 6);
      const f = x => a * x + b;
      const comp = chance(0.5);
      const v = comp ? f(f(m)) : f(m) + f(n);
      const ft = `f(x) = ${side(a, b)}`;
      const op = numOpts(v, [v + a, v - a, v + b, v - b, f(m) * 2, v + 1], { int: true, pos: false });
      return { sub: "Fungsi", t: `<p>Diketahui ${ft}. Nilai ${comp ? `f(f(${fmt(m)}))` : `f(${fmt(m)}) + f(${fmt(n)})`} adalah …</p>`, ...op,
        b: comp ? `<p>f(${fmt(m)}) = ${fmt(a)}·(${fmt(m)}) ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${fmt(f(m))}.</p><p>f(${fmt(f(m))}) = ${fmt(a)}·(${fmt(f(m))}) ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = <b>${fmt(v)}</b>.</p>`
          : `<p>f(${fmt(m)}) = ${fmt(a)}·(${fmt(m)}) ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${fmt(f(m))}; f(${fmt(n)}) = ${fmt(f(n))}. Jumlah = <b>${fmt(v)}</b>.</p>` };
    }
    if (tipe === "pertidaksamaan") {
      const r = ri(-8, 9), a = ri(2, 7), c = ri(2, 7);
      if (a === c) throw 0;
      const b = ri(-12, 12), d = (a - c) * r + b;
      const flip = a < c;
      const right = `x ${flip ? "&lt;" : "&gt;"} ${fmt(r)}`;
      const op = opts(right, [`x ${flip ? "&gt;" : "&lt;"} ${fmt(r)}`, `x ${flip ? "&lt;" : "&gt;"} ${fmt(-r || 1)}`, `x ${flip ? "&gt;" : "&lt;"} ${fmt(-r || 1)}`, `x ${flip ? "&lt;" : "&gt;"} ${fmt(r + 2)}`, `x ${flip ? "&lt;" : "&gt;"} ${fmt(r - 2)}`]);
      return { sub: "Pertidaksamaan linear", t: `<p>Himpunan penyelesaian dari ${side(a, b)} &gt; ${side(c, d)} adalah …</p>`, ...op,
        b: `<p>${co(a, "x")} − ${co(c, "x")} &gt; ${fmt(d)} ${b >= 0 ? "−" : "+"} ${Math.abs(b)} → ${co(a - c, "x")} &gt; ${fmt(d - b)}.</p><p>${flip ? `Bagi dengan ${a - c} (negatif) → <b>tanda dibalik</b>: ` : ""}<b>${right}</b>.</p>` };
    }
    // rasio
    const a = ri(1, 7), b = ri(2, 9); if (a === b || gcd(a, b) !== 1) throw 0;
    const k = ri(2, 12), x = a * k, y = b * k;
    const sum = chance(0.5);
    const v = pick([x, y]);
    const op = numOpts(v, [x, y, x + y, Math.abs(y - x), v + k, v - k], { int: true });
    return { sub: "Perbandingan (rasio)", t: `<p>Jika x : y = ${a} : ${b} dan ${sum ? `x + y = ${x + y}` : `${y > x ? "y − x" : "x − y"} = ${Math.abs(y - x)}`}, maka nilai ${v === x ? "x" : "y"} adalah …</p>`, ...op,
      b: `<p>1 bagian = ${sum ? `${x + y} ÷ (${a} + ${b})` : `${Math.abs(y - x)} ÷ ${Math.abs(b - a)}`} = ${k}.</p><p>${v === x ? `x = ${a} × ${k}` : `y = ${b} × ${k}`} = <b>${v}</b>.</p>` };
  } });

  // ===================================================== SOAL CERITA
  const NAMA = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fani", "Gilang", "Hana", "Irfan", "Joko", "Rina", "Sari"];
  const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  R("cerita", { nama: "Soal cerita", kat: "numerik", grup: "Numerik", desc: "Kecepatan, pekerjaan, untung-rugi & diskon, rata-rata, KPK/FPB, umur, bunga, himpunan, perbandingan", gen() {
    const tipe = pick(["papasan", "susul", "rataKec", "kerja", "kerjaTambah", "diskon", "untung", "rata", "kpk", "fpb", "umur", "bunga", "himpunan", "bandingUang"]);
    const [A, B, C3] = shuffle(NAMA);
    if (tipe === "papasan") {
      for (let t = 0; t < 60; t++) {
        const v1 = ri(6, 16) * 5, v2 = ri(6, 16) * 5, delay = pick([0, 0, 15, 30, 60]), T = pick([60, 72, 80, 90, 96, 100, 105, 120, 135, 144, 150, 180]);
        const D = (v1 * (delay + T)) / 60 + (v2 * T) / 60;
        if (!Number.isInteger(D)) continue;
        const st = ri(24, 36) * 15, meet = st + delay + T;
        const naive = st + (D / (v1 + v2)) * 60;
        const cands = [meet + 12, meet - 12, meet + 30, meet - 30, meet + 18, Math.round(naive)].map(clock);
        const op = opts(clock(meet), cands);
        return { sub: "Soal cerita (kecepatan)", t: `<p>Jarak kota P dan Q adalah ${D} km. ${A} berangkat dari P menuju Q pukul ${clock(st)} dengan kecepatan ${v1} km/jam. ${B} berangkat dari Q menuju P pukul ${clock(st + delay)} dengan kecepatan ${v2} km/jam. Mereka akan berpapasan pada pukul …</p>`, ...op,
          b: `${delay ? `<p>Sampai ${clock(st + delay)}, ${A} sudah menempuh ${v1} × ${delay}/60 = ${fmt((v1 * delay) / 60)} km → sisa jarak ${fmt(D - (v1 * delay) / 60)} km.</p>` : ""}<p>Waktu berpapasan = sisa jarak ÷ (v₁ + v₂) = ${fmt(D - (v1 * delay) / 60)} ÷ ${v1 + v2} = ${fmt(T / 60)} jam = ${T} menit.</p><p>${clock(st + delay)} + ${T} menit = <b>${clock(meet)}</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "susul") {
      for (let t = 0; t < 60; t++) {
        const v1 = ri(6, 12) * 5, v2 = v1 + ri(1, 6) * 5, delay = pick([30, 45, 60, 90, 120]);
        const T = (v1 * delay) / (v2 - v1);
        if (!Number.isInteger(T) || T > 300 || T < 20) continue;
        const st = ri(24, 36) * 15;
        const op = opts(clock(st + delay + T), [clock(st + T), clock(st + delay + T + 15), clock(st + delay + T - 15), clock(st + delay + 2 * T), clock(st + delay + T + 30)]);
        return { sub: "Soal cerita (kecepatan)", t: `<p>${A} berangkat dari kantor pukul ${clock(st)} dengan kecepatan ${v1} km/jam. ${B} menyusul dari tempat yang sama pukul ${clock(st + delay)} dengan kecepatan ${v2} km/jam melalui jalan yang sama. ${B} akan menyusul ${A} pada pukul …</p>`, ...op,
          b: `<p>Jarak ${A} saat ${B} berangkat = ${v1} × ${delay}/60 = ${fmt((v1 * delay) / 60)} km.</p><p>Waktu menyusul = jarak ÷ (v₂ − v₁) = ${fmt((v1 * delay) / 60)} ÷ ${v2 - v1} = ${T} menit.</p><p>${clock(st + delay)} + ${T} menit = <b>${clock(st + delay + T)}</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "rataKec") {
      const [v1, v2, av] = pick([[40, 60, 48], [30, 60, 40], [60, 90, 72], [20, 30, 24], [45, 90, 60], [40, 120, 60], [36, 45, 40], [24, 40, 30], [60, 40, 48], [50, 75, 60]]);
      const op = numOpts(av, [(v1 + v2) / 2, av + 2, av - 2, av + 5, Math.max(v1, v2) - 5], { int: true });
      return { sub: "Soal cerita (kecepatan)", t: `<p>${A} pergi ke kantor dengan kecepatan rata-rata ${v1} km/jam dan pulang melalui jalan yang sama dengan kecepatan rata-rata ${v2} km/jam. Kecepatan rata-rata ${A} untuk perjalanan pergi-pulang adalah … km/jam.</p>`, ...op,
        b: `<p>Jarak sama → rumus <b>2v₁v₂ ÷ (v₁ + v₂)</b> = 2 × ${v1} × ${v2} ÷ ${v1 + v2} = <b>${av}</b>.</p><p class="small muted">Jebakan: rata-rata biasa (${fmt((v1 + v2) / 2)}) salah, karena waktu pergi dan pulang tidak sama.</p>` };
    }
    if (tipe === "kerja") {
      if (chance(0.4)) {
        const [a, b, c, T] = pick([[6, 12, 4, 2], [10, 15, 30, 5], [12, 18, 36, 6], [20, 30, 60, 10], [8, 12, 24, 4]]);
        const op = numOpts(T, [T + 1, T - 1, T + 2, (a + b + c) / 3, a / 2], { int: true });
        return { sub: "Soal cerita (pekerjaan)", t: `<p>Sebuah pekerjaan dapat diselesaikan oleh ${A} dalam ${a} hari, ${B} dalam ${b} hari, dan ${C3} dalam ${c} hari. Jika ketiganya bekerja bersama, pekerjaan selesai dalam … hari.</p>`, ...op,
          b: `<p>1/T = 1/${a} + 1/${b} + 1/${c} = ${[a, b, c].map(x => `${[a, b, c].reduce(lcm) / x}/${[a, b, c].reduce(lcm)}`).join(" + ")} → T = <b>${T} hari</b>.</p>` };
      }
      const [a, b] = pick([[6, 12], [10, 15], [12, 24], [20, 30], [4, 12], [3, 6], [15, 30], [18, 9], [20, 5], [28, 21], [12, 36], [24, 8]]);
      const T = (a * b) / (a + b);
      const op = numOpts(T, [(a + b) / 2, T + 1, T - 1, T + 2, Math.abs(a - b)], { int: true });
      return { sub: "Soal cerita (pekerjaan)", t: `<p>${A} dapat menyelesaikan pengolahan data dalam ${a} hari, sedangkan ${B} dalam ${b} hari. Jika mereka bekerja bersama, pekerjaan selesai dalam … hari.</p>`, ...op,
        b: `<p>T = (a × b) ÷ (a + b) = (${a} × ${b}) ÷ (${a} + ${b}) = ${a * b} ÷ ${a + b} = <b>${T} hari</b>.</p>` };
    }
    if (tipe === "kerjaTambah") {
      for (let t = 0; t < 80; t++) {
        const N = ri(3, 12) * 5, D = ri(10, 40), k = ri(2, D - 4), m = ri(1, 4) * 5;
        const rem = (N * (D - k)) / (N + m);
        if (!Number.isInteger(rem)) continue;
        const faster = D - k - rem;
        if (faster < 1) continue;
        const op = numOpts(faster, [faster + 1, faster - 1, faster + 2, m / 5, D - rem], { int: true });
        return { sub: "Soal cerita (pekerjaan)", t: `<p>Sebuah proyek direncanakan selesai dalam ${D} hari oleh ${N} pekerja. Setelah ${k} hari bekerja, ditambah ${m} pekerja dengan kemampuan sama. Proyek selesai lebih cepat … hari dari rencana.</p>`, ...op,
          b: `<p>Sisa pekerjaan = ${N} × (${D} − ${k}) = ${N * (D - k)} orang-hari.</p><p>Dikerjakan ${N + m} orang → ${N * (D - k)} ÷ ${N + m} = ${rem} hari (seharusnya ${D - k} hari).</p><p>Lebih cepat ${D - k} − ${rem} = <b>${faster} hari</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "diskon") {
      const P = ri(4, 40) * 20000, d1 = pick([10, 15, 20, 25, 30, 40, 50]), d2 = pick([5, 10, 15, 20, 25]);
      const fin = P * (1 - d1 / 100) * (1 - d2 / 100);
      if (!Number.isInteger(fin)) throw 0;
      const item = pick(["printer", "meja kerja", "lemari arsip", "kursi kantor", "pompa air", "mesin pencacah"]);
      if (chance(0.5)) {
        const trap = P * (1 - (d1 + d2) / 100);
        const op = numOpts(fin, [trap, P * (1 - d1 / 100), fin + 5000, fin - 5000, fin + 10000], { int: true, fmt: rp });
        return { sub: "Soal cerita (diskon)", t: `<p>Harga sebuah ${item} ${rp(P)}. Toko memberi diskon ${d1}% dan diskon tambahan ${d2}%. Harga yang harus dibayar adalah …</p>`, ...op,
          b: `<p>${rp(P)} × ${100 - d1}% = ${rp(P * (1 - d1 / 100))}.</p><p>${rp(P * (1 - d1 / 100))} × ${100 - d2}% = <b>${rp(fin)}</b>.</p><p class="small muted">Jebakan: diskon ${d1}% + ${d2}% ≠ ${d1 + d2}%. Diskon totalnya ${fmt(d1 + d2 - (d1 * d2) / 100)}%.</p>` };
      }
      const tot = d1 + d2 - (d1 * d2) / 100;
      const op = numOpts(tot, [d1 + d2, tot + 2.5, tot - 2.5, tot + 5, (d1 * d2) / 10], { fmt: x => fmt(x) + "%" });
      return { sub: "Soal cerita (diskon)", t: `<p>Sebuah toko memberi diskon ${d1}% lalu diskon lagi ${d2}% dari harga setelah diskon pertama. Diskon total yang diterima pembeli setara dengan …</p>`, ...op,
        b: `<p>Diskon total = a + b − (a × b)/100 = ${d1} + ${d2} − ${fmt((d1 * d2) / 100)} = <b>${fmt(tot)}%</b>.</p>` };
    }
    if (tipe === "untung") {
      const p = pick([5, 10, 12.5, 15, 20, 25, 30, 40]);
      if (chance(0.5)) {
        const n = pick([12, 24, 20, 40]), unit = n === 20 || n === 40 ? (n === 20 ? "1 kodi" : "2 kodi") : n === 12 ? "1 lusin" : "2 lusin";
        let M = ri(4, 30) * 4000 * (n / 4);
        const jual = (M * (1 + p / 100)) / n;
        if (!Number.isInteger(jual) || jual % 50) throw 0;
        const op = numOpts(jual, [M / n, jual + 500, jual - 500, (M * (1 + p / 100)) / (n / 2), jual + 1000], { int: true, fmt: rp });
        return { sub: "Soal cerita (untung-rugi)", t: `<p>Seorang pedagang membeli ${unit} buku tulis seharga ${rp(M)}. Agar memperoleh untung ${fmt(p)}%, harga jual setiap buku adalah …</p>`, ...op,
          b: `<p>${unit} = ${n} buku. Harga jual total = ${rp(M)} × ${fmt(100 + p)}% = ${rp(M * (1 + p / 100))}.</p><p>Per buku = ${rp(M * (1 + p / 100))} ÷ ${n} = <b>${rp(jual)}</b>.</p>` };
      }
      const M = ri(5, 40) * 8000, rugi = chance(0.3);
      const J = M * (1 + (rugi ? -p : p) / 100);
      if (!Number.isInteger(J)) throw 0;
      const op = numOpts(p, [p + 5, p - 2.5, p * 2, ((Math.abs(J - M)) / J) * 100, p + 10].filter(x => x > 0 && x < 100), { fmt: x => fmt(Math.round(x * 100) / 100) + "%" });
      return { sub: "Soal cerita (untung-rugi)", t: `<p>Sebuah barang dibeli seharga ${rp(M)} dan dijual seharga ${rp(J)}. Persentase ${rugi ? "kerugian" : "keuntungan"} penjual adalah …</p>`, ...op,
        b: `<p>${rugi ? "Rugi" : "Untung"} = ${rp(Math.abs(J - M))}. Persentase dihitung dari <b>harga beli</b>: ${rp(Math.abs(J - M))} ÷ ${rp(M)} × 100% = <b>${fmt(p)}%</b>.</p>` };
    }
    if (tipe === "rata") {
      if (chance(0.5)) {
        const n = ri(5, 12), a = ri(60, 80), m = ri(1, 3), b = a + ri(1, 5);
        const add = ((n + m) * b - n * a) / m;
        if (!Number.isInteger(add) || add > 100) throw 0;
        const op = numOpts(add, [add + m, add - m, b + (b - a), add + 5, add - 5], { int: true });
        return { sub: "Soal cerita (rata-rata)", t: `<p>Rata-rata nilai ${n} pegawai adalah ${a}. Setelah ${m} pegawai baru bergabung, rata-rata nilai menjadi ${b}. Rata-rata nilai pegawai baru adalah …</p>`, ...op,
          b: `<p>Total lama = ${n} × ${a} = ${n * a}. Total baru = ${n + m} × ${b} = ${(n + m) * b}.</p><p>Total pegawai baru = ${(n + m) * b - n * a} → rata-rata = ${(n + m) * b - n * a} ÷ ${m} = <b>${add}</b>.</p>` };
      }
      const n = ri(6, 15), a = ri(60, 85), b = a - ri(1, 3);
      const out = n * a - (n - 1) * b;
      if (out > 100) throw 0;
      const op = numOpts(out, [out - (a - b), out + 1, out - 2, a + (a - b), out + 5], { int: true });
      return { sub: "Soal cerita (rata-rata)", t: `<p>Rata-rata berat ${n} karung beras adalah ${a} kg. Jika satu karung diambil, rata-rata berat sisanya menjadi ${b} kg. Berat karung yang diambil adalah … kg.</p>`, ...op,
        b: `<p>${n} × ${a} − ${n - 1} × ${b} = ${n * a} − ${(n - 1) * b} = <b>${out}</b> kg.</p>` };
    }
    if (tipe === "kpk") {
      const [a, b, c] = pick([[2, 3, 4], [3, 4, 6], [2, 5, 6], [4, 6, 8], [3, 5, 6], [2, 4, 7], [3, 4, 5], [4, 5, 6]]);
      const K = [a, b, c].reduce(lcm);
      const h0 = ri(0, 6);
      const ans2 = HARI[(h0 + K) % 7];
      const op = opts(ans2, HARI.filter(h => h !== ans2).sort((x, y) => Math.abs(HARI.indexOf(x) - ((h0 + K) % 7)) - Math.abs(HARI.indexOf(y) - ((h0 + K) % 7))));
      return { sub: "Soal cerita (KPK)", t: `<p>Tiga petugas piket arsip masing-masing bertugas setiap ${a} hari, ${b} hari, dan ${c} hari sekali. Pada hari ${HARI[h0]} mereka bertugas bersama. Mereka akan bertugas bersama lagi pada hari …</p>`, ...op,
        b: `<p>KPK(${a}, ${b}, ${c}) = ${K} hari.</p><p>${K} hari = ${Math.floor(K / 7)} minggu + ${K % 7} hari → ${HARI[h0]} + ${K % 7} hari = <b>${ans2}</b>.</p>` };
    }
    if (tipe === "fpb") {
      const g = pick([4, 6, 8, 9, 12, 15]), x = ri(2, 9), y = ri(2, 9), z = ri(2, 9);
      if (gcd(gcd(x, y), z) !== 1) throw 0;
      const askEach = chance(0.4);
      const v = askEach ? y : g;
      const op = numOpts(v, askEach ? [x, z, y + 1, y - 1, g] : [g * 2, g / 2, g + 1, g - 1, g * 3].filter(Number.isInteger), { int: true });
      return { sub: "Soal cerita (FPB)", t: `<p>Tersedia ${g * x} buku, ${g * y} pulpen, dan ${g * z} map yang akan dibagikan kepada sejumlah pegawai sehingga setiap pegawai menerima jumlah barang yang sama untuk tiap jenisnya. ${askEach ? `Jika dibagikan kepada sebanyak-banyaknya pegawai, setiap pegawai menerima … pulpen.` : `Banyak pegawai paling banyak yang dapat menerima adalah … orang.`}</p>`, ...op,
        b: `<p>FPB(${g * x}, ${g * y}, ${g * z}) = <b>${g}</b> → paling banyak ${g} pegawai.</p>${askEach ? `<p>Pulpen per pegawai = ${g * y} ÷ ${g} = <b>${y}</b>.</p>` : ""}` };
    }
    if (tipe === "umur") {
      for (let t = 0; t < 80; t++) {
        const c = ri(4, 15), k = ri(3, 5), n = ri(2, 12), F = k * c;
        if ((F + n) % (c + n)) continue;
        const m = (F + n) / (c + n);
        if (m < 2 || m === k) continue;
        const ask = pick(["anak", "ayah", "jumlah"]);
        const v = ask === "anak" ? c : ask === "ayah" ? F : F + c;
        const op = numOpts(v, [v + n, v - n, v + 2, v - 2, v + k], { int: true });
        return { sub: "Soal cerita (umur)", t: `<p>Umur ayah sekarang ${k} kali umur anaknya. ${n} tahun yang akan datang, umur ayah menjadi ${m} kali umur anaknya. ${ask === "anak" ? "Umur anak sekarang adalah …" : ask === "ayah" ? "Umur ayah sekarang adalah …" : "Jumlah umur ayah dan anak sekarang adalah …"}</p>`, ...op,
          b: `<p>Misal umur anak = x, ayah = ${k}x.</p><p>${k}x + ${n} = ${m}(x + ${n}) → ${k}x − ${m}x = ${m * n} − ${n} → x = ${c}.</p><p>Anak ${c} tahun, ayah ${F} tahun → jawaban <b>${v}</b>.</p>` };
      }
      throw 0;
    }
    if (tipe === "bunga") {
      for (let t = 0; t < 40; t++) {
        const M = ri(2, 30) * 500000, p = pick([6, 8, 9, 10, 12, 15]), n = pick([3, 4, 6, 8, 9, 12, 18, 24]);
        const bg = (M * p * n) / 1200;
        if (!Number.isInteger(bg)) continue;
        const total = M + bg;
        const op = numOpts(total, [M + (M * p * n) / 100, bg, M + bg / 2, M + 2 * bg, total + 50000], { int: true, fmt: rp });
        return { sub: "Soal cerita (bunga)", t: `<p>${A} menabung di bank sebesar ${rp(M)} dengan bunga tunggal ${p}% per tahun. Jumlah tabungan ${A} setelah ${n} bulan adalah …</p>`, ...op,
          b: `<p>Bunga = M × p% × n/12 = ${rp(M)} × ${p}% × ${n}/12 = ${rp(bg)}.</p><p>Tabungan = ${rp(M)} + ${rp(bg)} = <b>${rp(total)}</b>.</p><p class="small muted">Jebakan: ${n} bulan ≠ ${n} tahun.</p>` };
      }
      throw 0;
    }
    if (tipe === "himpunan") {
      const T = ri(4, 12) * 5, both = ri(3, 12), onlyA = ri(3, 15), onlyB = ri(3, 15), none = T - both - onlyA - onlyB;
      if (none < 1) throw 0;
      const nA = onlyA + both, nB = onlyB + both;
      const ask = pick(["both", "onlyA"]);
      const v = ask === "both" ? both : onlyA;
      const op = numOpts(v, [nA + nB - T, both + none, onlyA + 1, onlyB, v + 2, v - 2], { int: true });
      return { sub: "Soal cerita (himpunan)", t: `<p>Dari ${T} peserta pelatihan, ${nA} orang memilih kelas Excel, ${nB} orang memilih kelas desain, dan ${none} orang tidak memilih keduanya. Banyak peserta yang ${ask === "both" ? "memilih kelas Excel dan desain" : "hanya memilih kelas Excel"} adalah … orang.</p>`, ...op,
        b: `<p>Yang memilih minimal satu = ${T} − ${none} = ${T - none}.</p><p>Memilih keduanya = ${nA} + ${nB} − ${T - none} = ${both}.</p>${ask === "onlyA" ? `<p>Hanya Excel = ${nA} − ${both} = <b>${onlyA}</b>.</p>` : `<p>Jawaban <b>${both}</b>.</p>`}` };
    }
    // perbandingan uang
    const a = ri(2, 7), b = ri(2, 9), c = ri(2, 6);
    if (new Set([a, b, c]).size < 3) throw 0;
    const k = ri(2, 12) * 5000;
    const ask = pick(["A", "C"]);
    const v = (ask === "A" ? a : c) * k;
    const op = numOpts(v, [b * k, (a + b + c) * k, v + k, v - k, Math.abs(b - a) * k], { int: true, fmt: rp });
    return { sub: "Soal cerita (perbandingan)", t: `<p>Uang ${A}, ${B}, dan ${C3} berbanding ${a} : ${b} : ${c}. Jika selisih uang ${B} dan ${A} adalah ${rp(Math.abs(b - a) * k)}, maka uang ${ask === "A" ? A : C3} adalah …</p>`, ...op,
      b: `<p>Selisih ${B} dan ${A} = ${Math.abs(b - a)} bagian = ${rp(Math.abs(b - a) * k)} → 1 bagian = ${rp(k)}.</p><p>Uang ${ask === "A" ? A : C3} = ${ask === "A" ? a : c} × ${rp(k)} = <b>${rp(v)}</b>.</p>` };
  } });

  // ===================================================== TABEL / PENYAJIAN DATA
  R("tabel", { nama: "Penyajian data (tabel)", kat: "numerik", grup: "Numerik", desc: "Membaca tabel: persentase kenaikan, rata-rata, selisih, periode kenaikan terbesar", gen() {
    const th = ri(2019, 2021), yrs = [0, 1, 2, 3, 4].map(i => th + i);
    const kom = pick(["Penjualan laptop (unit)", "Jumlah pengunjung museum (orang)", "Produksi beras (ribu ton)", "Jumlah pelamar CPNS (orang)", "Penjualan pupuk (ton)", "Jumlah wisatawan (ribu orang)"]);
    const tipe = pick(["persen", "rata", "selisih", "terbesar"]);
    let v = yrs.map(() => ri(20, 60) * 20);
    let i0 = 0, p = 0;
    if (tipe === "persen") {
      i0 = ri(0, 3); p = pick([-20, -10, 5, 10, 15, 20, 25, 30, 40, 50]);
      v[i0 + 1] = (v[i0] * (100 + p)) / 100;
    }
    const tbl = `<div class="table-wrap"><table><tr><th>Tahun</th>${yrs.map(y => `<th class="num">${y}</th>`).join("")}</tr><tr><td>${kom}</td>${v.map(x => `<td class="num">${fmt(x)}</td>`).join("")}</tr></table></div>`;
    if (tipe === "persen") {
      const naik = p >= 0;
      const op = numOpts(Math.abs(p), [Math.abs(p) + 5, Math.abs(p) - 5, Math.abs(p) + 10, ((Math.abs(v[i0 + 1] - v[i0])) / v[i0 + 1]) * 100, Math.abs(p) * 2].filter(x => x > 0), { fmt: x => fmt(Math.round(x * 100) / 100) + "%" });
      return { sub: "Penyajian data", t: `<p>Perhatikan tabel berikut.</p>${tbl}<p>Persentase ${naik ? "kenaikan" : "penurunan"} dari tahun ${yrs[i0]} ke tahun ${yrs[i0 + 1]} adalah …</p>`, ...op,
        b: `<p>Perubahan = ${fmt(v[i0 + 1])} − ${fmt(v[i0])} = ${fmt(v[i0 + 1] - v[i0])}.</p><p>Persentase = ${fmt(Math.abs(v[i0 + 1] - v[i0]))} ÷ ${fmt(v[i0])} × 100% = <b>${fmt(Math.abs(p))}%</b>. (Dibagi dengan data tahun <b>awal</b>.)</p>` };
    }
    if (tipe === "rata") {
      const avg = v.reduce((a, b) => a + b, 0) / 5;
      const op = numOpts(avg, [avg + 20, avg - 20, avg + 40, v.reduce((a, b) => a + b, 0) / 4, v.slice().sort((a, b) => a - b)[2]], { });
      return { sub: "Penyajian data", t: `<p>Perhatikan tabel berikut.</p>${tbl}<p>Rata-rata per tahun selama ${yrs[0]}–${yrs[4]} adalah …</p>`, ...op,
        b: `<p>Jumlah = ${v.map(fmt).join(" + ")} = ${fmt(v.reduce((a, b) => a + b, 0))}.</p><p>Rata-rata = ${fmt(v.reduce((a, b) => a + b, 0))} ÷ 5 = <b>${fmt(avg)}</b>.</p>` };
    }
    if (tipe === "selisih") {
      const mx = Math.max(...v), mn = Math.min(...v);
      if (mx === mn) throw 0;
      const op = numOpts(mx - mn, [mx - mn + 20, mx - mn - 20, mx - v[0], v[4] - v[0], mx - mn + 40].filter(x => x > 0), {});
      return { sub: "Penyajian data", t: `<p>Perhatikan tabel berikut.</p>${tbl}<p>Selisih nilai tertinggi dan terendah pada tabel adalah …</p>`, ...op,
        b: `<p>Tertinggi ${fmt(mx)} (${yrs[v.indexOf(mx)]}), terendah ${fmt(mn)} (${yrs[v.indexOf(mn)]}). Selisih = <b>${fmt(mx - mn)}</b>.</p>` };
    }
    const d = v.slice(1).map((x, i) => x - v[i]);
    const mx = Math.max(...d);
    if (mx <= 0 || d.filter(x => x === mx).length > 1) throw 0;
    const per = d.map((_, i) => `${yrs[i]}–${yrs[i + 1]}`);
    const c = per[d.indexOf(mx)];
    const op = opts(c, per.filter(x => x !== c).concat([`${yrs[0]}–${yrs[4]}`]));
    return { sub: "Penyajian data", t: `<p>Perhatikan tabel berikut.</p>${tbl}<p>Kenaikan terbesar terjadi pada periode …</p>`, ...op,
      b: `<p>Perubahan tiap periode: ${d.map((x, i) => `${per[i]}: ${signed(x)}`).join("; ")}.</p><p>Kenaikan terbesar ${signed(mx)} pada <b>${c}</b>.</p>` };
  } });
})();
