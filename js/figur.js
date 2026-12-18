/* Pembuat gambar figural (SVG) — dipakai di materi & soal */
const FIG = (() => {
  const INK = "currentColor";
  const GOLD = "#d99a14";

  function svg(w, h, inner, cls = "fig") {
    return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" style="color:var(--ink)">${inner}</svg>`;
  }

  function shape(kind, cx, cy, r, opt = {}) {
    const fill = opt.fill ? INK : "none";
    const rot = opt.rot || 0;
    let el = "";
    switch (kind) {
      case "circle": el = `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; break;
      case "square": el = `<rect x="${cx - r * 0.85}" y="${cy - r * 0.85}" width="${r * 1.7}" height="${r * 1.7}"/>`; break;
      case "triangle": el = `<polygon points="${cx},${cy - r} ${cx + r * 0.95},${cy + r * 0.75} ${cx - r * 0.95},${cy + r * 0.75}"/>`; break;
      case "diamond": el = `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}"/>`; break;
      case "dot": el = `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; break;
    }
    const f = kind === "dot" ? INK : fill;
    return `<g fill="${f}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="rotate(${rot} ${cx} ${cy})">${el}</g>`;
  }

  // angle: 0 = atas, 90 = kanan, 180 = bawah, 270 = kiri
  function arrow(cx, cy, len, angle) {
    const h = len / 2;
    return `<g transform="rotate(${angle} ${cx} ${cy})" stroke="${INK}" fill="${INK}" stroke-linecap="round" stroke-linejoin="round">
      <line x1="${cx}" y1="${cy + h}" x2="${cx}" y2="${cy - h + 10}" stroke-width="4"/>
      <polygon points="${cx},${cy - h} ${cx + 8},${cy - h + 13} ${cx - 8},${cy - h + 13}" stroke-width="2"/></g>`;
  }

  function cell(x, y, w, h, content = "") {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>${content}`;
  }

  function q(cx, cy) {
    return `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="800" fill="${GOLD}">?</text>`;
  }

  function txt(cx, cy, t, size = 24) {
    return `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${INK}">${t}</text>`;
  }

  function dots(cx, cy, n) {
    const cols = Math.min(n, 3);
    const rows = Math.ceil(n / 3);
    const gap = 18;
    let out = "";
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / 3);
      const inRow = r === rows - 1 ? n - r * 3 : 3;
      const c = i % 3;
      const x = cx + (c - (inRow - 1) / 2) * gap;
      const y = cy + (r - (rows - 1) / 2) * gap;
      out += `<circle cx="${x}" cy="${y}" r="6" fill="${INK}"/>`;
    }
    void cols;
    return out;
  }

  /* --- Komposisi siap pakai --- */

  // Matriks 3x3; items: array 9 berisi fungsi (cx,cy)=>svg atau null untuk "?"
  function matrix(items, s = 68, gap = 6) {
    let inner = "";
    items.forEach((it, i) => {
      const x = (i % 3) * (s + gap), y = Math.floor(i / 3) * (s + gap);
      inner += cell(x + 1, y + 1, s, s, it ? it(x + 1 + s / 2, y + 1 + s / 2) : q(x + 1 + s / 2, y + 1 + s / 2));
    });
    const W = 3 * s + 2 * gap + 2;
    return svg(W, W, inner);
  }

  // Deret horizontal; items: fungsi atau null
  function row(items, s = 66, gap = 12) {
    let inner = "";
    items.forEach((it, i) => {
      const x = i * (s + gap) + 1;
      inner += cell(x, 1, s, s, it ? it(x + s / 2, 1 + s / 2) : q(x + s / 2, 1 + s / 2));
    });
    return svg(items.length * (s + gap) - gap + 2, s + 2, inner);
  }

  // Analogi A : B = C : ?
  function analogy(a, b, c, s = 66) {
    const parts = [a, ":", b, "=", c, ":", null];
    let x = 1, inner = "";
    parts.forEach(p => {
      if (p === ":" || p === "=") { inner += txt(x + 14, 1 + s / 2, p, 28); x += 28; }
      else { inner += cell(x, 1, s, s, p ? p(x + s / 2, 1 + s / 2) : q(x + s / 2, 1 + s / 2)); x += s + 6; }
    });
    return svg(x, s + 2, inner);
  }

  // Satu gambar kecil untuk opsi jawaban
  function opt(fn, s = 56) {
    return svg(s, s, fn(s / 2, s / 2), "fig-opt");
  }

  // Segi-n beraturan
  function poly(n, cx, cy, r, fill) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill ? INK : "none"}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  }

  // Garis dalam kotak: h (mendatar), v (tegak), d1 (\), d2 (/)
  function lines(set, cx, cy, L = 22) {
    const seg = {
      h: [cx - L, cy, cx + L, cy],
      v: [cx, cy - L, cx, cy + L],
      d1: [cx - L, cy - L, cx + L, cy + L],
      d2: [cx - L, cy + L, cx + L, cy - L],
    };
    return set.map(k => { const s = seg[k]; return `<line x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`; }).join("");
  }

  // Beberapa bangun kecil (lingkaran/persegi) disusun seperti titik
  function multi(kind, n, cx, cy) {
    const rows = Math.ceil(n / 3), gap = 18;
    let out = "";
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / 3);
      const inRow = r === rows - 1 ? n - r * 3 : 3;
      const x = cx + ((i % 3) - (inRow - 1) / 2) * gap;
      const y = cy + (r - (rows - 1) / 2) * gap;
      out += kind === "circle"
        ? `<circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="${INK}" stroke-width="2.5"/>`
        : `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    }
    return out;
  }

  // Persegi dengan titik di sudut: tl, tr, br, bl, c
  function corner(pos, cx, cy) {
    const o = { tl: [-13, -13], tr: [13, -13], br: [13, 13], bl: [-13, 13], c: [0, 0] }[pos];
    return `<rect x="${cx - 24}" y="${cy - 24}" width="48" height="48" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="${cx + o[0]}" cy="${cy + o[1]}" r="6" fill="${INK}"/>`;
  }

  // Pembuat cepat
  const S = (kind, opt2 = {}) => (cx, cy) => shape(kind, cx, cy, 20, opt2);
  const A = angle => (cx, cy) => arrow(cx, cy, 44, angle);
  const D = n => (cx, cy) => dots(cx, cy, n);
  const P = (n, fill = false) => (cx, cy) => poly(n, cx, cy, 22, fill);
  const L = (...set) => (cx, cy) => lines(set, cx, cy);
  const M = (kind, n) => (cx, cy) => multi(kind, n, cx, cy);
  const K = pos => (cx, cy) => corner(pos, cx, cy);

  return { svg, shape, arrow, cell, q, dots, poly, lines, multi, corner, matrix, row, analogy, opt, S, A, D, P, L, M, K };
})();
