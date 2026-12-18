/* =========================================================
   Format matematika otomatis untuk teks soal & materi
   - "3/4"      → pecahan bersusun (pembilang di atas penyebut)
   - "2 3/4"    → pecahan campuran
   - "√144"     → akar dengan garis atas;  "∛27" juga
   - x, y, xy   → variabel miring (gaya buku matematika)
   Bagian di dalam <svg> dan tag HTML tidak disentuh.
   ========================================================= */
const MATH = (() => {
  const T = "(\\d+(?:,\\d+)?|[a-z]{1,2}|[A-Z])"; // token pembilang/penyebut
  const reMixed = /(^|[^\w.,/])(\d+) (\d+)\/(\d+)(?![\w/])/g;
  const reFrac = new RegExp(`(^|[^\\w.,/])${T}\\/${T}(?![\\w/])`, "g");
  const reRoot = /([√∛])(\d[\d.,]*\d|\d|[a-z])/g;
  const reVar = /(^|[^A-Za-z&#])(xy|x|y)(?![A-Za-z])/g;
  // pecahan dengan kurung: (2 × 3 + 1)/3, n(n − 1)/2, n!/(n − r)!, (a × b)/100
  const reGroup = /(^|[^\w.,/)])([a-z]?\([^()]+\)|[a-z0-9]+!?)\/(\((?:[^()]|\([^()]*\))+\)!?|[a-z0-9]+!?)(?![\w/])/gi;
  const unwrap = s => {
    if (s[0] !== "(" || s[s.length - 1] !== ")") return s;
    let d = 0;
    for (let i = 0; i < s.length; i++) { d += s[i] === "(" ? 1 : s[i] === ")" ? -1 : 0; if (d === 0 && i < s.length - 1) return s; }
    return s.slice(1, -1);
  };

  const frac = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  // jalankan fn hanya pada potongan teks (bukan tag, bukan isi svg)
  function onText(html, fn) {
    return html.split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/g).map((part, i) => (i % 2 ? part : fn(part))).join("");
  }

  function html(s) {
    if (s === null || s === undefined) return "";
    s = String(s);
    if (!/[\/√∛xy]/.test(s)) return s;
    s = onText(s, t => t.replace(reGroup, (m, pre, n, d) => (n.includes("(") || d.includes("(") ? pre + frac(unwrap(n), unwrap(d)) : m)));
    s = onText(s, t => t.replace(reMixed, (m, pre, w, n, d) => `${pre}<span class="mixed">${w}${frac(n, d)}</span>`));
    s = onText(s, t => t.replace(reFrac, (m, pre, n, d) => pre + frac(n, d)));
    s = onText(s, t => t.replace(reRoot, (m, sym, r) => `<span class="rad">${sym}<span class="rad-in">${r}</span></span>`));
    s = onText(s, t => t.replace(reVar, (m, pre, v) => pre + v.split("").map(c => `<i class="mv">${c}</i>`).join("")));
    return s;
  }

  // untuk konten statis di halaman: proses semua node teks di dalam el
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "KBD", "SVG", "BUTTON"]);
  const escT = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function dom(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        for (let p = n.parentNode; p && p !== el; p = p.parentNode) {
          if (SKIP.has(p.nodeName.toUpperCase()) || (p.classList && p.classList.contains("no-math"))) return NodeFilter.FILTER_REJECT;
        }
        return /[\/√∛xy]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const src = escT(n.nodeValue), out = html(src);
      if (out === src) return;
      const tpl = document.createElement("template");
      tpl.innerHTML = out;
      n.parentNode.replaceChild(tpl.content, n);
    });
  }

  return { html, dom, frac };
})();
