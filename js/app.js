/* =========================================================
   Latihan TIU: logika aplikasi (tanpa server, data di localStorage)
   ========================================================= */
(() => {
  "use strict";

  // ---------- Util ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const LETTERS = ["A", "B", "C", "D", "E"];
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem("cpns_" + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("cpns_" + k, JSON.stringify(v)); } catch (e) { console.warn("Penyimpanan penuh", e); } },
    del(k) { localStorage.removeItem("cpns_" + k); },
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const M = s => MATH.html(s);
  const fmtTime = sec => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600); const m = Math.floor((sec % 3600) / 60); return (h ? h + ":" + String(m).padStart(2, "0") : String(m).padStart(2, "0")) + ":" + String(sec % 60).padStart(2, "0"); };
  const fmtDate = ts => new Date(ts).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  const fmtDay = ts => new Date(ts).toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit" });
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const getSet = id => SOAL_SETS.find(s => s.id === id);
  const katLabel = { verbal: "Verbal", numerik: "Numerik", figural: "Figural" };
  const nf = n => n.toLocaleString("id-ID");
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ---------- Pengaturan ----------
  const target = () => clamp(Number(store.get("target", 125)) || 125, 80, 175);
  const skor = a => a.benar * 5;
  const setara = a => (a.total === 35 ? a.benar * 5 : Math.round((a.benar / a.total) * 35) * 5);
  const isTO = a => a.kind === "tryout";

  // ---------- Tema ----------
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    $("#themeBtn").textContent = t === "dark" ? "☀️ Mode terang" : "🌙 Mode gelap";
    $("#themeBtn2").textContent = t === "dark" ? "☀️" : "🌙";
    const m = $('meta[name="theme-color"]'); if (m) m.content = t === "dark" ? "#0f1422" : "#2b59ff";
  }
  applyTheme(store.get("theme", window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const toggleTheme = () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", t); applyTheme(t); };
  $("#themeBtn").addEventListener("click", toggleTheme);
  $("#themeBtn2").addEventListener("click", toggleTheme);

  // ---------- Menu mobile/tablet ----------
  const sidebar = $("#sidebar");
  let backdrop = null;
  function closeMenu() { sidebar.classList.remove("open"); if (backdrop) { backdrop.remove(); backdrop = null; } }
  $("#menuBtn").addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop = document.createElement("div"); backdrop.className = "backdrop";
    backdrop.addEventListener("click", closeMenu); document.body.appendChild(backdrop);
  });

  // ---------- Router ----------
  let currentPage = "";
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [page, qs] = h.split("?");
    return { page: page || "beranda", params: new URLSearchParams(qs || "") };
  }
  function route() {
    const { page, params } = parseHash();
    const exists = $$("[data-page]").some(s => s.dataset.page === page);
    const p = exists ? page : "beranda";
    $$("[data-page]").forEach(s => (s.hidden = s.dataset.page !== p));
    $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === p));
    if (p !== currentPage) window.scrollTo(0, 0);
    currentPage = p;
    closeMenu();
    document.body.classList.toggle("exam-mode", p === "ujian" && !!Exam.run);
    $("#navUjian").hidden = !Exam.run;
    const R = { beranda: renderDashboard, latihan: () => Paket.render(), jenis: () => Jenis.render(params.get("g")), tryout: () => Tryout.render(), ujian: () => Exam.render(),
      drill: () => Drill.render(), log: renderLog, rencana: renderChecklist, riwayat: () => Riwayat.render(), trik: renderTrik, kalkulator: calc };
    if (R[p]) R[p]();
  }
  window.addEventListener("hashchange", route);

  // ---------- Tabs ----------
  $$("[data-tabs]").forEach(group => {
    const section = group.closest("section");
    group.addEventListener("click", e => {
      const b = e.target.closest("button[data-tab]"); if (!b) return;
      $$("button", group).forEach(x => x.classList.toggle("active", x === b));
      $$("[data-tabpanel]", section).forEach(p => (p.hidden = p.dataset.tabpanel !== b.dataset.tab));
    });
  });

  // ---------- Isi statis yang dibangkitkan ----------
  $("#kuadratList").innerHTML = Array.from({ length: 20 }, (_, i) => i + 11).map(n => `<div>${n}² = ${n * n}</div>`).join("");
  $("#hurufList").innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c, i) =>
    `<div${[4, 9, 14, 19, 24].includes(i) ? ' class="hl"' : ""}>${c} = ${i + 1}</div>`).join("");
  const F = FIG;
  const figs = {
    serial: F.row([F.A(0), F.A(45), F.A(90), F.A(135), null]),
    serial2: F.row([F.P(3), F.P(4, true), F.P(5), null]),
    analogi: F.analogy(F.S("triangle"), F.S("triangle", { rot: 180, fill: true }), F.S("triangle", { rot: 270 })),
    latin: F.matrix([F.S("circle"), F.S("triangle"), F.S("square"), F.S("triangle"), F.S("square"), F.S("circle"), F.S("square"), F.S("circle"), null]),
    xor: F.matrix([F.L("h"), F.L("v"), F.L("h", "v"), F.L("h", "d1"), F.L("h", "d2"), F.L("d1", "d2"), F.L("v", "d1"), F.L("d1", "h"), null]),
  };
  $$("[data-fig]").forEach(el => (el.innerHTML = figs[el.dataset.fig] || ""));
  $$("section[data-page]").forEach(s => MATH.dom(s)); // format pecahan/variabel di materi

  // =========================================================
  // SOAL: referensi → objek soal
  //   {set, i}  = soal paket tetap ; {g, s} = soal generator ber-seed
  // =========================================================
  const qCache = new Map();
  function getQ(ref) {
    if (!ref) return null;
    const k = ref.set != null ? "s:" + ref.set + ":" + ref.i : "g:" + ref.g + ":" + ref.s + ":" + (ref.v || 1);
    if (qCache.has(k)) return qCache.get(k);
    let q = null;
    try {
      if (ref.set != null) { const s = getSet(ref.set); q = s ? s.soal[ref.i] : null; }
      else q = GEN.make(ref.g, ref.s, ref.v);
    } catch (e) { console.warn(e); q = null; }
    if (q) qCache.set(k, q);
    return q;
  }
  // ---------- Anti soal berulang ----------
  // Sidik jari soal yang pernah keluar disimpan (maks. 5.000 terakhir) supaya
  // latihan & tryout berikutnya mengutamakan soal yang belum pernah dilihat.
  const qHash = q => { let h = 5381; const s = q.t + "|" + q.o.join("|"); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  let seenSet = null;
  const seenGet = () => (seenSet || (seenSet = new Set(store.get("seen", []))));
  function seenAdd(refs) {
    const S = seenGet(), arr = store.get("seen", []);
    refs.forEach(r => { if (r.set != null) return; const q = getQ(r); if (!q) return; const h = qHash(q); if (!S.has(h)) { S.add(h); arr.push(h); } });
    const keep = arr.slice(-5000); store.set("seen", keep); seenSet = new Set(keep);
  }
  function buildRefs(type, n, seen = new Set()) {
    const refs = [], S = seenGet(), subN = {};
    const maxSub = Math.max(2, Math.ceil(n * 0.35));
    let tries = 0, prevSub = null;
    while (refs.length < n && tries < n * 40) {
      tries++;
      const ref = { g: type, s: GEN.newSeed(), v: GEN.VER };
      const q = getQ(ref);
      if (!q || seen.has(q.t)) continue;
      // kalau sulit dipenuhi, syaratnya dilonggarkan bertahap
      if (tries <= n * 25 && S.has(qHash(q))) continue; // pernah keluar sebelumnya
      if (tries <= n * 8 && n > 2 && (q.sub === prevSub || (subN[q.sub] || 0) >= maxSub)) continue; // ragam sub-jenis
      seen.add(q.t); refs.push(ref); prevSub = q.sub; subN[q.sub] = (subN[q.sub] || 0) + 1;
    }
    return refs;
  }
  const typeName = id => (GEN.types[id] ? GEN.types[id].nama : id);

  // kelompok jenis soal
  const GRUP = [
    { kat: "verbal", nama: "Verbal", ic: "💬", types: ["silogisme", "induktif", "analitis", "analogiKata"] },
    { kat: "numerik", nama: "Numerik", ic: "🔢", types: ["deret", "deretTabel", "deretHuruf", "berhitung", "pecahan", "pk", "aljabar", "cerita", "perbandingan", "geometri", "peluang", "waktu", "tabel", "kecukupan"] },
    { kat: "figural", nama: "Figural", ic: "🔷", types: ["serial", "analogiGambar", "matriks", "ketidaksamaan"] },
  ];
  const CADANGAN = new Set(["analogiKata", "ketidaksamaan"]);
  const ALL_TYPES = GRUP.flatMap(g => g.types).filter(t => GEN.types[t]);

  // ---------- komposisi tryout ----------
  const BP35 = [["silogisme", 4], ["induktif", 3], ["analitis", 3],
    ["berhitung", 2], ["deret", 1], ["deretTabel", 1], ["deretHuruf", 1], ["pk", 2], ["aljabar", 1], ["cerita", 2], ["perbandingan", 1], ["geometri", 1], ["peluang", 1], ["tabel", 1], ["kecukupan", 1],
    ["serial", 3], ["analogiGambar", 3], ["matriks", 4]];
  const EXTRA = [["pecahan", 1], ["waktu", 1]];
  function compose(n, kats = ["verbal", "numerik", "figural"], cadangan = false) {
    let pool = BP35.concat(EXTRA);
    if (cadangan) pool = pool.concat([["analogiKata", 1.5], ["ketidaksamaan", 1.5]]);
    pool = pool.filter(([t]) => kats.includes(GEN.types[t].kat));
    if (n === 35 && kats.length === 3 && !cadangan) return BP35.slice();
    const W = pool.reduce((a, [, w]) => a + w, 0);
    const rows = pool.map(([t, w]) => { const x = (w / W) * n; return { t, c: Math.floor(x), r: x - Math.floor(x) }; });
    let left = n - rows.reduce((a, r) => a + r.c, 0);
    rows.slice().sort((a, b) => b.r - a.r || Math.random() - 0.5).forEach(r => { if (left > 0) { r.c++; left--; } });
    const order = t => ["verbal", "numerik", "figural"].indexOf(GEN.types[t].kat);
    return rows.filter(r => r.c > 0).sort((a, b) => order(a.t) - order(b.t)).map(r => [r.t, r.c]);
  }
  const buildFrom = comp => { const seen = new Set(); return comp.flatMap(([t, n]) => buildRefs(t, n, seen)); };

  // ---------- Trik ----------
  const li = x => `<li>${M(x)}</li>`;
  function trikHTML(g, full = true) {
    const t = TRIK[g]; if (!t) return "";
    return `<div class="trik"><p class="trik-inti">💡 ${M(t.inti)}</p>${full ? `<div class="trik-cols">
      <div><h4>🪜 Langkah</h4><ol>${t.langkah.map(li).join("")}</ol></div>
      <div><h4>⚡ Jalan pintas</h4><ul>${t.cepat.map(li).join("")}</ul></div>
      <div><h4>⚠️ Awas jebakan</h4><ul>${t.jebakan.map(li).join("")}</ul></div></div>` : ""}</div>`;
  }

  // =========================================================
  // CORAT-CORET (Apple Pencil / jari / mouse)
  // =========================================================
  const Ink = {
    on: false, tool: "pen", color: "#e63946", size: 2.6, strokes: {}, key: null, card: null, canvas: null, ctx: null, cur: null, penSeen: false,
    load() { try { this.strokes = JSON.parse(sessionStorage.getItem("cpns_ink")) || {}; } catch { this.strokes = {}; } },
    save() { try { sessionStorage.setItem("cpns_ink", JSON.stringify(this.strokes)); } catch { /* abaikan */ } },
    reset() { this.strokes = {}; sessionStorage.removeItem("cpns_ink"); },
    mount(card, key) {
      this.card = card; this.key = key;
      this.canvas = $("canvas.ink", card); this.ctx = this.canvas.getContext("2d");
      card.classList.toggle("inking", this.on);
      const sp = $(".scratch-space", card); if (sp) sp.hidden = !this.on;
      if (this.penSeen) this.canvas.style.touchAction = "pan-y";
      this.canvas.addEventListener("pointerdown", e => this.down(e));
      this.canvas.addEventListener("pointermove", e => this.move(e));
      this.canvas.addEventListener("pointerup", () => this.up());
      this.canvas.addEventListener("pointercancel", () => this.up());
      this.resize();
    },
    resize() {
      if (!this.canvas || !this.card.isConnected) return;
      const w = this.card.clientWidth, h = this.card.scrollHeight, dpr = window.devicePixelRatio || 1;
      this.canvas.style.width = w + "px"; this.canvas.style.height = h + "px";
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.redraw();
    },
    redraw() {
      if (!this.ctx) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      (this.strokes[this.key] || []).forEach(s => this.draw(s, 0));
    },
    draw(s, from) {
      const c = this.ctx, p = s.p;
      c.save();
      c.globalCompositeOperation = s.t === "eraser" ? "destination-out" : "source-over";
      c.strokeStyle = c.fillStyle = s.c; c.lineCap = c.lineJoin = "round";
      if (p.length === 1) { c.beginPath(); c.arc(p[0][0], p[0][1], (s.w * p[0][2]) / 2, 0, Math.PI * 2); c.fill(); }
      for (let i = Math.max(1, from); i < p.length; i++) {
        c.lineWidth = s.w * p[i][2];
        c.beginPath(); c.moveTo(p[i - 1][0], p[i - 1][1]); c.lineTo(p[i][0], p[i][1]); c.stroke();
      }
      c.restore();
    },
    pt(e) {
      const r = this.canvas.getBoundingClientRect();
      const pr = e.pointerType === "pen" ? 0.55 + (e.pressure || 0.5) * 0.9 : 1;
      return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10, Math.round(pr * 100) / 100];
    },
    down(e) {
      if (!this.on) return;
      if (e.pointerType === "pen" && !this.penSeen) { this.penSeen = true; this.canvas.style.touchAction = "pan-y"; }
      if (this.penSeen && e.pointerType === "touch") return; // abaikan telapak tangan/jari saat pakai Pencil
      e.preventDefault();
      try { this.canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      const s = { t: this.tool, c: this.color, w: this.tool === "eraser" ? 28 : this.tool === "stabilo" ? 16 : this.size, p: [this.pt(e)] };
      if (this.tool === "stabilo") s.c = "rgba(255, 214, 10, 0.35)";
      (this.strokes[this.key] = this.strokes[this.key] || []).push(s);
      this.cur = s; this.draw(s, 0);
    },
    move(e) {
      if (!this.cur) return;
      e.preventDefault();
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      const from = this.cur.p.length;
      (evs.length ? evs : [e]).forEach(ev => this.cur.p.push(this.pt(ev)));
      this.draw(this.cur, from);
    },
    up() { if (this.cur) { this.cur = null; this.save(); } },
    undo() { const a = this.strokes[this.key]; if (a && a.length) { a.pop(); this.redraw(); this.save(); } },
    clear() { this.strokes[this.key] = []; this.redraw(); this.save(); },
    count(key) { return (this.strokes[key] || []).length; },
  };
  Ink.load();
  window.addEventListener("resize", () => { if (currentPage === "ujian") Ink.resize(); });

  // =========================================================
  // MESIN UJIAN (CAT)
  // =========================================================
  const opsiHTML = (q, cls) => `<div class="opsi ${q.fig ? "fig" : ""} ${q.o.some(o => String(o).length > 60) ? "long" : ""}">${q.o.map((o, j) => `<button type="button" ${cls(j)}><span class="l">${LETTERS[j]}</span><span class="o">${M(o)}</span></button>`).join("")}</div>`;

  const Exam = {
    run: null, resultId: null, onlyWrong: false, timerId: null, showTrik: false,
    root() { return $("#ujianRoot"); },

    init() {
      const saved = store.get("examRun", null);
      if (saved && Array.isArray(saved.refs)) {
        this.run = saved;
        if (saved.endAt && Date.now() >= saved.endAt) this.finish(true, true);
        else this.startTimer();
      }
    },
    save() { if (this.run) store.set("examRun", this.run); },

    start(o) {
      if (this.run && !confirm("Masih ada ujian yang sedang berjalan. Tinggalkan dan mulai yang baru?")) return false;
      if (!o.refs.length) { alert("Gagal menyiapkan soal. Coba lagi."); return false; }
      const now = Date.now();
      this.run = { title: o.title, kind: o.kind, setId: o.setId || null, back: o.back || "#/jenis", refs: o.refs,
        ans: Array(o.refs.length).fill(null), flag: Array(o.refs.length).fill(false), idx: 0,
        startAt: now, endAt: o.menit ? now + Math.round(o.menit * 60000) : null, instant: !!o.instant };
      Ink.reset(); Ink.on = false; this.showTrik = false;
      this.resultId = null; this.save(); this.startTimer();
      try { seenAdd(o.refs); } catch (e) { console.warn(e); }
      if (currentPage === "ujian") route(); else location.hash = "#/ujian";
      return true;
    },

    startTimer() {
      clearInterval(this.timerId);
      this.timerId = setInterval(() => {
        const r = this.run; if (!r) return clearInterval(this.timerId);
        const t = $("#qTimer");
        if (r.endAt) {
          const left = (r.endAt - Date.now()) / 1000;
          if (t) { t.textContent = "⏱ " + fmtTime(left); t.classList.toggle("low", left <= 120); }
          if (left <= 0) this.finish(true);
        } else if (t) t.textContent = "⏱ " + fmtTime((Date.now() - r.startAt) / 1000);
      }, 500);
    },

    render() {
      if (this.run) return this.renderRun();
      if (this.resultId) return this.renderResult();
      this.root().innerHTML = `<div class="empty card"><div class="big-ic">🖥️</div><h2>Tidak ada ujian yang berjalan</h2><p class="muted">Mulai dari Latihan per Jenis, Tryout, atau Paket Soal.</p><div class="btn-row center-row"><a class="btn primary" href="#/tryout">🏁 Tryout TIU</a><a class="btn" href="#/jenis">🎯 Latihan per Jenis</a></div></div>`;
    },

    renderRun() {
      const r = this.run, n = r.refs.length, ref = r.refs[r.idx], q = getQ(ref);
      if (!q) { this.root().innerHTML = `<div class="card">Soal gagal dimuat.</div>`; return; }
      const answered = r.ans.filter(a => a !== null).length;
      const my = r.ans[r.idx];
      const reveal = r.instant && my !== null;
      const timeTxt = r.endAt ? fmtTime((r.endAt - Date.now()) / 1000) : fmtTime((Date.now() - r.startAt) / 1000);
      const inkN = Ink.count(r.idx);
      const canTrik = r.instant && ref.g && TRIK[ref.g];
      this.root().innerHTML = `
        <div class="quiz-head">
          <div class="qh-title"><b>${esc(r.title)}</b><div class="qh-prog"><div class="progress thin"><i style="width:${pct(answered, n)}%"></i></div><span class="small muted">${answered}/${n} terjawab${r.instant ? " · mode belajar" : ""}</span></div></div>
          <div class="qh-tools">
            <div class="timer ${r.endAt && (r.endAt - Date.now()) / 1000 <= 120 ? "low" : ""}" id="qTimer" title="${r.endAt ? "Sisa waktu" : "Waktu berjalan"}">⏱ ${timeTxt}</div>
            ${canTrik ? `<button class="btn ${this.showTrik ? "primary" : ""}" id="trikToggle" title="Tampilkan trik cepat jenis soal ini">💡 Trik</button>` : ""}
            <button class="btn ${Ink.on ? "primary" : ""}" id="inkToggle" title="Corat-coret di atas soal">✏️ ${Ink.on ? "Selesai coret" : "Coret"}${inkN && !Ink.on ? ` <span class="pill">${inkN}</span>` : ""}</button>
            <button class="btn gold" id="qFinish">Selesai</button>
          </div>
          <div class="ink-bar" ${Ink.on ? "" : "hidden"}>
            <button class="ink-tool ${Ink.tool === "pen" && Ink.color === "#e63946" ? "on" : ""}" data-tool="pen" data-color="#e63946" title="Pena merah"><i style="background:#e63946"></i></button>
            <button class="ink-tool ${Ink.tool === "pen" && Ink.color === "#1d6fe0" ? "on" : ""}" data-tool="pen" data-color="#1d6fe0" title="Pena biru"><i style="background:#1d6fe0"></i></button>
            <button class="ink-tool ${Ink.tool === "pen" && Ink.color === "#222222" ? "on" : ""}" data-tool="pen" data-color="#222222" title="Pena hitam"><i style="background:#222"></i></button>
            <button class="ink-tool ${Ink.tool === "stabilo" ? "on" : ""}" data-tool="stabilo" title="Stabilo">🖍️</button>
            <button class="ink-tool ${Ink.tool === "eraser" ? "on" : ""}" data-tool="eraser" title="Penghapus">🧽</button>
            <button class="ink-tool" id="inkUndo" title="Batalkan coretan terakhir">↶</button>
            <button class="ink-tool" id="inkClear" title="Hapus semua coretan di soal ini">🗑️</button>
            <span class="small muted ink-hint">Pakai Apple Pencil, stylus, atau jari. Saat Pencil terdeteksi, jari tetap bisa untuk menggulir.</span>
          </div>
        </div>
        <div class="quiz-layout">
          <div>
            <div class="card q-card" id="qCard">
              <div class="q-no"><span class="pill dark">No. ${r.idx + 1}</span><span class="pill ${q.kat}">${katLabel[q.kat] || ""} · ${esc(q.sub)}</span>${r.flag[r.idx] ? '<span class="pill gold">★ ragu</span>' : ""}</div>
              ${canTrik && this.showTrik ? trikHTML(ref.g) : ""}
              <div class="q-text">${M(q.t)}</div>
              ${opsiHTML(q, i => { let cls = my === i ? "sel" : ""; if (reveal) cls = LETTERS[i] === q.k ? "correct" : my === i ? "wrong" : ""; return `data-opt="${i}" class="${cls}" ${reveal ? "disabled" : ""}`; })}
              ${reveal ? `<div class="bahas ${LETTERS[my] === q.k ? "ok" : "bad"}"><b class="bahas-title">${LETTERS[my] === q.k ? "✅ Benar!" : `❌ Kurang tepat. Kunci: ${q.k}`}</b>${M(q.b)}${ref.g && TRIK[ref.g] && !this.showTrik ? `<p class="small muted mt8">💡 ${M(TRIK[ref.g].inti)}</p>` : ""}</div>` : ""}
              <div class="scratch-space" hidden><span>Kertas buram</span></div>
              <canvas class="ink"></canvas>
            </div>
            <div class="q-actions">
              <button class="btn" id="qPrev" ${r.idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
              <button class="btn ${r.flag[r.idx] ? "gold" : ""}" id="qFlag">${r.flag[r.idx] ? "★ Ragu-ragu" : "☆ Ragu-ragu"}</button>
              <button class="btn primary" id="qNext">${r.idx === n - 1 ? "Selesai ✓" : "Selanjutnya →"}</button>
            </div>
          </div>
          <div class="card nav-card">
            <b>Nomor soal</b>
            <div class="nav-grid">
              ${r.refs.map((_, i) => `<button type="button" data-go="${i}" class="${r.flag[i] ? "flag" : r.ans[i] !== null ? "ans" : ""} ${i === r.idx ? "cur" : ""}">${i + 1}</button>`).join("")}
            </div>
            <div class="legend"><span><i class="lg-ans"></i>dijawab</span><span><i class="lg-flag"></i>ragu-ragu</span><span><i></i>kosong</span></div>
            <p class="tiny muted kbd-hint">Keyboard: <kbd>A</kbd>–<kbd>E</kbd> jawab · <kbd>←</kbd><kbd>→</kbd> pindah · <kbd>R</kbd> ragu</p>
          </div>
        </div>`;
      const root = this.root();
      $$("[data-opt]", root).forEach(b => b.addEventListener("click", () => this.choose(Number(b.dataset.opt))));
      $$("[data-go]", root).forEach(b => b.addEventListener("click", () => this.go(Number(b.dataset.go))));
      $("#qPrev").addEventListener("click", () => this.go(r.idx - 1));
      $("#qNext").addEventListener("click", () => (r.idx === n - 1 ? this.finish(false) : this.go(r.idx + 1)));
      $("#qFlag").addEventListener("click", () => this.toggleFlag());
      $("#qFinish").addEventListener("click", () => this.finish(false));
      if ($("#trikToggle")) $("#trikToggle").addEventListener("click", () => { this.showTrik = !this.showTrik; this.renderRun(); });
      $("#inkToggle").addEventListener("click", () => { Ink.on = !Ink.on; this.renderRun(); });
      $$(".ink-tool[data-tool]", root).forEach(b => b.addEventListener("click", () => { Ink.tool = b.dataset.tool; if (b.dataset.color) Ink.color = b.dataset.color; $$(".ink-tool[data-tool]", root).forEach(x => x.classList.toggle("on", x === b)); }));
      $("#inkUndo").addEventListener("click", () => Ink.undo());
      $("#inkClear").addEventListener("click", () => Ink.clear());
      Ink.mount($("#qCard"), r.idx);
    },

    choose(i) {
      const r = this.run; if (!r) return;
      const q = getQ(r.refs[r.idx]);
      if (!q || i >= q.o.length || Ink.on) return;
      if (r.instant && r.ans[r.idx] !== null) return;
      r.ans[r.idx] = i; this.save(); this.renderRun();
    },
    go(i) { const r = this.run; if (!r || i < 0 || i >= r.refs.length) return; r.idx = i; this.save(); this.renderRun(); window.scrollTo({ top: 0 }); },
    toggleFlag() { const r = this.run; if (!r) return; r.flag[r.idx] = !r.flag[r.idx]; this.save(); this.renderRun(); },

    finish(auto, silent = false) {
      const r = this.run; if (!r) return;
      if (!auto) {
        const empty = r.ans.filter(a => a === null).length, flagged = r.flag.filter(Boolean).length;
        let msg = "Yakin selesai sekarang?";
        if (empty) msg += `\n\n⚠️ ${empty} soal masih KOSONG. Salah tidak dikurangi, lebih baik diisi!`;
        if (flagged) msg += `\n★ ${flagged} soal bertanda ragu-ragu.`;
        if (!confirm(msg)) return;
      }
      clearInterval(this.timerId);
      const id = Date.now();
      const perKat = {}, perSub = {};
      let benar = 0;
      const log = store.get("log", []);
      r.refs.forEach((ref, i) => {
        const q = getQ(ref); if (!q) return;
        const ok = r.ans[i] !== null && LETTERS[r.ans[i]] === q.k;
        perKat[q.kat] = perKat[q.kat] || { benar: 0, total: 0 }; perKat[q.kat].total++;
        const sk = ref.g || q.sub;
        perSub[sk] = perSub[sk] || { benar: 0, total: 0, nama: ref.g ? typeName(ref.g) : q.sub, g: ref.g || null }; perSub[sk].total++;
        if (ok) { benar++; perKat[q.kat].benar++; perSub[sk].benar++; }
        else log.push({ id: id + "-" + i, tgl: id, title: r.title, ref, no: i + 1, kat: q.kat, sub: q.sub, jawab: r.ans[i] === null ? "kosong" : LETTERS[r.ans[i]], kunci: q.k, jenis: r.ans[i] === null ? "W" : "", catatan: "" });
      });
      store.set("log", log.slice(-400));
      const attempt = { id, title: r.title, kind: r.kind, setId: r.setId, refs: r.refs, ans: r.ans, benar, total: r.refs.length,
        durasi: Math.round(((r.endAt ? Math.min(id, r.endAt) : id) - r.startAt) / 1000), perKat, perSub, back: r.back };
      const att = store.get("attempts", []); att.push(attempt); store.set("attempts", att.slice(-150));
      if (r.setId) tick(r.setId);
      store.del("examRun");
      this.run = null; this.resultId = id; this.onlyWrong = false;
      Ink.reset(); Ink.on = false;
      document.body.classList.remove("exam-mode");
      $("#navUjian").hidden = true;
      if (auto && !silent) alert("⏰ Waktu habis! Jawabanmu sudah dinilai.");
      if (currentPage === "ujian") { this.render(); window.scrollTo(0, 0); }
    },

    show(id) { this.resultId = id; this.onlyWrong = false; if (currentPage === "ujian") this.render(); else location.hash = "#/ujian"; },

    renderResult() {
      const a = store.get("attempts", []).find(x => x.id === this.resultId);
      if (!a) { this.resultId = null; return this.render(); }
      const qs = a.refs.map(getQ);
      const sk = skor(a), eq = setara(a), tg = target();
      const status = eq >= tg ? ["ok", `🎯 Mantap! Setara ${eq}, sudah mencapai target ${tg}.`] : eq >= 80 ? ["warn", `✅ Setara ${eq}: lolos passing grade TIU (80). Kejar target ${tg}, kurang ${Math.ceil((tg - eq) / 5)} soal benar lagi.`] : ["bad", `⚠️ Setara ${eq}: masih di bawah passing grade 80. Fokus ke jenis soal terlemah di bawah.`];
      const kats = Object.entries(a.perKat).map(([k, v]) =>
        `<div class="hbar"><span class="pill ${k}">${katLabel[k]}</span><div class="progress"><i style="width:${pct(v.benar, v.total)}%"></i></div><b class="small">${v.benar}/${v.total}</b></div>`).join("");
      const subs = Object.values(a.perSub || {}).sort((x, y) => x.benar / x.total - y.benar / y.total);
      const subRows = subs.map(s => `<tr><td>${esc(s.nama)}</td><td class="num">${s.benar}/${s.total}</td><td class="num"><b class="${pct(s.benar, s.total) >= 75 ? "ok-text" : pct(s.benar, s.total) >= 50 ? "" : "bad-text"}">${pct(s.benar, s.total)}%</b></td><td class="num">${s.g ? `<a class="btn sm" href="#/jenis?g=${s.g}">Latih</a>` : ""}</td></tr>`).join("");
      const items = qs.map((q, i) => {
        if (!q) return "";
        const my = a.ans[i];
        const ok = my !== null && LETTERS[my] === q.k;
        if (this.onlyWrong && ok) return "";
        const g = a.refs[i].g;
        return `<div class="review-item">
          <div class="q-no"><span class="pill dark">No. ${i + 1}</span><span class="pill ${q.kat}">${esc(q.sub)}</span>${ok ? '<span class="pill ok">✓ Benar</span>' : `<span class="pill bad">✗ ${my === null ? "Kosong" : "Salah"}</span>`}</div>
          <div class="q-text">${M(q.t)}</div>
          ${opsiHTML(q, j => `class="${LETTERS[j] === q.k ? "correct" : j === my ? "wrong" : ""}" tabindex="-1"`)}
          <div class="bahas"><b class="bahas-title">Pembahasan (kunci ${q.k}${my !== null ? `, jawabanmu ${LETTERS[my]}` : ""})</b>${M(q.b)}${!ok && g && TRIK[g] ? `<p class="small muted mt8">💡 ${M(TRIK[g].inti)} <a href="#/trik" data-trik="${g}">Trik lengkap →</a></p>` : ""}</div>
        </div>`;
      }).join("");
      const ring = (v, max) => { const p = clamp(v / max, 0, 1), R = 52, C = 2 * Math.PI * R; return `<svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="${R}" class="ring-bg"/><circle cx="60" cy="60" r="${R}" class="ring-fg ${status[0]}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/></svg>`; };
      this.root().innerHTML = `
        <div class="page-head"><span class="eyebrow">Hasil ${a.kind === "tryout" ? "tryout" : "latihan"}</span><h1>${esc(a.title)}</h1><p class="muted small">${fmtDate(a.id)} · durasi ${fmtTime(a.durasi)}</p></div>
        <div class="result-hero card">
          <div class="ring-wrap">${ring(sk, a.total * 5)}<div class="ring-txt"><b>${sk}</b><span>dari ${a.total * 5}</span></div></div>
          <div class="result-info">
            <div class="kv2"><span>Benar</span><b>${a.benar} / ${a.total} (${pct(a.benar, a.total)}%)</b></div>
            <div class="kv2"><span>Skor TIU</span><b>${sk}</b></div>
            <div class="kv2"><span>Rincian bobot</span><b class="small">${a.benar} benar × 5 = ${sk} · ${a.total - a.benar - a.ans.filter(x => x === null).length} salah × 0 · ${a.ans.filter(x => x === null).length} kosong × 0</b></div>
            ${a.total !== 35 ? `<div class="kv2"><span>Setara skala 35 soal</span><b>${eq} / 175</b></div>` : ""}
            <div class="kv2"><span>Passing grade · target</span><b>80 · ${tg}</b></div>
            <div class="kats">${kats}</div>
          </div>
        </div>
        <div class="callout ${status[0] === "ok" ? "" : status[0]}"><p>${status[1]} Soal yang salah sudah masuk <a href="#/log">Log Kesalahan</a>.</p></div>
        ${subs.length > 1 ? `<div class="card"><h3>Per jenis soal (terlemah di atas)</h3><div class="table-wrap"><table><tr><th>Jenis</th><th class="num">Benar</th><th class="num">%</th><th></th></tr>${subRows}</table></div></div>` : ""}
        <div class="btn-row" style="margin-bottom:16px">
          <a class="btn primary" href="${esc(a.back || "#/jenis")}">← Kembali</a>
          <a class="btn" href="#/riwayat">📈 Riwayat skor</a>
          <button class="btn" id="rFilter">${this.onlyWrong ? "Tampilkan semua soal" : "Tampilkan yang salah saja"}</button>
        </div>
        <div class="card"><h2>Pembahasan</h2>${items || '<p class="ok-text">Semua benar! 🎉</p>'}</div>`;
      $("#rFilter").addEventListener("click", () => { this.onlyWrong = !this.onlyWrong; this.renderResult(); });
      bindTrikLinks(this.root());
    },
  };

  document.addEventListener("keydown", e => {
    if (currentPage !== "ujian" || !Exam.run) return;
    if (e.target.matches("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toUpperCase(), li2 = LETTERS.indexOf(k);
    if (li2 >= 0) { Exam.choose(li2); e.preventDefault(); }
    else if (e.key >= "1" && e.key <= "5") { Exam.choose(Number(e.key) - 1); e.preventDefault(); }
    else if (e.key === "ArrowRight") { Exam.go(Exam.run.idx + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { Exam.go(Exam.run.idx - 1); e.preventDefault(); }
    else if (k === "R") { Exam.toggleFlag(); e.preventDefault(); }
  });

  // riwayat (dipakai banyak halaman)
  function historyTable(filterFn, limit = 15, del = false) {
    const att = store.get("attempts", []).filter(filterFn).reverse().slice(0, limit);
    if (!att.length) return `<p class="muted">Belum ada.</p>`;
    return `<div class="table-wrap"><table class="hist"><tr><th>Waktu</th><th>Judul</th><th class="num">Benar</th><th class="num">Skor</th><th class="num">Setara /175</th><th class="num">Durasi</th><th></th></tr>${att.map(a =>
      `<tr><td>${fmtDate(a.id)}</td><td>${esc(a.title)}</td><td class="num">${a.benar}/${a.total}</td><td class="num"><b>${skor(a)}</b><span class="muted tiny"> /${a.total * 5}</span></td><td class="num"><span class="score-chip ${setara(a) >= target() ? "ok" : setara(a) >= 80 ? "warn" : "bad"}">${setara(a)}</span></td><td class="num">${fmtTime(a.durasi)}</td><td class="num nowrap"><button class="btn sm" data-view="${a.id}">Bahas</button>${del ? ` <button class="btn sm ghost danger" data-delatt="${a.id}" title="Hapus">✕</button>` : ""}</td></tr>`).join("")}</table></div>`;
  }
  function bindView(root) {
    $$("[data-view]", root).forEach(b => b.addEventListener("click", () => Exam.show(Number(b.dataset.view))));
  }
  function bindTrikLinks(root) {
    $$("[data-trik]", root).forEach(a => a.addEventListener("click", () => { store.set("trikFocus", a.dataset.trik); }));
  }

  // grafik batang skor (setara 175)
  function scoreChart(att) {
    if (!att.length) return `<div class="empty-chart"><p class="muted">Belum ada tryout. <a href="#/tryout">Mulai tryout pertama →</a></p></div>`;
    const tg = target();
    return `<div class="bars">${att.map(a => { const s = setara(a); return `<div class="b" title="${esc(a.title)} · ${fmtDate(a.id)}"><em>${s}</em><i class="${s >= tg ? "" : s >= 80 ? "warn" : "bad"}" style="height:${Math.max(2, (s / 175) * 100)}%"></i><small>${fmtDay(a.id)}</small></div>`; }).join("")}
      <div class="refline" style="bottom:${(tg / 175) * 100}%"><span>target ${tg}</span></div><div class="refline pg" style="bottom:${(80 / 175) * 100}%"><span>PG 80</span></div></div>`;
  }

  // =========================================================
  // LATIHAN PER JENIS
  // =========================================================
  const Jenis = {
    cfg() { return Object.assign({ n: 10, mode: "belajar", timer: 0 }, store.get("jenisCfg", {})); },
    stats() {
      const st = {};
      store.get("attempts", []).forEach(a => Object.values(a.perSub || {}).forEach(s => { if (!s.g) return; st[s.g] = st[s.g] || { b: 0, t: 0 }; st[s.g].b += s.benar; st[s.g].t += s.total; }));
      return st;
    },
    render(focus) {
      const c = this.cfg(), st = this.stats();
      const root = $("#jenisRoot");
      root.innerHTML = `
        <div class="page-head"><h1>🎯 Latihan per Jenis Soal</h1>
        <p class="muted">Pilih satu jenis soal. Soal dibuat otomatis oleh program, jadi variasinya tidak terbatas dan kuncinya dihitung pasti. Setiap kali mulai, soalnya baru.</p></div>
        <div class="card cfg-card">
          <div class="grid g3 mb0">
            <div class="field"><label for="jN">Jumlah soal</label><select id="jN">${[5, 10, 15, 20, 30].map(v => `<option ${c.n === v ? "selected" : ""}>${v}</option>`).join("")}</select></div>
            <div class="field"><label for="jMode">Mode</label><select id="jMode"><option value="belajar" ${c.mode === "belajar" ? "selected" : ""}>Belajar: pembahasan & trik langsung muncul</option><option value="ujian" ${c.mode === "ujian" ? "selected" : ""}>Ujian: dinilai di akhir</option></select></div>
            <div class="field"><label for="jTimer">Timer</label><select id="jTimer">${[[0, "Tanpa batas (stopwatch)"], [90, "90 detik/soal (santai)"], [60, "60 detik/soal"], [45, "45 detik/soal"], [30, "30 detik/soal (ngebut)"]].map(([v, l]) => `<option value="${v}" ${c.timer === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
          </div>
        </div>
        ${GRUP.map(g => `<div class="grp-head"><h2>${g.ic} ${g.nama}</h2><span class="muted small">${g.types.length} jenis</span></div><div class="grid g3">${g.types.filter(t => GEN.types[t]).map(t => {
          const T = GEN.types[t], s = st[t], acc = s ? pct(s.b, s.t) : null;
          return `<div class="card type-card ${focus === t ? "focus" : ""}" id="jt-${t}">
            <div class="tc-top"><h3>${esc(T.nama)}</h3>${CADANGAN.has(t) ? '<span class="pill">cadangan</span>' : ""}${t === "matriks" ? '<span class="pill new">baru</span>' : ""}</div>
            <p class="small muted">${esc(T.desc)}</p>
            ${TRIK[t] ? `<p class="small tc-trik">💡 ${M(TRIK[t].inti)}</p>` : ""}
            <div class="tc-stat">${s ? `<div class="progress thin"><i class="${acc >= 75 ? "" : acc >= 50 ? "warn" : "bad"}" style="width:${acc}%"></i></div><span class="small">${s.t} soal · akurasi <b>${acc}%</b></span>` : '<span class="small muted">Belum pernah dilatih</span>'}</div>
            <div class="btn-row"><button class="btn primary sm" data-start="${t}">Mulai →</button><button class="btn sm" data-trikbox="${t}">💡 Trik</button><button class="btn sm ghost" data-peek="${t}">Contoh</button></div>
          </div>`;
        }).join("")}</div>`).join("")}
        <div class="card"><h3>Riwayat latihan per jenis</h3>${historyTable(a => a.kind === "jenis" || a.kind === "acak", 12)}</div>
        <div id="peekBox" class="modal-wrap" hidden></div>`;
      const saveCfg = () => store.set("jenisCfg", { n: Number($("#jN").value), mode: $("#jMode").value, timer: Number($("#jTimer").value) });
      ["#jN", "#jMode", "#jTimer"].forEach(s => $(s).addEventListener("change", saveCfg));
      $$("[data-start]", root).forEach(b => b.addEventListener("click", () => {
        saveCfg(); const cf = this.cfg(), t = b.dataset.start;
        b.disabled = true; b.textContent = "Menyiapkan…";
        setTimeout(() => {
          const refs = buildRefs(t, cf.n);
          if (!Exam.start({ title: `Latihan: ${typeName(t)}`, kind: "jenis", refs, menit: cf.timer ? (cf.timer * cf.n) / 60 : 0, instant: cf.mode === "belajar", back: "#/jenis?g=" + t })) { b.disabled = false; b.textContent = "Mulai →"; }
        }, 20);
      }));
      const box = $("#peekBox");
      const openBox = html => { box.innerHTML = `<div class="modal" role="dialog">${html}</div>`; box.hidden = false; document.body.classList.add("modal-open"); $$("[data-close]", box).forEach(x => x.addEventListener("click", closeBox)); };
      const closeBox = () => { box.hidden = true; box.innerHTML = ""; document.body.classList.remove("modal-open"); };
      box.addEventListener("click", e => { if (e.target === box) closeBox(); });
      $$("[data-peek]", root).forEach(b => b.addEventListener("click", () => {
        const t = b.dataset.peek, q = getQ({ g: t, s: GEN.newSeed(), v: GEN.VER });
        openBox(`<div class="modal-head"><h3>Contoh: ${esc(typeName(t))}</h3><button class="icon-btn" data-close aria-label="Tutup">✕</button></div>
          <div class="q-text">${M(q.t)}</div>${opsiHTML(q, j => `class="${LETTERS[j] === q.k ? "correct" : ""}" tabindex="-1"`)}
          <details><summary>Lihat pembahasan (kunci ${q.k})</summary><div class="bahas">${M(q.b)}</div></details>
          <div class="btn-row mt8"><button class="btn primary" data-close data-go2="${t}">Latihan jenis ini →</button></div>`);
        const g2 = $("[data-go2]", box); if (g2) g2.addEventListener("click", () => $(`[data-start="${t}"]`, root).click());
      }));
      $$("[data-trikbox]", root).forEach(b => b.addEventListener("click", () => {
        const t = b.dataset.trikbox;
        openBox(`<div class="modal-head"><h3>💡 Trik: ${esc(typeName(t))}</h3><button class="icon-btn" data-close aria-label="Tutup">✕</button></div>${trikHTML(t)}<div class="btn-row mt8"><button class="btn primary" data-close data-go2="${t}">Latihan sekarang →</button></div>`);
        const g2 = $("[data-go2]", box); if (g2) g2.addEventListener("click", () => $(`[data-start="${t}"]`, root).click());
      }));
      bindView(root);
      if (focus && $("#jt-" + focus)) setTimeout(() => $("#jt-" + focus).scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    },
  };

  // =========================================================
  // TRYOUT TIU
  // =========================================================
  const Tryout = {
    cfg() { return Object.assign({ menit: 45, n: 35, waktu: "auto", menitKustom: 30, kats: ["verbal", "numerik", "figural"], cad: false }, store.get("toCfg", {})); },
    render() {
      const root = $("#tryoutRoot"), c = this.cfg();
      const att = store.get("attempts", []).filter(isTO);
      const best = att.length ? Math.max(...att.map(setara)) : null;
      const comp = BP35.map(([t, n]) => `<tr><td><span class="pill ${GEN.types[t].kat}">${katLabel[GEN.types[t].kat]}</span></td><td>${esc(typeName(t))}</td><td class="num">${n}</td></tr>`).join("");
      root.innerHTML = `
        <div class="page-head"><h1>🏁 Tryout TIU</h1>
        <p class="muted">Simulasi TIU dengan timer seperti CAT BKN. Paket soal dibuat baru setiap kali mulai, komposisinya mengikuti kisi-kisi. Di akhir kamu dapat skor, pembahasan, dan analisis per jenis soal.</p></div>
        <div class="callout"><p><b>Bobot nilai sama dengan SKD CPNS (TIU):</b> jawaban benar <b>+5</b>, salah <b>0</b>, tidak dijawab <b>0</b> (tidak ada pengurangan nilai). 35 soal → skor maksimal <b>175</b>, passing grade <b>80</b> (minimal 16 benar). Jadi jangan biarkan soal kosong: kalau ragu, tetap pilih jawaban.</p></div>
        <div class="grid g3">
          <div class="card mode-card featured">
            <span class="pill new">Standar SKD</span>
            <h3>Tryout Penuh</h3>
            <p class="mode-big">35 <small>soal</small></p>
            <p class="small muted">10 verbal · 15 numerik · 10 figural</p>
            <div class="field"><label for="toMenit">Waktu</label>
              <select id="toMenit">${[[45, "45 menit (disarankan)"], [40, "40 menit (ketat)"], [35, "35 menit (sangat ketat)"], [60, "60 menit (pemula)"]].map(([v, l]) => `<option value="${v}" ${c.menit === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
            <button class="btn primary block" id="toStart">Mulai Tryout Penuh →</button>
          </div>
          <div class="card mode-card">
            <span class="pill">Harian</span>
            <h3>Tryout Mini</h3>
            <p class="mode-big">15 <small>soal</small></p>
            <p class="small muted">Semua kelompok · 20 menit</p>
            <p class="small">Cocok untuk latihan rutin harian.</p>
            <button class="btn block" id="toMini">Mulai Tryout Mini →</button>
          </div>
          <div class="card mode-card">
            <span class="pill">Bebas atur</span>
            <h3>Tryout Kustom</h3>
            <div class="field"><label for="toN">Jumlah soal (5–110)</label><input type="number" id="toN" min="5" max="110" value="${c.n}"></div>
            <div class="field"><label for="toWaktu">Waktu</label><select id="toWaktu">
              ${[["auto", "Otomatis (±77 detik/soal, setara 45 menit/35 soal)"], ["60", "60 detik/soal"], ["kustom", "Atur sendiri (menit)"], ["none", "Tanpa batas waktu"]].map(([v, l]) => `<option value="${v}" ${c.waktu === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
            <div class="field" id="toMKWrap" ${c.waktu === "kustom" ? "" : "hidden"}><label for="toMK">Total waktu (menit)</label><input type="number" id="toMK" min="1" max="300" value="${c.menitKustom}"></div>
            <div class="chk-row">${["verbal", "numerik", "figural"].map(k => `<label class="chk"><input type="checkbox" value="${k}" data-kat ${c.kats.includes(k) ? "checked" : ""}> ${katLabel[k]}</label>`).join("")}</div>
            <label class="chk"><input type="checkbox" id="toCad" ${c.cad ? "checked" : ""}> Sertakan materi cadangan (analogi kata, ketidaksamaan)</label>
            <p class="small muted" id="toInfo"></p>
            <button class="btn block" id="toCustom">Mulai Tryout Kustom →</button>
          </div>
        </div>
        <div class="grid g2-1">
          <div class="card"><div class="card-head"><h3>📈 Perkembangan skor tryout</h3><span class="small muted">${att.length}× tryout · terbaik <b>${best ?? "–"}</b></span></div>${scoreChart(att.slice(-14))}<p class="tiny muted">Skor ditampilkan dalam skala 35 soal (maks 175).</p></div>
          <div class="card"><h3>Komposisi tryout penuh</h3><div class="table-wrap comp"><table><tr><th>Kelompok</th><th>Jenis</th><th class="num">Soal</th></tr>${comp}</table></div>
            <p class="tiny muted">Jumlah per jenis tidak diumumkan resmi; komposisi ini perkiraan dari pola soal tahun-tahun sebelumnya.</p></div>
        </div>
        <div class="card"><div class="card-head"><h3>Riwayat tryout</h3><a class="link-sm" href="#/riwayat">Lihat semua →</a></div>${historyTable(isTO, 10)}</div>`;
      const save = () => store.set("toCfg", { menit: Number($("#toMenit").value), n: clamp(Number($("#toN").value) || 35, 5, 110), waktu: $("#toWaktu").value, menitKustom: clamp(Number($("#toMK").value) || 30, 1, 300), kats: $$("[data-kat]", root).filter(x => x.checked).map(x => x.value), cad: $("#toCad").checked });
      const info = () => {
        const cc = this.cfg();
        if (!cc.kats.length) { $("#toInfo").textContent = "Pilih minimal satu kelompok."; return; }
        const menit = cc.waktu === "auto" ? Math.round((cc.n * 77) / 60) : cc.waktu === "60" ? cc.n : cc.waktu === "kustom" ? cc.menitKustom : 0;
        $("#toInfo").textContent = `${cc.n} soal · ${menit ? menit + " menit" : "tanpa batas waktu"} · ${compose(cc.n, cc.kats, cc.cad).length} jenis soal`;
      };
      $$("#toN, #toWaktu, #toMK, #toCad, [data-kat], #toMenit", root).forEach(el => el.addEventListener("change", () => { save(); $("#toMKWrap").hidden = $("#toWaktu").value !== "kustom"; info(); }));
      $("#toN").addEventListener("input", () => { save(); info(); });
      info();
      const go = (comp, menit, title, btn) => {
        btn.disabled = true; const old = btn.textContent; btn.textContent = "Menyiapkan soal…";
        setTimeout(() => { if (!Exam.start({ title, kind: "tryout", refs: buildFrom(comp), menit, instant: false, back: "#/tryout" })) { btn.disabled = false; btn.textContent = old; } }, 20);
      };
      $("#toStart").addEventListener("click", e => { save(); const m = Number($("#toMenit").value); go(BP35, m, `Tryout TIU Penuh (${m} menit)`, e.target); });
      $("#toMini").addEventListener("click", e => go(compose(15), 20, "Tryout TIU Mini", e.target));
      $("#toCustom").addEventListener("click", e => {
        save(); const cc = this.cfg();
        if (!cc.kats.length) return alert("Pilih minimal satu kelompok soal.");
        const menit = cc.waktu === "auto" ? (cc.n * 77) / 60 : cc.waktu === "60" ? cc.n : cc.waktu === "kustom" ? cc.menitKustom : 0;
        const kl = cc.kats.length === 3 ? "" : " · " + cc.kats.map(k => katLabel[k]).join("+");
        go(compose(cc.n, cc.kats, cc.cad), menit, `Tryout Kustom ${cc.n} soal${kl}`, e.target);
      });
      bindView(root);
    },
  };

  // =========================================================
  // PAKET SOAL TETAP
  // =========================================================
  // Paket Tryout Bersama: 35 soal dengan seed tetap (komposisi kisi-kisi, generator versi 2),
  // jadi semua orang yang membuka paket nomor sama mendapat soal yang persis sama.
  const PB_N = 12, PB_VER = 2;
  function pbRefs(p) {
    const seen = new Set(); let k = 0;
    return BP35.flatMap(([t, n]) => Array.from({ length: n }, () => {
      let s = (Math.imul(p, 2654435761) ^ Math.imul(++k, 40503) ^ 0x9e3779b9) >>> 0, q;
      for (let i = 0; i < 50; i++) { q = getQ({ g: t, s, v: PB_VER }); if (q && !seen.has(q.t)) break; s = (s + 1) >>> 0; }
      if (q) seen.add(q.t);
      return { g: t, s, v: PB_VER };
    }));
  }
  const Paket = {
    render() {
      const att = store.get("attempts", []);
      const cards = SOAL_SETS.map(s => {
        const mine = att.filter(a => a.setId === s.id);
        const best = mine.length ? Math.max(...mine.map(a => a.benar)) : null;
        const kats = [...new Set(s.soal.map(q => q.kat))].map(k => `<span class="pill ${k}">${katLabel[k]}</span>`).join(" ");
        return `<div class="card"><h3>${esc(s.nama)}</h3><p class="muted small">${esc(s.desk)}</p><p>${kats}</p>
          <p class="small">📝 ${s.soal.length} soal · ⏱️ ${s.menit} menit · ${best === null ? "belum pernah dikerjakan" : `🏆 terbaik <b>${best}/${s.soal.length}</b> (${mine.length}×)`}</p>
          <button class="btn primary" data-start="${s.id}">Mulai →</button></div>`;
      }).join("");
      $("#quizRoot").innerHTML = `
        <div class="page-head"><h1>📦 Paket Soal Tetap & Tryout Bersama</h1>
        <p class="muted">Soalnya selalu sama, cocok untuk mengukur kemajuan (bandingkan skor pertama dan berikutnya). Untuk soal yang selalu baru, pakai <a href="#/jenis">Latihan per Jenis</a> atau <a href="#/tryout">Tryout</a>.</p></div>
        <div class="grid g2">${cards}</div>
        <div class="card"><div class="card-head"><h3>🤝 Paket Tryout Bersama (35 soal · 45 menit)</h3></div>
          <p class="muted small">Soal di setiap paket <b>selalu sama</b> di HP/laptop mana pun, jadi bisa dikerjakan bareng teman lalu bandingkan skor. Komposisi sesuai kisi-kisi TIU (10 verbal · 15 numerik · 10 figural), bobot benar +5, salah/kosong 0, maks 175.</p>
          <div class="pb-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Array.from({ length: PB_N }, (_, i) => {
            const id = "pb" + (i + 1), mine = att.filter(a => a.setId === id), best = mine.length ? Math.max(...mine.map(a => a.benar)) * 5 : null;
            return `<button class="btn ${best === null ? "" : "ghost"}" data-pb="${i + 1}" style="flex-direction:column;align-items:flex-start;padding:10px 12px"><b>Paket ${String(i + 1).padStart(2, "0")}</b><span class="small muted">${best === null ? "belum dikerjakan" : `terbaik ${best}/175`}</span></button>`;
          }).join("")}</div></div>
        <div class="card"><h3>Riwayat</h3>${historyTable(a => a.kind === "paket" || /^pb\d/.test(a.setId || ""), 15)}</div>`;
      $$("[data-start]", $("#quizRoot")).forEach(b => b.addEventListener("click", () => {
        const s = getSet(b.dataset.start);
        Exam.start({ title: s.nama, kind: "paket", setId: s.id, refs: s.soal.map((_, i) => ({ set: s.id, i })), menit: s.menit, back: "#/latihan" });
      }));
      $$("[data-pb]", $("#quizRoot")).forEach(b => b.addEventListener("click", () => {
        const p = Number(b.dataset.pb);
        Exam.start({ title: `Tryout Bersama Paket ${String(p).padStart(2, "0")}`, kind: "tryout", setId: "pb" + p, refs: pbRefs(p), menit: 45, back: "#/latihan" });
      }));
      bindView($("#quizRoot"));
    },
  };

  // =========================================================
  // RIWAYAT & SKOR
  // =========================================================
  const Riwayat = {
    filter: "tryout",
    render() {
      const all = store.get("attempts", []);
      const f = this.filter;
      const fn = f === "semua" ? () => true : f === "tryout" ? isTO : f === "jenis" ? a => a.kind === "jenis" || a.kind === "acak" : a => a.kind === f;
      const list = all.filter(fn);
      const to = all.filter(isTO);
      const last5 = to.slice(-5);
      const avg5 = last5.length ? Math.round(last5.reduce((x, a) => x + setara(a), 0) / last5.length) : null;
      const totalQ = all.reduce((x, a) => x + a.total, 0), totalB = all.reduce((x, a) => x + a.benar, 0);
      const trend = to.length >= 2 ? setara(to[to.length - 1]) - setara(to[to.length - 2]) : null;
      $("#riwayatRoot").innerHTML = `
        <div class="page-head"><h1>📈 Riwayat & Skor</h1><p class="muted">Semua hasil latihan dan tryout tersimpan di browser ini. Skor TIU = jumlah benar × 5; untuk jumlah soal selain 35 ditampilkan juga <b>setara skala 35 soal</b> (maks 175).</p></div>
        <div class="grid g4">
          ${statCard("🏆", "Skor tryout terbaik", to.length ? Math.max(...to.map(setara)) : "–", "skala 175")}
          ${statCard("📊", "Rata-rata 5 tryout terakhir", avg5 ?? "–", `target ${target()}`)}
          ${statCard("📈", "Perubahan terakhir", trend === null ? "–" : (trend > 0 ? "+" : "") + trend, "vs tryout sebelumnya")}
          ${statCard("✍️", "Total soal dikerjakan", nf(totalQ), `akurasi ${pct(totalB, totalQ)}%`)}
        </div>
        <div class="card"><div class="card-head"><h3>Grafik skor tryout</h3><span class="small muted">${to.length} tryout</span></div>${scoreChart(to.slice(-20))}</div>
        <div class="card">
          <div class="card-head"><div class="seg">${[["tryout", "Tryout"], ["jenis", "Latihan per jenis"], ["paket", "Paket"], ["semua", "Semua"]].map(([v, l]) => `<button class="${f === v ? "on" : ""}" data-f="${v}">${l}</button>`).join("")}</div>
            <button class="btn sm ghost danger" id="rwClear" ${all.length ? "" : "disabled"}>Hapus semua riwayat</button></div>
          ${historyTable(fn, 200, true)}
          ${list.length ? `<p class="tiny muted">Menampilkan ${Math.min(200, list.length)} dari ${list.length} hasil.</p>` : ""}
        </div>`;
      const root = $("#riwayatRoot");
      $$("[data-f]", root).forEach(b => b.addEventListener("click", () => { this.filter = b.dataset.f; this.render(); }));
      $$("[data-delatt]", root).forEach(b => b.addEventListener("click", () => { if (!confirm("Hapus hasil ini dari riwayat?")) return; store.set("attempts", store.get("attempts", []).filter(a => a.id !== Number(b.dataset.delatt))); this.render(); }));
      $("#rwClear").addEventListener("click", () => { if (confirm("Hapus SEMUA riwayat latihan & tryout? Tidak bisa dibatalkan.")) { store.set("attempts", []); this.render(); } });
      bindView(root);
    },
  };
  function statCard(ic, lbl, val, sub) { return `<div class="card stat"><span class="stat-ic">${ic}</span><div class="lbl">${lbl}</div><div class="val">${val}</div><div class="sub">${sub}</div></div>`; }

  // =========================================================
  // BERANDA
  // =========================================================
  function renderCountdown() {
    const el = $("#countdown"); if (!el) return;
    const tgl = store.get("tglUjian", "");
    if (!tgl) { el.innerHTML = `<span class="sub">Isi tanggal ujianmu untuk hitung mundur.</span>`; return; }
    let ms = new Date(tgl + "T07:00:00") - new Date();
    if (ms <= 0) { el.innerHTML = `<span class="sub">🔥 Hari ujian sudah tiba/lewat. Semangat!</span>`; return; }
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5);
    el.innerHTML = `<div><b>${d}</b><span>hari</span></div><div><b>${h}</b><span>jam</span></div><div><b>${(d / 7).toFixed(1)}</b><span>minggu</span></div>`;
  }
  setInterval(renderCountdown, 60000);
  $("#setTarget").value = target();
  $("#setTarget").addEventListener("change", e => { store.set("target", clamp(Math.round((Number(e.target.value) || 125) / 5) * 5, 80, 175)); e.target.value = target(); renderDashboard(); });
  $("#setTgl").value = store.get("tglUjian", "");
  $("#setTgl").addEventListener("change", e => { store.set("tglUjian", e.target.value); renderCountdown(); });
  $("#quickStart").addEventListener("click", () => Exam.start({ title: "Latihan Cepat (acak)", kind: "acak", refs: buildFrom(compose(10)), menit: 0, instant: true, back: "#/beranda" }));

  function renderDashboard() {
    renderCountdown();
    const tg = target();
    $("#targetInfo").textContent = `= ${tg / 5} dari 35 soal benar · PG 80`;
    const att = store.get("attempts", []), to = att.filter(isTO);
    const last = to[to.length - 1];
    const best = to.length ? Math.max(...to.map(setara)) : null;
    const last5 = to.slice(-5), avg5 = last5.length ? Math.round(last5.reduce((x, a) => x + setara(a), 0) / last5.length) : null;
    const totalQ = att.reduce((x, a) => x + a.total, 0), totalB = att.reduce((x, a) => x + a.benar, 0);
    $("#dashStats").innerHTML =
      statCard("🏁", "Tryout terakhir", last ? setara(last) : "–", last ? `${last.benar}/${last.total} benar · ${fmtDay(last.id)}` : "belum ada tryout") +
      statCard("🏆", "Skor terbaik", best ?? "–", best === null ? "skala 175" : best >= tg ? "✅ target tercapai" : `kurang ${tg - best} dari target`) +
      statCard("📊", "Rata-rata 5 terakhir", avg5 ?? "–", `target ${tg} · PG 80`) +
      statCard("✍️", "Soal dikerjakan", nf(totalQ), `akurasi ${pct(totalB, totalQ)}%`);
    $("#dashChart").innerHTML = scoreChart(to.slice(-12));
    const kat = {};
    att.forEach(a => Object.entries(a.perKat || {}).forEach(([k, v]) => { kat[k] = kat[k] || { b: 0, t: 0 }; kat[k].b += v.benar; kat[k].t += v.total; }));
    $("#dashKat").innerHTML = ["verbal", "numerik", "figural"].map(k => { const v = kat[k] || { b: 0, t: 0 }, p = pct(v.b, v.t); return `<div class="kat-row"><div class="kat-top"><span class="pill ${k}">${katLabel[k]}</span><b>${v.t ? p + "%" : "–"}</b></div><div class="progress"><i class="${p >= 75 ? "" : p >= 50 ? "warn" : "bad"}" style="width:${v.t ? p : 0}%"></i></div><span class="tiny muted">${v.t} soal dikerjakan</span></div>`; }).join("") +
      `<p class="tiny muted">Target aman: akurasi ≥ ${pct(tg / 5, 35)}% di setiap kelompok.</p>`;
    const st = Jenis.stats();
    const weak = Object.entries(st).filter(([, v]) => v.t >= 3).sort((a, b) => a[1].b / a[1].t - b[1].b / b[1].t).slice(0, 5);
    $("#dashWeak").innerHTML = weak.length
      ? weak.map(([g, v]) => `<div class="weak-row"><span class="small">${esc(typeName(g))}</span><div class="progress thin"><i class="${pct(v.b, v.t) < 50 ? "bad" : pct(v.b, v.t) < 75 ? "warn" : ""}" style="width:${pct(v.b, v.t)}%"></i></div><b class="small">${pct(v.b, v.t)}%</b><a class="btn sm" href="#/jenis?g=${g}">Latih</a></div>`).join("") + `<p class="tiny muted">Akurasi per jenis soal (minimal 3 soal), terendah di atas.</p>`
      : `<p class="muted">Belum cukup data. Kerjakan tryout atau beberapa latihan dulu.</p>`;
    const run = Exam.run;
    $("#dashRun").innerHTML = run ? `<div class="callout warn"><p>⏳ Ada ujian yang belum selesai: <b>${esc(run.title)}</b>. <a href="#/ujian">Lanjutkan →</a></p></div>` : "";
  }

  // =========================================================
  // KALKULATOR SKD
  // =========================================================
  function calc() {
    const v = (s, a, b) => clamp(Number($(s).value) || 0, a, b);
    const twk = v("#cTwk", 0, 30) * 5, tiu = v("#cTiu", 0, 35) * 5, tkp = v("#cTkp", 0, 225), tgt = Number($("#cTarget").value) || 0;
    const tot = twk + tiu + tkp;
    const row = (n, val, max, pg) => `<tr><td>${n}</td><td class="num"><b>${val}</b> <span class="muted tiny">/ ${max}</span></td><td class="num">${pg}</td><td>${val >= pg ? '<span class="pill ok">Lolos</span>' : `<span class="pill bad">Kurang ${pg - val}</span>`}</td></tr>`;
    const allPass = twk >= 65 && tiu >= 80 && tkp >= 166;
    $("#calcOut").innerHTML = `<div class="table-wrap"><table><tr><th>Subtes</th><th class="num">Skor</th><th class="num">PG</th><th>Status</th></tr>
      ${row("TWK", twk, 150, 65)}${row("TIU", tiu, 175, 80)}${row("TKP", tkp, 225, 166)}
      <tr class="hl"><td><b>Total</b></td><td class="num"><b>${tot}</b> <span class="muted tiny">/ 550</span></td><td class="num">${tgt ? tgt + " (target)" : "—"}</td><td>${tgt ? (tot >= tgt ? '<span class="pill ok">Target tercapai 🎉</span>' : `<span class="pill bad">Kurang ${tgt - tot}</span>`) : ""}</td></tr></table></div>
      <div class="callout ${allPass ? "" : "bad"}"><p>${allPass ? "✅ Lolos semua passing grade." : "❌ Belum lolos semua passing grade. Satu subtes di bawah PG = gugur, walau totalnya tinggi."}</p></div>`;
  }
  ["#cTwk", "#cTiu", "#cTkp", "#cTarget"].forEach(s => $(s).addEventListener("input", calc));
  $("#cFromTo").addEventListener("click", () => { const to = store.get("attempts", []).filter(isTO); if (!to.length) return alert("Belum ada tryout."); $("#cTiu").value = setara(to[to.length - 1]) / 5; calc(); });

  // =========================================================
  // CHECKLIST (sebagian otomatis)
  // =========================================================
  const typeOK = (g, n, p) => () => { const s = Jenis.stats()[g]; return !!s && s.t >= n && pct(s.b, s.t) >= p; };
  const toList = () => store.get("attempts", []).filter(a => isTO(a) && a.total === 35);
  const CHECK = [
    ["awal", "Kerjakan tryout TIU pertama (skor awal)", () => store.get("attempts", []).some(isTO)],
    ["kuadrat", "Hafal kuadrat 11–30", null],
    ["pecahan", "Hafal tabel pecahan ↔ persen", null],
    ["drill", "Hitung Cepat: sesi 20 soal ≥ 90% benar", () => store.get("drillHist", []).some(h => h.total >= 20 && h.benar / h.total >= 0.9)],
    ["silogisme", "Silogisme: 20 soal, akurasi ≥ 85%", typeOK("silogisme", 20, 85)],
    ["deret", "Deret angka: 30 soal, akurasi ≥ 85%", typeOK("deret", 30, 85)],
    ["pk", "Perbandingan kuantitatif: 15 soal, ≥ 80%", typeOK("pk", 15, 80)],
    ["perbandingan", "Senilai & tidak senilai: 15 soal, ≥ 80%", typeOK("perbandingan", 15, 80)],
    ["kecukupan", "Kecukupan data: 15 soal, ≥ 80%", typeOK("kecukupan", 15, 80)],
    ["cerita", "Soal cerita: 20 soal, ≥ 75%", typeOK("cerita", 20, 75)],
    ["induktif", "Penalaran induktif: 15 soal, ≥ 80%", typeOK("induktif", 15, 80)],
    ["analitis", "Analitis: 15 soal, ≥ 70%", typeOK("analitis", 15, 70)],
    ["matriks", "Penalaran matriks: 20 soal, ≥ 75%", typeOK("matriks", 20, 75)],
    ["serial", "Serial gambar: 20 soal, ≥ 75%", typeOK("serial", 20, 75)],
    ["set01", "Kerjakan Paket TIU Set 01", () => store.get("attempts", []).some(a => a.setId === "set01")],
    ["to100", "Tryout penuh (35 soal) ≥ 100", () => toList().some(a => skor(a) >= 100)],
    ["toTarget", "Tryout penuh ≥ target skormu", () => toList().some(a => skor(a) >= target())],
    ["to3", "3 tryout penuh terakhir semuanya ≥ target", () => { const l = toList().slice(-3); return l.length === 3 && l.every(a => skor(a) >= target()); }],
  ];
  function renderChecklist() {
    const chk = store.get("checklist", {});
    let done = 0;
    $("#checklist").innerHTML = CHECK.map(([k, label, auto]) => {
      const a = auto ? auto() : false, on = a || !!chk[k];
      if (on) done++;
      return `<label class="${on ? "done" : ""}"><input type="checkbox" data-key="${k}" ${on ? "checked" : ""} ${a ? "disabled" : ""}><span>${esc(label)}</span>${a ? '<span class="pill ok">otomatis ✓</span>' : auto ? '<span class="pill">otomatis</span>' : ""}</label>`;
    }).join("");
    $("#planBar").style.width = (done / CHECK.length) * 100 + "%";
  }
  $("#checklist").addEventListener("change", e => {
    const b = e.target; if (!b.dataset.key) return;
    const chk = store.get("checklist", {}); chk[b.dataset.key] = b.checked; store.set("checklist", chk); renderChecklist();
  });
  function tick(key) { const chk = store.get("checklist", {}); chk[key] = true; store.set("checklist", chk); }

  // =========================================================
  // HALAMAN TRIK
  // =========================================================
  function renderTrik() {
    const focus = store.get("trikFocus", null); store.del("trikFocus");
    $("#trikRoot").innerHTML = `<div class="chip-nav">${GRUP.map(g => g.types.map(t => `<a href="#/trik" data-jump="${t}" class="chip">${esc(typeName(t))}</a>`).join("")).join("")}</div>` +
      GRUP.map(g => `<div class="grp-head"><h2>${g.ic} ${g.nama}</h2></div>${g.types.filter(t => TRIK[t]).map(t => `
        <div class="card trik-card" id="tr-${t}">
          <div class="card-head"><h3>${esc(typeName(t))} ${CADANGAN.has(t) ? '<span class="pill">cadangan</span>' : ""}</h3><a class="btn sm primary" href="#/jenis?g=${t}">Latih →</a></div>
          ${trikHTML(t)}
        </div>`).join("")}`).join("");
    $$("[data-jump]", $("#trikRoot")).forEach(a => a.addEventListener("click", e => { e.preventDefault(); const el = $("#tr-" + a.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    if (focus && $("#tr-" + focus)) setTimeout(() => { const el = $("#tr-" + focus); el.classList.add("focus"); el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  }

  // =========================================================
  // HITUNG CEPAT (DRILL)
  // =========================================================
  const PECAHAN = [[1, 2, 50], [1, 3, 33.33], [2, 3, 66.67], [1, 4, 25], [3, 4, 75], [1, 5, 20], [1, 6, 16.67], [1, 7, 14.29], [1, 8, 12.5], [3, 8, 37.5], [5, 8, 62.5], [7, 8, 87.5], [1, 9, 11.11], [1, 12, 8.33], [1, 16, 6.25], [1, 20, 5]];
  const DRILL_TYPES = {
    kuadrat: { nama: "Kuadrat 11–30", gen() { const n = rand(11, 30), t = Math.floor(n / 10); return { q: `${n}²`, a: n * n, hint: n % 10 === 5 ? `Akhiran 5: ${t}×${t + 1} = ${t * (t + 1)}, tempel 25` : `Hafalkan: ${n}² = ${n * n}` }; } },
    persen: { nama: "Pecahan → persen", gen() { const [p, q, v] = pick(PECAHAN); return { q: `${p}/${q} = …%`, a: v, tol: 0.06, hint: `${p}/${q} = ${String(v).replace(".", ",")}%` }; } },
    kali25: { nama: "× 5 / × 25 / × 125", gen() { const m = pick([5, 25, 125]), n = m === 125 ? rand(2, 24) * 4 : rand(12, 98); const tr = { 5: "× 10 ÷ 2", 25: "× 100 ÷ 4", 125: "× 1000 ÷ 8" }[m]; return { q: `${n} × ${m}`, a: n * m, hint: `${n} ${tr} = ${nf(n * m)}` }; } },
    kali11: { nama: "× 11", gen() { const n = rand(12, 98); return { q: `${n} × 11`, a: n * 11, hint: `${Math.floor(n / 10)} | ${Math.floor(n / 10)}+${n % 10} | ${n % 10} → ${nf(n * 11)} (simpan jika ≥ 10)` }; } },
    dekat100: { nama: "Dekat 100", gen() { const a = rand(88, 99), b = rand(88, 99), da = 100 - a, db = 100 - b; return { q: `${a} × ${b}`, a: a * b, hint: `(${a} − ${db}) × 100 + ${da}×${db} = ${(a - db) * 100} + ${da * db} = ${nf(a * b)}` }; } },
    selisih: { nama: "a² − b²", gen() { const a = rand(25, 90), b = rand(10, a - 5); return { q: `${a}² − ${b}²`, a: a * a - b * b, hint: `(${a}+${b})(${a}−${b}) = ${a + b} × ${a - b} = ${nf(a * a - b * b)}` }; } },
    persenDari: { nama: "a% dari b", gen() { const a = pick([4, 8, 12, 16, 24, 28, 32, 36, 44, 48]), b = pick([25, 50, 75, 125]); return { q: `${a}% dari ${b}`, a: (a * b) / 100, hint: `Balik: ${b}% dari ${a} = ${String((a * b) / 100).replace(".", ",")}` }; } },
    akar: { nama: "Akar kuadrat", gen() { const n = rand(11, 30); return { q: `√${n * n}`, a: n, hint: `${n}² = ${n * n}` }; } },
  };
  const Drill = {
    s: null,
    render() {
      if (this.s && this.s.active) return this.renderQ();
      const sel = store.get("drillTypes", Object.keys(DRILL_TYPES)), best = store.get("drillBest", null), hist = store.get("drillHist", []);
      $("#drillRoot").innerHTML = `
        <div class="card"><h3>Pilih jenis soal</h3>
          <div class="chk-grid" id="dTypes">${Object.entries(DRILL_TYPES).map(([k, t]) => `<label class="chk"><input type="checkbox" value="${k}" ${sel.includes(k) ? "checked" : ""}> ${t.nama}</label>`).join("")}</div>
          <div class="btn-row" style="margin-top:14px;align-items:center"><select id="dLen"><option value="10">10 soal</option><option value="20" selected>20 soal</option><option value="40">40 soal</option></select><button class="btn primary" id="dStart">Mulai ⚡</button></div>
          <p class="small muted" style="margin-top:10px">Tulis angkanya saja, desimal boleh pakai koma. Tekan <kbd>Enter</kbd>/OK untuk menjawab.</p></div>
        <div class="card"><h3>Rekor & riwayat</h3>
          ${best ? `<p>🏆 Terbaik: <b>${best.benar}/${best.total}</b>, rata-rata <b>${best.avg.toFixed(1)} detik</b>/soal</p>` : '<p class="muted">Belum ada sesi.</p>'}
          ${hist.length ? `<div class="table-wrap"><table><tr><th>Waktu</th><th class="num">Benar</th><th class="num">Rata-rata</th></tr>${hist.slice().reverse().slice(0, 10).map(h => `<tr><td>${fmtDate(h.id)}</td><td class="num">${h.benar}/${h.total}</td><td class="num">${h.avg.toFixed(1)} dtk</td></tr>`).join("")}</table></div>` : ""}</div>`;
      $("#dStart").addEventListener("click", () => {
        const types = $$("#dTypes input:checked").map(i => i.value);
        if (!types.length) return alert("Pilih minimal satu jenis soal.");
        store.set("drillTypes", types);
        this.s = { active: true, types, total: Number($("#dLen").value), i: 0, benar: 0, times: [], cur: null, t0: 0, waiting: false };
        this.next();
      });
    },
    next() { const s = this.s; if (s.i >= s.total) return this.end(); s.cur = DRILL_TYPES[pick(s.types)].gen(); s.t0 = performance.now(); s.waiting = false; this.renderQ(); },
    renderQ() {
      const s = this.s;
      $("#drillRoot").innerHTML = `<div class="card">
          <div class="btn-row" style="justify-content:space-between;align-items:center"><span class="pill dark">Soal ${s.i + 1} / ${s.total}</span><span class="pill ok">✓ ${s.benar}</span><button class="btn sm ghost danger" id="dStop">Hentikan</button></div>
          <div class="progress" style="margin-top:12px"><i style="width:${(s.i / s.total) * 100}%"></i></div>
          <div class="drill-q">${M(esc(s.cur.q))}</div>
          <div class="drill-in"><input type="text" inputmode="decimal" id="dIn" autocomplete="off" placeholder="jawaban"><button class="btn primary" id="dGo">OK</button></div>
          <div class="drill-fb" id="dFb"></div></div>`;
      const inp = $("#dIn"); inp.focus();
      const submit = () => {
        if (s.waiting) return this.next();
        const raw = inp.value.trim().replace(/\./g, "").replace(",", ".");
        if (raw === "") return;
        const ok = Math.abs(Number(raw) - s.cur.a) <= (s.cur.tol || 0.0001);
        const dt = (performance.now() - s.t0) / 1000;
        s.times.push(dt); s.i++;
        if (ok) { s.benar++; $("#dFb").innerHTML = `<span class="pill ok">✓ Benar · ${dt.toFixed(1)} dtk</span>`; s.waiting = true; setTimeout(() => { if (s.waiting && this.s === s) this.next(); }, 450); }
        else { $("#dFb").innerHTML = `<span class="pill bad">✗ Jawaban: ${nf(s.cur.a)}</span><p class="small" style="margin-top:6px">💡 ${M(esc(s.cur.hint))}</p><p class="small muted">Tekan Enter/OK untuk lanjut</p>`; s.waiting = true; inp.readOnly = true; }
      };
      $("#dGo").addEventListener("click", submit);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); submit(); } });
      $("#dStop").addEventListener("click", () => { this.s = null; this.render(); });
    },
    end() {
      const s = this.s; s.active = false;
      const avg = s.times.reduce((x, y) => x + y, 0) / s.times.length;
      const rec = { id: Date.now(), benar: s.benar, total: s.total, avg };
      const hist = store.get("drillHist", []); hist.push(rec); store.set("drillHist", hist.slice(-100));
      const best = store.get("drillBest", null);
      const isBest = !best || rec.benar / rec.total > best.benar / best.total || (rec.benar / rec.total === best.benar / best.total && avg < best.avg);
      if (isBest) store.set("drillBest", rec);
      $("#drillRoot").innerHTML = `<div class="card center"><div class="muted">Hasil sesi</div><div class="score-big">${s.benar}/${s.total}</div>
          <p>Rata-rata <b>${avg.toFixed(1)} detik</b>/soal ${isBest ? '<span class="pill ok">🏆 Rekor baru!</span>' : ""}</p>
          <p class="muted small">${avg <= 5 ? "Sudah refleks! Pertahankan." : avg <= 10 ? "Bagus. Ulangi sampai rata-rata ≤ 5 detik." : "Ulangi hafalan di Materi Numerik, lalu coba lagi."}</p>
          <div class="btn-row center-row"><button class="btn primary" id="dAgain">Lagi ⚡</button><a class="btn" href="#/numerik">Materi numerik</a></div></div>`;
      this.s = null;
      $("#dAgain").addEventListener("click", () => this.render());
    },
  };

  // =========================================================
  // LOG KESALAHAN
  // =========================================================
  let logFilter = "semua";
  function renderLog() {
    const log = store.get("log", []);
    const subs = [...new Set(log.map(e => e.sub))];
    const rows = log.filter(e => logFilter === "semua" || e.sub === logFilter || e.jenis === logFilter).slice().reverse().slice(0, 150);
    const SUBS = ["Silogisme", "Penalaran induktif", "Analitis", "Analogi kata", "Berhitung", "Pecahan", "Deret", "Perbandingan kuantitatif", "Persamaan/aljabar", "Soal cerita", "Senilai & tidak senilai", "Geometri", "Peluang", "Kecukupan data", "Penyajian data", "Serial", "Analogi gambar", "Penalaran matriks"];
    $("#logRoot").innerHTML = `
      <div class="card"><div class="btn-row" style="align-items:center;justify-content:space-between">
        <div class="btn-row" style="align-items:center"><label class="small muted" for="lFilter">Filter:</label>
          <select id="lFilter"><option value="semua">Semua (${log.length})</option>
            <optgroup label="Sub-materi">${subs.map(s => `<option value="${esc(s)}" ${logFilter === s ? "selected" : ""}>${esc(s)} (${log.filter(e => e.sub === s).length})</option>`).join("")}</optgroup>
            <optgroup label="Jenis">${["K", "H", "W", "J"].map(j => `<option value="${j}" ${logFilter === j ? "selected" : ""}>Jenis ${j}</option>`).join("")}</optgroup></select></div>
        <div class="btn-row"><button class="btn sm" id="lExport" ${log.length ? "" : "disabled"}>⬇️ Unduh CSV</button><button class="btn sm ghost danger" id="lClear" ${log.length ? "" : "disabled"}>Hapus semua</button></div>
      </div></div>
      ${rows.length ? rows.map(e => {
        const q = e.ref ? getQ(e.ref) : null;
        return `<div class="card" data-id="${esc(e.id)}">
          <div class="q-no" style="flex-wrap:wrap"><span class="pill ${e.kat || ""}">${esc(e.sub)}</span><span class="small muted">${esc(e.title || e.setNama || "Manual")}${e.no ? " · No. " + e.no : ""} · ${fmtDate(e.tgl)}</span>
            ${e.kunci ? `<span class="pill bad">jawabanmu ${esc(e.jawab)}</span><span class="pill ok">kunci ${esc(e.kunci)}</span>` : ""}</div>
          <div class="log-row">
            <select data-f="jenis"><option value="">Jenis…</option>${[["K", "K: konsep"], ["H", "H: hitung/teliti"], ["W", "W: waktu"], ["J", "J: jebakan"]].map(([v, l]) => `<option value="${v}" ${e.jenis === v ? "selected" : ""}>${l}</option>`).join("")}</select>
            <input type="text" data-f="catatan" placeholder="Kenapa salah? Cara benarnya?" value="${esc(e.catatan)}">
            <button class="btn sm ghost danger" data-del title="Hapus">✕</button></div>
          ${q ? `<details><summary>Lihat soal & pembahasan</summary><div class="q-text">${M(q.t)}</div>${opsiHTML(q, j => `class="${LETTERS[j] === q.k ? "correct" : LETTERS[j] === e.jawab ? "wrong" : ""}" tabindex="-1"`)}<div class="bahas">${M(q.b)}</div></details>` : ""}
        </div>`;
      }).join("") : `<div class="card"><p class="muted">Belum ada catatan${logFilter !== "semua" ? " untuk filter ini" : ""}. Soal yang salah dari latihan/tryout masuk ke sini otomatis.</p></div>`}
      <div class="card"><h3>➕ Tambah catatan manual</h3><p class="small muted">Untuk soal dari tryout/aplikasi lain.</p>
        <div class="grid g3">
          <div class="field"><label for="mSrc">Sumber</label><input type="text" id="mSrc" placeholder="mis. TO aplikasi X #3"></div>
          <div class="field"><label for="mSub">Sub-materi</label><select id="mSub">${SUBS.map(x => `<option>${x}</option>`).join("")}</select></div>
          <div class="field"><label for="mJenis">Jenis</label><select id="mJenis"><option value="K">K: konsep</option><option value="H">H: hitung/teliti</option><option value="W">W: waktu</option><option value="J">J: jebakan</option></select></div>
        </div>
        <div class="field" style="margin-top:10px"><label for="mNote">Catatan</label><input type="text" id="mNote" placeholder="Apa yang salah & cara benarnya"></div>
        <button class="btn primary" id="mAdd" style="margin-top:12px">Simpan</button></div>`;
    $("#lFilter").addEventListener("change", e => { logFilter = e.target.value; renderLog(); });
    $$("#logRoot [data-id]").forEach(card => {
      const id = card.dataset.id;
      const upd = (f, v) => { const l = store.get("log", []); const it = l.find(x => x.id === id); if (it) { it[f] = v; store.set("log", l); } };
      $("[data-f=jenis]", card).addEventListener("change", e => upd("jenis", e.target.value));
      $("[data-f=catatan]", card).addEventListener("change", e => upd("catatan", e.target.value));
      $("[data-del]", card).addEventListener("click", () => { store.set("log", store.get("log", []).filter(x => x.id !== id)); renderLog(); });
    });
    $("#lClear").addEventListener("click", () => { if (confirm("Hapus semua catatan kesalahan?")) { store.set("log", []); renderLog(); } });
    $("#lExport").addEventListener("click", () => {
      const head = ["tanggal", "sumber", "no", "kelompok", "sub_materi", "jawaban", "kunci", "jenis", "catatan"];
      const qq = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const lines = [head.join(",")].concat(store.get("log", []).map(e => [new Date(e.tgl).toLocaleString("id-ID"), e.title || e.setNama, e.no, e.kat, e.sub, e.jawab, e.kunci, e.jenis, e.catatan].map(qq).join(",")));
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" })); a.download = "log_kesalahan_tiu.csv"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $("#mAdd").addEventListener("click", () => {
      const note = $("#mNote").value.trim(); if (!note) return alert("Isi catatannya dulu.");
      const sub = $("#mSub").value;
      const kat = ["Silogisme", "Penalaran induktif", "Analitis", "Analogi kata"].includes(sub) ? "verbal" : ["Serial", "Analogi gambar", "Penalaran matriks"].includes(sub) ? "figural" : "numerik";
      const l = store.get("log", []); l.push({ id: "m" + Date.now(), tgl: Date.now(), title: $("#mSrc").value.trim() || "Manual", kat, sub, jenis: $("#mJenis").value, catatan: note });
      store.set("log", l); renderLog();
    });
  }

  // ---------- Mulai ----------
  Exam.init();
  route();
})();
