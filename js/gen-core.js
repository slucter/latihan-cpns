/* =========================================================
   Inti pembangkit soal (generator) — RNG ber-seed, utilitas, registri
   Setiap soal = GEN.make(jenis, seed). Seed sama → soal sama persis,
   jadi riwayat & log cukup menyimpan {g: jenis, s: seed}.
   ========================================================= */
const GEN = (() => {
  const TYPES = {};
  let rng = Math.random;
  // Versi generator. Soal lama (tanpa v) tetap dibuat dengan versi 1 supaya
  // riwayat & pembahasan lama tidak berubah; soal baru memakai versi terbaru.
  const VER = 2;
  let ver = VER;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rnd = () => rng();
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const chance = p => rnd() < p;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const L = ["A", "B", "C", "D", "E"];
  const PK = ["P &gt; Q", "P &lt; Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan"];
  const PK_INFO = `<p class="small muted">A. P &gt; Q · B. P &lt; Q · C. P = Q · D. Hubungan P dan Q tidak dapat ditentukan</p>`;

  // Format angka gaya Indonesia: 12.500,75 ; tanda minus "−"
  function fmt(n) {
    if (typeof n !== "number" || !isFinite(n)) throw new Error("bukan angka");
    const neg = n < 0;
    const s = String(Math.round(Math.abs(n) * 10000) / 10000);
    let [i, d] = s.split(".");
    i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "−" : "") + i + (d ? "," + d : "");
  }
  const rp = n => "Rp" + fmt(n);
  const sup = (b, e) => `${b}<sup>${e}</sup>`;
  const sgn = n => (n < 0 ? "− " + fmt(-n) : "+ " + fmt(n)); // untuk menyusun persamaan
  const key = x => Math.round(x * 10000);

  // ---------- Pecahan ----------
  const Fr = {
    of(n, d = 1) { if (d === 0) throw new Error("bagi 0"); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; },
    add: (a, b) => Fr.of(a.n * b.d + b.n * a.d, a.d * b.d),
    sub: (a, b) => Fr.of(a.n * b.d - b.n * a.d, a.d * b.d),
    mul: (a, b) => Fr.of(a.n * b.n, a.d * b.d),
    div: (a, b) => Fr.of(a.n * b.d, a.d * b.n),
    val: a => a.n / a.d,
    eq: (a, b) => a.n === b.n && a.d === b.d,
    // tampilan: bilangan bulat / pecahan biasa / pecahan campuran
    str(a, mixed = true) {
      if (a.d === 1) return fmt(a.n);
      const neg = a.n < 0, n = Math.abs(a.n);
      if (mixed && n > a.d) return (neg ? "−" : "") + `${Math.floor(n / a.d)} ${n % a.d}/${a.d}`;
      return (neg ? "−" : "") + `${n}/${a.d}`;
    },
    // pecahan desimal berhingga → string desimal
    dec(a) {
      let d = a.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5;
      if (d !== 1) throw new Error("bukan desimal berhingga");
      return fmt(a.n / a.d);
    },
  };

  // ---------- Pembentuk opsi ----------
  // opsi teks bebas (tidak diurutkan)
  function opts(correct, cands, n = 5) {
    const c = String(correct);
    const seen = new Set([c]), ds = [];
    for (const x of cands) {
      if (x === null || x === undefined) continue;
      const s = String(x);
      if (/NaN|undefined|Infinity/.test(s) || seen.has(s)) continue;
      seen.add(s); ds.push(s);
    }
    if (ds.length < n - 1) throw new Error("opsi kurang");
    const chosen = shuffle(ds.slice(0, n + 1)).slice(0, n - 1);
    const all = shuffle([c, ...chosen]);
    return { o: all, k: L[all.indexOf(c)] };
  }

  // opsi angka: unik, (default) positif, diurutkan naik seperti soal CAT
  function numOpts(c, cands, o = {}) {
    const f = o.fmt || fmt;
    const pos = o.pos !== false;
    const seen = new Set([key(c)]), vals = [];
    const st = Math.abs(c) >= 1000 ? Math.pow(10, Math.floor(Math.log10(Math.abs(c))) - 1) : 1;
    const pool = cands.concat(o.noFill ? [] : [c + st, c - st, c + 2 * st, c - 2 * st, c + 3 * st, c + 5 * st, c - 5 * st, c + 10 * st, c - 10 * st]);
    for (const x of pool) {
      if (typeof x !== "number" || !isFinite(x)) continue;
      if (pos && x <= 0) continue;
      if (o.int && !Number.isInteger(x)) continue;
      const kx = key(x); if (seen.has(kx)) continue;
      seen.add(kx); vals.push(x);
    }
    if (vals.length < 4) throw new Error("opsi kurang");
    const chosen = shuffle(vals.slice(0, o.top || 6)).slice(0, 4);
    const all = [c, ...chosen].sort((a, b) => a - b);
    return { o: all.map(f), k: L[all.indexOf(c)] };
  }

  // opsi pecahan (nilai unik), diurutkan
  function frOpts(c, cands) {
    const seen = new Set([c.n + "/" + c.d]), vals = [];
    for (const x of cands) { if (!x || x.n <= 0) continue; const s = x.n + "/" + x.d; if (seen.has(s)) continue; seen.add(s); vals.push(x); }
    if (vals.length < 4) throw new Error("opsi kurang");
    const all = [c, ...shuffle(vals.slice(0, 6)).slice(0, 4)].sort((a, b) => Fr.val(a) - Fr.val(b));
    return { o: all.map(x => Fr.str(x)), k: L[all.indexOf(c)] };
  }

  // opsi gambar: objek + fungsi kunci (untuk cek kembar) + fungsi gambar
  function figOpts(correct, cands, keyFn, drawFn) {
    const seen = new Set([keyFn(correct)]), ds = [];
    for (const x of cands) { if (!x) continue; const k = keyFn(x); if (seen.has(k)) continue; seen.add(k); ds.push(x); }
    if (ds.length < 4) throw new Error("opsi gambar kurang");
    const all = shuffle([correct, ...shuffle(ds.slice(0, 6)).slice(0, 4)]);
    return { o: all.map(drawFn), k: L[all.indexOf(correct)] };
  }

  const U = { ver: () => ver, rnd, ri, pick, chance, shuffle, sample, gcd, lcm, L, PK, PK_INFO, fmt, rp, sup, sgn, Fr, opts, numOpts, frOpts, figOpts };

  function reg(id, def) { TYPES[id] = Object.assign({ id }, def); }

  function make(id, seed, v) {
    const def = TYPES[id];
    if (!def) return null;
    ver = v || 1;
    let s = seed >>> 0;
    for (let tries = 0; tries < 80; tries++, s = (s + 7919) >>> 0) {
      rng = mulberry32(s);
      try {
        const q = def.gen(U);
        q.kat = q.kat || def.kat;
        q.sub = q.sub || def.nama;
        return q;
      } catch (e) { /* coba seed berikutnya (deterministik) */ }
    }
    throw new Error("Gagal membuat soal: " + id);
  }

  const newSeed = () => (Math.random() * 4294967295) >>> 0;

  // Tambah variasi soal ke jenis yang sudah ada (hanya aktif di versi ≥ minVer,
  // supaya seed lama tetap menghasilkan soal yang sama persis).
  // w = bobot variasi baru relatif terhadap generator lama (1 = sama besar).
  function extend(id, variants, minVer = 2) {
    const def = TYPES[id];
    if (!def) return;
    const old = def.gen, list = variants.map(x => (typeof x === "function" ? { w: 1, f: x } : x));
    def.gen = U2 => {
      if (ver < minVer) return old(U2);
      const tot = 1 + list.reduce((a, x) => a + x.w, 0);
      let r = rnd() * tot;
      if (r < 1) return old(U2);
      r -= 1;
      for (const x of list) { if (r < x.w) return x.f(U2); r -= x.w; }
      return old(U2);
    };
  }

  return { reg, make, extend, types: TYPES, U, newSeed, VER };
})();
