/* Matter Lab engine: renders stations from content.js, locks answers, scores, logs to the Apps Script endpoint. */
(function () {
  "use strict";
  const LAB = window.LAB;
  const ENDPOINT = (window.MATTER_LAB_CONFIG || {}).ENDPOINT || "";
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const app = $("#app");

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  let user = store.get("ml:user", null);
  const stKey = sid => "ml:" + user.name + "|" + user.period + ":" + sid;

  /* ---------- read aloud ---------- */
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g, "blank").replace(/₂/g, "2").replace(/₃/g, "3").replace(/₄/g, "4"));
    u.rate = 0.92;
    speechSynthesis.speak(u);
  }
  const spk = text => `<button class="speak noprint" type="button" title="Read aloud" data-say="${esc(text)}">🔊</button>`;
  document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); });

  /* ---------- particle models ---------- */
  const EL = {
    C: "#c9ccd1", O: "#f6b3ab", H: "#b9d8f2", N: "#cdb8ea", Na: "#f3d27a", Cl: "#a9dcaf",
    He: "#fff2c7", Cu: "#e2a173", Sn: "#d7d7cf", Fe: "#d39a6c"
  };
  const ELNAME = { C: "carbon", O: "oxygen", H: "hydrogen", N: "nitrogen", Na: "sodium", Cl: "chlorine", He: "helium", Cu: "copper", Sn: "tin", Fe: "iron" };
  const SP = {
    O2: [["O", -.5, 0], ["O", .5, 0]], N2: [["N", -.5, 0], ["N", .5, 0]], H2: [["H", -.5, 0], ["H", .5, 0]],
    H2O: [["O", 0, -.2], ["H", -.85, .45], ["H", .85, .45]],
    CO2: [["O", -1, 0], ["C", 0, 0], ["O", 1, 0]], CO: [["C", -.5, 0], ["O", .5, 0]],
    CH4: [["C", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1], ["H", 0, 1]],
    NaCl: [["Na", -.5, 0], ["Cl", .5, 0]], He: [["He", 0, 0]], C: [["C", 0, 0]],
    NH3: [["N", 0, -.15], ["H", -.95, .35], ["H", .95, .35], ["H", 0, 1]]
  };
  const SPNAME = { O2: "O₂", N2: "N₂", H2: "H₂", H2O: "H₂O", CO2: "CO₂", CO: "CO", CH4: "CH₄", NaCl: "NaCl (salt)", He: "He", C: "C", NH3: "NH₃" };
  function shuffleIdx(n, key) { let h = 7; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const R = rng(h), idx = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; }
  const kinds = sp => new Set(SP[sp].map(a => a[0])).size;
  function rng(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  function atom(el, x, y, r) {
    const fs = el.length > 1 ? r * .9 : r * 1.05;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${EL[el]}" stroke="#2a2623" stroke-width="1.3"/><text x="${x.toFixed(1)}" y="${(y + fs * .36).toFixed(1)}" font-size="${fs.toFixed(1)}" text-anchor="middle" font-family="Arial" fill="#2a2623">${el}</text>`;
  }
  function species(sp, x, y, r, rot) {
    const d = r * 1.65, c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    return SP[sp].map(([el, dx, dy]) => atom(el, x + (dx * c - dy * s) * d, y + (dx * s + dy * c) * d, r)).join("");
  }
  const spRadius = (sp, r) => Math.max(...SP[sp].map(([, dx, dy]) => Math.hypot(dx, dy))) * r * 1.65 + r;
  function svgWrap(w, h, inner, cls) { return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="${cls || ""}" role="img">${inner}</svg>`; }
  function renderModel(m, scale) {
    scale = scale || 1;
    const W = 190, H = 130, r = m.kind === "mix" ? 9.5 : 8;
    if (m.kind === "mix") {
      const R = rng(m.seed), placed = [], list = [];
      Object.entries(m.counts).forEach(([sp, n]) => { for (let i = 0; i < n; i++) list.push(sp); });
      list.sort(() => R() - .5);
      let out = "";
      list.forEach(sp => {
        const rr = spRadius(sp, r);
        for (let t = 0; t < 400; t++) {
          const x = rr + 4 + R() * (W - 2 * rr - 8), y = rr + 4 + R() * (H - 2 * rr - 8);
          if (placed.every(p => Math.hypot(p.x - x, p.y - y) > p.r + rr + 3)) { placed.push({ x, y, r: rr }); out += species(sp, x, y, r, R() * Math.PI); break; }
        }
      });
      return svgWrap(W * scale, H * scale, `<g transform="scale(${scale})">${out}</g>`);
    }
    if (m.kind === "lattice") {
      const R = rng(m.seed), cells = [];
      m.atoms.forEach(([el, n]) => { for (let i = 0; i < n; i++) cells.push(el); });
      cells.sort(() => R() - .5);
      let out = "";
      cells.forEach((el, i) => { const col = i % 5, row = Math.floor(i / 5); out += atom(el, 40 + col * 27, 14 + row * 25.5, 12); });
      return svgWrap(W * scale, H * scale, `<g transform="scale(${scale})">${out}</g>`);
    }
    if (m.kind === "gas") {
      const R = rng(m.seed), pr = 6 * m.size, placed = [];
      let out = `<defs><marker id="ah${m.seed}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#c0392b"/></marker></defs>`;
      for (let i = 0; i < m.n; i++) {
        for (let t = 0; t < 400; t++) {
          const x = pr + 8 + R() * (W - 2 * pr - 16), y = pr + 8 + R() * (H - 2 * pr - 16);
          if (placed.every(p => Math.hypot(p.x - x, p.y - y) > 2 * pr + 14)) {
            placed.push({ x, y }); const a = R() * Math.PI * 2, L = m.arrow;
            out += `<circle cx="${x}" cy="${y}" r="${pr}" fill="#9cc7ee" stroke="#2a2623" stroke-width="1.3"/>`;
            if (L > 0) out += `<line x1="${x + Math.cos(a) * pr}" y1="${y + Math.sin(a) * pr}" x2="${x + Math.cos(a) * (pr + L)}" y2="${y + Math.sin(a) * (pr + L)}" stroke="#c0392b" stroke-width="1.8" marker-end="url(#ah${m.seed})"/>`;
            break;
          }
        }
      }
      return svgWrap(W * scale, H * scale, `<g transform="scale(${scale})">${out}</g>`);
    }
    if (m.kind === "state") return stateModel(m.arr, m.mot);
    if (m.kind === "ptbox") {
      const box = (x, z, sym, name, mass, lbl) => `<rect x="${x}" y="8" width="110" height="124" rx="6" fill="#fff" stroke="#2a2623" stroke-width="2"/>`
        + `<text x="${x + 10}" y="30" font-size="16" font-family="Arial" font-weight="bold">${z}</text><text x="${x + 55}" y="78" font-size="40" text-anchor="middle" font-family="Arial" font-weight="bold">${sym}</text>`
        + `<text x="${x + 55}" y="102" font-size="13" text-anchor="middle" font-family="Arial">${name}</text><text x="${x + 55}" y="122" font-size="13" text-anchor="middle" font-family="Arial">${mass}</text>`
        + (lbl ? `<text x="${x + 112}" y="28" font-size="11" font-family="Arial" fill="#1d5f96">← atomic number</text><text x="${x + 112}" y="72" font-size="11" font-family="Arial" fill="#1d5f96">← symbol</text><text x="${x + 112}" y="100" font-size="11" font-family="Arial" fill="#1d5f96">← name</text><text x="${x + 112}" y="120" font-size="11" font-family="Arial" fill="#1d5f96">← atomic mass</text>` : "");
      return svgWrap(400, 152, `<text x="4" y="6" font-size="0"> </text>` + box(4, 6, "C", "Carbon", "12.01", true).replace("<rect", '<rect stroke-dasharray="4 3"') + `<text x="59" y="148" font-size="11" font-weight="bold" text-anchor="middle" font-family="Arial">KEY</text>` + box(270, m.z, m.sym, m.name, m.mass, false));
    }
    if (m.kind === "bohr") {
      const cx = 95, cy = 70; let out = "";
      m.shells.forEach((n, si) => {
        const r = 30 + si * 16;
        out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2a2623" stroke-width="1"/>`;
        for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n; out += `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="3.6" fill="#2b7bbf" stroke="#2a2623" stroke-width=".8"/>`; }
      });
      out += `<circle cx="${cx}" cy="${cy}" r="20" fill="#f6b3ab" stroke="#2a2623" stroke-width="1.3"/><text x="${cx}" y="${cy - 2}" font-size="10" text-anchor="middle" font-family="Arial">${m.p} p</text><text x="${cx}" y="${cy + 10}" font-size="10" text-anchor="middle" font-family="Arial">${m.n} n</text>`;
      return svgWrap(190 * scale, 140 * scale, `<g transform="scale(${scale})">${out}</g>`);
    }
    if (m.kind === "row") {
      let x = 10, out = "", h = 70;
      m.groups.forEach(([sp, n], gi) => {
        if (gi) { out += `<text x="${x + 6}" y="${h / 2 + 8}" font-size="24" font-family="Arial" fill="#2a2623">+</text>`; x += 30; }
        for (let i = 0; i < n; i++) { const rr = spRadius(sp, 10); out += species(sp, x + rr, h / 2, 10, 0); x += rr * 2 + 10; }
      });
      return svgWrap(Math.max(x + 6, 120), h, out);
    }
    return "";
  }
  function keyHTML(els) {
    return `<div class="tag" style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin:6px 0">${els.map(e => `<span>${svgWrap(22, 22, atom(e, 11, 11, 9))} ${ELNAME[e]} atom</span>`).join("")}</div>`;
  }

  /* state models for Week 2 matrix */
  function stateModel(arr, mot) {
    const W = 150, H = 100; let out = "";
    if (arr == null || arr === "") return svgWrap(W, H, `<text x="75" y="55" text-anchor="middle" font-size="12" fill="#5c5750">choose to draw</text>`);
    arr = +arr; mot = mot === "" || mot == null ? null : +mot;
    const R = rng(arr * 10 + 3), pts = [];
    if (arr === 0) { for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) pts.push([30 + c * 18, 30 + r * 18]); }
    else if (arr === 1) { for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) pts.push([30 + c * 18 + (R() - .5) * 8, 50 + r * 17 + (R() - .5) * 7]); }
    else { for (let i = 0; i < 7; i++) { let x, y, t = 0; do { x = 15 + R() * 120; y = 15 + R() * 70; t++; } while (t < 200 && pts.some(p => Math.hypot(p[0] - x, p[1] - y) < 30)); pts.push([x, y]); } }
    const L = mot == null ? 0 : [3, 7, 15, 24][mot];
    out += `<defs><marker id="sm${arr}${mot}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#c0392b"/></marker></defs>`;
    pts.forEach(([x, y], i) => {
      if (arr === 3) {
        out += `<circle cx="${x}" cy="${y}" r="5" fill="#f3d27a" stroke="#2a2623"/><text x="${x}" y="${y + 3.5}" font-size="9" text-anchor="middle">+</text>`;
        out += `<circle cx="${x + 12}" cy="${y + 8}" r="2.6" fill="#cdb8ea" stroke="#2a2623"/>`;
      } else out += `<circle cx="${x}" cy="${y}" r="7" fill="#9cc7ee" stroke="#2a2623" stroke-width="1.2"/>`;
      if (mot === 0) out += `<path d="M${x - 9},${y - 10} l3,-3 l3,3 l3,-3" stroke="#c0392b" fill="none" stroke-width="1.2"/>`;
      else if (L) { const a = R() * Math.PI * 2; out += `<line x1="${x + Math.cos(a) * 7}" y1="${y + Math.sin(a) * 7}" x2="${x + Math.cos(a) * (7 + L)}" y2="${y + Math.sin(a) * (7 + L)}" stroke="#c0392b" stroke-width="1.6" marker-end="url(#sm${arr}${mot})"/>`; }
    });
    return svgWrap(W, H, out);
  }

  /* ---------- density visual ---------- */
  function densityHTML() {
    function cyl(x, level, withSinker) {
      const top = 20, bot = 220, h = bot - top, y = v => bot - v / 100 * h;
      let s = `<rect x="${x}" y="${top}" width="56" height="${h}" fill="#fff" stroke="#2a2623" stroke-width="2"/>`;
      s += `<rect x="${x + 2}" y="${y(level)}" width="52" height="${bot - y(level)}" fill="#bfe0f6"/>`;
      for (let v = 0; v <= 100; v += 5) { const yy = y(v), big = v % 10 === 0; s += `<line x1="${x}" x2="${x + (big ? 16 : 9)}" y1="${yy}" y2="${yy}" stroke="#2a2623"/>`; if (big && v) s += `<text x="${x + 60}" y="${yy + 4}" font-size="11" font-family="Arial">${v}</text>`; }
      if (withSinker) s += `<path d="M${x + 20},${bot - 4} l8,-22 l8,22z" fill="#8d8f93" stroke="#2a2623"/>`;
      return s;
    }
    const scale = `<rect x="30" y="170" width="150" height="50" rx="8" fill="#e8e3da" stroke="#2a2623" stroke-width="2"/><rect x="60" y="185" width="90" height="26" rx="4" fill="#1d2b22"/><text x="105" y="204" fill="#7cf29a" font-size="17" text-anchor="middle" font-family="Courier New">226.0 g</text><rect x="55" y="160" width="100" height="10" fill="#bdb6aa" stroke="#2a2623"/><path d="M95,160 l10,-26 l10,26z" fill="#8d8f93" stroke="#2a2623"/>`;
    const lbl = (x, t) => `<text x="${x}" y="244" font-size="13" text-anchor="middle" font-family="Arial">${t}</text>`;
    return `<div class="models">${svgWrap(520, 252, scale + lbl(105, "Mass of sinker") + cyl(250, 40, false) + lbl(278, "Before (mL)") + cyl(390, 60, true) + lbl(418, "After (mL)"))}</div>`;
  }

  /* ---------- word helpers ---------- */
  const words = t => (t || "").trim().split(/\s+/).filter(Boolean).length;
  const has = (t, w) => (t || "").toLowerCase().includes(w.toLowerCase());

  /* ---------- scoring ---------- */
  const CHECKS = {
    compound: c => { const sp = Object.keys(c).filter(k => c[k] > 0); return sp.length === 1 && kinds(sp[0]) >= 2 && c[sp[0]] >= 4; },
    mixElemComp: c => { const sp = Object.keys(c).filter(k => c[k] > 0); if (sp.length !== 2) return false; const e = sp.filter(s => kinds(s) === 1), p = sp.filter(s => kinds(s) >= 2); return e.length === 1 && p.length === 1 && sp.every(s => c[s] >= 2); },
    marshWater: c => { const sp = Object.keys(c).filter(k => c[k] > 0); return sp.length === 2 && (c.H2O || 0) > (c.NaCl || 0) && (c.NaCl || 0) >= 1; },
    ammoniaProducts: c => { const sp = Object.keys(c).filter(k => c[k] > 0); return sp.length === 1 && c.NH3 === 2; },
    methaneProducts: c => { const sp = Object.keys(c).filter(k => c[k] > 0); return sp.length === 2 && c.CO2 === 1 && c.H2O === 2; }
  };
  const countOf = list => { const c = {}; (list || []).forEach(s => c[s] = (c[s] || 0) + 1); return c; };
  function scoreTask(b, a) {
    if (a == null) return 0;
    switch (b.type) {
      case "mc": return b.multi ? (JSON.stringify([...a].sort()) === JSON.stringify([...b.answer].sort()) ? 1 : 0) : (a === b.answer ? 1 : 0);
      case "sort": return b.cards.filter((c, i) => a[i] === c.bin).length / b.cards.length;
      case "order": return b.answer.filter((x, i) => a[i] === x).length / b.answer.length;
      case "build": return CHECKS[b.check](countOf(a)) ? 1 : 0;
      case "numeric": return Math.abs(parseFloat(a) - b.answer) <= b.tol ? 1 : 0;
      case "bars": return b.answer.filter((v, i) => a[i] != null && Math.abs(a[i] - v) <= b.tol).length / b.answer.length;
      case "count": { let n = 0, t = 0; b.answer.forEach((row, i) => row.forEach((v, j) => { t++; if (+((a[i] || [])[j]) === v) n++; })); return n / t; }
      case "matrix": { let n = 0, t = 0; b.cols.forEach((col, j) => col.answer.forEach((v, i) => { t++; if (a[i] && a[i][j] === v) n++; })); return n / t; }
      case "design": { let n = 0; if (a.change === b.change.answer) n++; if (JSON.stringify([...(a.same || [])].sort()) === JSON.stringify(b.same.answer)) n++; if (a.evidence === b.evidence.answer) n++; return n / 3; }
    }
    return 0;
  }
  function complete(b, a) {
    if (a == null) return false;
    switch (b.type) {
      case "mc": return b.multi ? a.length === b.multi : true;
      case "sort": return b.cards.every((c, i) => a[i] != null);
      case "order": return true;
      case "build": return a.length > 0;
      case "numeric": return String(a).trim() !== "" && !isNaN(parseFloat(a));
      case "bars": return b.cats.every((c, i) => a[i] != null);
      case "count": return b.els.every((e, i) => a[i] && a[i][0] !== "" && a[i][1] !== "" && a[i][0] != null && a[i][1] != null);
      case "matrix": return b.rows.every((r, i) => a[i] && a[i].every(v => v !== "" && v != null) && a[i].length === b.cols.length);
      case "design": return !!a.ran;
      case "write": return words(a) >= (b.minWords || 15);
    }
    return true;
  }
  const SCORED = ["mc", "sort", "order", "build", "numeric", "bars", "count", "matrix", "design"];

  /* ---------- results queue ---------- */
  function send(payload) {
    const local = store.get("ml:local", []); local.push(payload); store.set("ml:local", local);
    if (!ENDPOINT) return Promise.resolve("local");
    const q = store.get("ml:queue", []); q.push(payload); store.set("ml:queue", q);
    return flush();
  }
  function flush() {
    if (!ENDPOINT) return Promise.resolve("local");
    const q = store.get("ml:queue", []);
    if (!q.length) return Promise.resolve("sent");
    return Promise.all(q.map(p => fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({ action: "submit" }, p)) })))
      .then(() => { store.set("ml:queue", []); return "sent"; })
      .catch(() => "queued");
  }

  /* ---------- views ---------- */
  function topbar(extra) {
    return `<div class="topbar"><div class="wrap"><h1>${esc(LAB.title)}</h1>${user ? `<span class="who">${esc(user.name)} · Period ${esc(user.period)}</span><button class="btn small" id="home">Weeks</button><button class="btn small" id="switch">Not you?</button>` : ""}${extra || ""}</div></div>`;
  }
  function bindTop() {
    const h = $("#home"); if (h) h.onclick = () => go("");
    const s = $("#switch"); if (s) s.onclick = () => { store.set("ml:user", null); user = null; go(""); };
  }
  function signIn() {
    app.innerHTML = topbar() + `<div class="wrap"><div class="card"><h2>Welcome, scientist</h2><p class="directions">Type your first name and last initial. Pick your period.</p>
      <p><label>Name<br><input id="nm" maxlength="40" style="border:2px solid var(--ink);border-radius:10px;padding:8px;width:280px" placeholder="Jaylen W."></label></p>
      <p><label>Period<br><select id="pd" style="border:2px solid var(--ink);border-radius:10px;padding:8px"><option value="">Choose</option>${[1, 2, 3, 4, 5, 6, 7].map(p => `<option>${p}</option>`).join("")}</select></label></p>
      <button class="btn primary" id="go">Start</button> <span id="err" class="missing"></span></div></div>`;
    $("#go").onclick = () => {
      const name = $("#nm").value.trim(), period = $("#pd").value;
      if (name.length < 2 || !period) { $("#err").textContent = "Type your name and pick a period."; return; }
      user = { name, period }; store.set("ml:user", user); go("");
    };
  }
  function home() {
    app.innerHTML = topbar() + `<div class="wrap">${ENDPOINT ? "" : `<div class="banner noprint">Preview mode: results are saved on this device only. Add the Apps Script link in config.js to send results to the teacher.</div>`}
      <h2 style="margin-top:12px">Pick this week's stations</h2><div class="weeks">${LAB.weeks.map(w => {
      const done = w.stations.filter(s => (store.get(stKey(s.id), {}) || {}).submitted).length;
      return `<button class="week" data-w="${w.id}"><span class="pill ${["coral", "sky", "grass", "sun", "grape"][w.num - 1]}">Week ${w.num}</span><h2>${esc(w.title)}</h2><div class="tag">${esc(w.scene)} · ${esc(w.std)}</div><div class="prog">${done} of ${w.stations.length} stations done</div></button>`;
    }).join("")}</div></div>`;
    bindTop();
    app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { const w = LAB.weeks.find(x => x.id === b.dataset.w); go(w.id + "-" + w.stations[0].id); });
  }

  function stationView(week, st) {
    const key = stKey(st.id);
    const S = store.get(key, null) || { answers: {}, submitted: false };
    const save = () => store.set(key, S);
    const locked = S.submitted;
    let n = 0;
    const tabs = `<div class="stabs noprint">${week.stations.map(s => `<button class="stab ${s.color} ${s.id === st.id ? "on" : ""}" data-s="${s.id}">${esc(s.part)}${(store.get(stKey(s.id), {}) || {}).submitted ? '<span class="done">✓</span>' : ""}</button>`).join("")}</div>`;
    const head = `<div class="card"><span class="pill ${st.color}">${esc(st.part)}</span> <span class="tag">Week ${week.num} · ${esc(week.scene)} · ${esc(st.std)}</span><h2 style="font-size:32px;margin-top:8px">${esc(st.title)}</h2></div>`;
    const body = st.blocks.map((b, bi) => {
      const isTask = SCORED.includes(b.type) || b.type === "write";
      if (isTask) n++;
      const inner = renderBlock(b, bi, S, locked, n);
      return isTask ? `<div class="task ${locked ? "locked" : ""}" data-bi="${bi}">${inner}<div class="fbslot"></div></div>` : inner;
    }).join("");
    const footer = locked
      ? `<div class="submitbar"><span class="score">Your score on the checked parts: ${S.auto} of ${S.autoMax}</span><button class="btn" id="print">Print my work</button>${nextBtn(week, st)}</div>`
      : `<div class="submitbar"><button class="btn primary" id="submit">Lock in and submit station</button><span class="missing" id="miss"></span></div>`;
    app.innerHTML = topbar() + `<div class="wrap">${tabs}${head}<div class="card">${body}${footer}</div></div>`;
    bindTop();
    app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => go(week.id + "-" + b.dataset.s));
    st.blocks.forEach((b, bi) => bindBlock(b, bi, S, save, locked));
    if (locked) showFeedback(st, S);
    const sub = $("#submit");
    if (sub) sub.onclick = () => {
      const miss = [];
      let k = 0;
      st.blocks.forEach(b => { if (SCORED.includes(b.type) || b.type === "write") { k++; if (!complete(b, S.answers[b.id])) miss.push(k); } });
      if (miss.length) { $("#miss").textContent = "Finish number" + (miss.length > 1 ? "s " : " ") + miss.join(", ") + " first." + (st.blocks.some(b => b.type === "write") ? " Written answers need enough words." : ""); return; }
      if (!sub.dataset.armed) { sub.dataset.armed = "1"; sub.textContent = "Tap again to lock in. You cannot change answers after this."; sub.classList.add("coral"); return; }
      let auto = 0, max = 0; const tasks = [], writing = [];
      st.blocks.forEach(b => {
        if (SCORED.includes(b.type)) { const sc = scoreTask(b, S.answers[b.id]); auto += sc; max += 1; tasks.push({ id: b.id, label: b.label, test: b.test, dok: b.dok, el: b.el || "", score: Math.round(sc * 100) / 100 }); }
        if (b.type === "write") writing.push({ id: b.id, label: b.label, dok: b.dok || "", el: b.el || "", text: S.answers[b.id] });
      });
      S.submitted = true; S.auto = Math.round(auto * 10) / 10; S.autoMax = max; S.when = new Date().toISOString(); save();
      send({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()), ts: S.when, student: user.name, period: user.period, week: week.num, station: st.id, stationPart: st.part, stationTitle: st.title, std: st.std, auto: S.auto, autoMax: max, tasks, writing });
      stationView(week, st);
      window.scrollTo(0, 0);
    };
    const pr = $("#print"); if (pr) pr.onclick = () => window.print();
    const nx = $("#next"); if (nx) nx.onclick = () => go(nx.dataset.to);
  }
  function nextBtn(week, st) {
    const i = week.stations.indexOf(st);
    return i < week.stations.length - 1 ? `<button class="btn primary" id="next" data-to="${week.id}-${week.stations[i + 1].id}">Next station</button>` : `<button class="btn primary" id="next" data-to="">Back to weeks</button>`;
  }
  function showFeedback(st, S) {
    st.blocks.forEach((b, bi) => {
      const slot = app.querySelector(`[data-bi="${bi}"] .fbslot`); if (!slot) return;
      if (b.type === "write") {
        slot.innerHTML = `<div class="fb w"><b>Your teacher will score this.</b> Compare yours with a strong answer:<br><i>${esc(b.model)}</i><br><span class="tag">Check: Did you make a clear claim? Use evidence from the model or data? Explain the science idea with unit words?</span></div>`;
      } else if (SCORED.includes(b.type)) {
        const sc = scoreTask(b, S.answers[b.id]);
        slot.innerHTML = `<div class="fb ${sc === 1 ? "ok" : "no"}"><b>${sc === 1 ? "✓ Correct." : sc > 0 ? "Partly correct (" + Math.round(sc * 100) + "%)." : "✗ Not quite."}</b> ${esc(b.why)}</div>`;
      }
    });
  }

  /* ---------- block render ---------- */
  function promptRow(num, text) { return `<div class="prompt">${num ? `<span class="num">${num}</span>` : ""}<div class="q">${esc(text)}</div>${spk(text)}</div>`; }
  function tableHTML(t) { return `<table class="data">${t.caption ? `<caption>${esc(t.caption)}</caption>` : ""}<tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`; }
  function renderBlock(b, bi, S, locked, num) {
    const a = S.answers[b.id], dis = locked ? "disabled" : "";
    switch (b.type) {
      case "directions": return `<p class="directions">${esc(b.text)} ${spk(b.text)}</p>`;
      case "text": return `<div class="box"><h3 style="font-size:20px">${esc(b.title)} ${spk(b.title + ". " + b.body)}</h3><p style="margin:6px 0 0">${esc(b.body)}</p></div>`;
      case "key": return keyHTML(b.els);
      case "table": return tableHTML(b);
      case "equation": return `<div class="eq">${esc(b.text)} ${spk(b.text.replace("→", "yields"))}</div>`;
      case "showModel": return `<div class="models">${renderModel(b.model, 1.2)}</div>`;
      case "density": return densityHTML();
      case "sim": return `<div class="sim"><canvas id="simc" width="460" height="230"></canvas><div class="simrow"><label>Temperature: <b id="simt">25</b> °C<br><input id="sims" type="range" min="-20" max="100" value="25"></label><span>Hits on the walls per second: <b id="simh">0</b></span></div><div class="tag">Speed is exaggerated so you can see it.</div></div>`;
      case "vocab": return `<div class="vgrid">${b.words.map(v => `<div class="vcard"><h3>${esc(v.w)} ${spk(v.w + ". " + v.def + " Example: " + v.ex)}</h3>${v.parts ? `<span class="parts">${esc(v.parts)}</span>` : ""}<div class="def">${esc(v.def)}</div><div class="ex">${esc(v.ex)}</div></div>`).join("")}</div>`;
      case "mc": {
        let h = promptRow(num, b.prompt);
        if (b.model) h += `<div class="models"><figure>${renderModel(b.model, 1.15)}</figure></div>`;
        if (b.table) h += tableHTML(b.table);
        if (b.optionModels) h += `<div class="models">${b.optionModels.map((m, i) => `<figure>${renderModel(m, b.model && b.model.kind === "row" ? 1 : .85)}<figcaption>Model ${"ABCD"[i]}</figcaption></figure>`).join("")}</div>`;
        const sel = i => b.multi ? (a || []).includes(i) : a === i;
        const ord = b.optionModels ? b.options.map((o, i) => i) : shuffleIdx(b.options.length, b.id);
        h += ord.map((i, k) => { const o = b.options[i]; return `<label class="opt ${sel(i) ? "sel" : ""}"><input type="${b.multi ? "checkbox" : "radio"}" name="${b.id}" value="${i}" ${sel(i) ? "checked" : ""} ${dis}><span>${"abcde"[k]}) ${esc(o)}</span>${spk(o)}</label>`; }).join("");
        return h;
      }
      case "sort": {
        const pos = a || {};
        const card = (c, i) => `<button type="button" class="scard" data-card="${i}" ${dis}>${esc(c.t)}${c.model ? renderModel(c.model, .9) : ""}</button>`;
        return promptRow(num, b.prompt) + `<div class="cards" data-pool>${shuffleIdx(b.cards.length, b.id).map(i => pos[i] == null ? card(b.cards[i], i) : "").join("")}</div>
          <div class="bins">${b.bins.map((bn, j) => `<div class="bin" data-bin="${j}"><h4>${esc(bn)}</h4><div class="cards">${b.cards.map((c, i) => pos[i] === j ? card(c, i) : "").join("")}</div></div>`).join("")}</div>`;
      }
      case "order": {
        const list = a || b.items.slice();
        return promptRow(num, b.prompt) + `<div class="order"><div class="tag">Least thermal energy</div><ol>${list.map((x, i) => `<li><span>${esc(x)}</span><button type="button" class="btn small" data-up="${i}" ${dis}>▲</button><button type="button" class="btn small" data-dn="${i}" ${dis}>▼</button></li>`).join("")}</ol><div class="tag">Most thermal energy</div></div>`;
      }
      case "build": {
        const list = a || [];
        const c = countOf(list);
        return promptRow(num, b.prompt) + `<div class="build"><div class="palette">${b.palette.map(sp => `<button type="button" data-add="${sp}" ${dis}>${svgWrap(spRadius(sp, 7) * 2 + 4, 34, species(sp, spRadius(sp, 7) + 2, 17, 7, 0))}${esc(SPNAME[sp])}</button>`).join("")}</div>
          <div><svg class="buildbox" viewBox="0 0 300 220" width="300" height="220" data-box>${buildBoxInner(list)}</svg>
          <div class="counts">${list.length ? Object.entries(c).map(([k, v]) => v + " " + SPNAME[k]).join(", ") : "Your box is empty."} ${locked ? "" : `<button type="button" class="btn small" data-clear>Clear</button>`}</div></div></div>`;
      }
      case "numeric": return promptRow(num, b.prompt) + `<div class="numeric"><input type="text" inputmode="decimal" data-num value="${esc(a == null ? "" : a)}" ${dis}> ${esc(b.unit)}</div>`;
      case "bars": return promptRow(num, b.prompt) + `<svg viewBox="0 0 470 260" width="470" height="260" data-bars style="max-width:100%;background:#fff;border:2px solid var(--ink);border-radius:10px">${barsInner(b, a || [])}</svg>`;
      case "count": {
        const v = a || [];
        return promptRow(num, b.prompt) + `<table class="data count"><tr><th>Element</th><th>Reactants</th><th>Products</th></tr>${b.els.map((e, i) => `<tr><td>${e}</td>${[0, 1].map(j => `<td><input type="number" min="0" max="20" data-ci="${i}" data-cj="${j}" value="${esc(v[i] && v[i][j] != null ? v[i][j] : "")}" ${dis}></td>`).join("")}</tr>`).join("")}</table>`;
      }
      case "matrix": {
        const v = a || [];
        return promptRow(num, b.prompt) + `<table class="matrix"><tr><th></th>${b.cols.map(c => `<th>${esc(c.name)}</th>`).join("")}<th>Your model</th></tr>${b.rows.map((r, i) => `<tr><th>${esc(r)}</th>${b.cols.map((c, j) => `<td><select data-mi="${i}" data-mj="${j}" ${dis}><option value="">Choose</option>${shuffleIdx(c.opts.length, b.id + j).map(k => `<option value="${k}" ${v[i] && v[i][j] === k ? "selected" : ""}>${esc(c.opts[k])}</option>`).join("")}</select></td>`).join("")}<td data-prev="${i}">${stateModel(v[i] ? v[i][0] : null, v[i] ? v[i][1] : null)}</td></tr>`).join("")}</table>`;
      }
      case "design": {
        const v = a || {}; const ran = !!v.ran; const d = ran || locked ? "disabled" : "";
        let h = `<div class="prompt"><span class="num">${num}</span><div class="q"><b>Plan your test.</b></div></div>`;
        h += `<p>${esc(b.change.prompt)} ${spk(b.change.prompt)}</p>` + shuffleIdx(b.change.opts.length, b.id + "c").map(i => [b.change.opts[i], i]).map(([o, i]) => `<label class="opt ${v.change === i ? "sel" : ""}"><input type="radio" name="${b.id}c" data-dc="${i}" ${v.change === i ? "checked" : ""} ${d}><span>${esc(o)}</span></label>`).join("");
        h += `<p>${esc(b.same.prompt)} ${spk(b.same.prompt)}</p>` + b.same.opts.map((o, i) => `<label class="opt ${(v.same || []).includes(i) ? "sel" : ""}"><input type="checkbox" data-ds="${i}" ${(v.same || []).includes(i) ? "checked" : ""} ${d}><span>${esc(o)}</span></label>`).join("");
        h += `<p>${esc(b.evidence.prompt)} ${spk(b.evidence.prompt)}</p>` + shuffleIdx(b.evidence.opts.length, b.id + "e").map(i => [b.evidence.opts[i], i]).map(([o, i]) => `<label class="opt ${v.evidence === i ? "sel" : ""}"><input type="radio" name="${b.id}e" data-de="${i}" ${v.evidence === i ? "checked" : ""} ${d}><span>${esc(o)}</span></label>`).join("");
        h += ran ? designResults(b) : `<p><button type="button" class="btn grass" data-run ${dis}>Run my test</button> <span class="missing" data-runmsg></span></p>`;
        return h;
      }
      case "write": {
        const t = a || "";
        return promptRow(num, b.prompt) + `<div class="frames">${b.frames.map(f => `<button type="button" class="frame" data-frame="${esc(f)}" ${dis}>${esc(f)}</button>`).join("")}</div><div class="tag noprint">Tap a sentence starter to add it to your answer.</div>
          <textarea data-w ${dis}>${esc(t)}</textarea>
          <div class="must ${b.mustUse.length ? "" : "hidden"}">Use these words: ${b.mustUse.map(w => `<span class="${has(t, w) ? "ok" : ""}" data-must="${esc(w)}">${has(t, w) ? "✓ " : ""}${esc(w)}</span>`).join("")}</div>
          <div class="wc"><span data-wc>${words(t)}</span> words (at least ${b.minWords || 15})</div>`;
      }
    }
    return "";
  }
  function buildBoxInner(list) {
    if (!list.length) return `<text x="150" y="115" text-anchor="middle" font-size="14" fill="#5c5750" font-family="Arial">Tap particles on the left to add them</text>`;
    let out = "";
    list.forEach((sp, i) => { const col = i % 4, row = Math.floor(i / 4); out += `<g data-rm="${i}" style="cursor:pointer">${species(sp, 40 + col * 73, 34 + row * 52, 10.5, (i * 0.7) % 3)}</g>`; });
    return out;
  }
  function barsInner(b, vals) {
    const X0 = 60, Y0 = 20, W = 390, H = 190, cw = W / b.cats.length, yv = v => Y0 + H - (v - b.min) / (b.max - b.min) * H;
    let s = `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#fff"/>`;
    for (let v = b.min; v <= b.max + 1e-9; v += 0.5) { const y = yv(v); s += `<line x1="${X0}" x2="${X0 + W}" y1="${y}" y2="${y}" stroke="#e4ded2"/><text x="${X0 - 6}" y="${y + 4}" font-size="11" text-anchor="end" font-family="Arial">${v.toFixed(1)}</text>`; }
    s += `<text transform="translate(14,${Y0 + H / 2}) rotate(-90)" font-size="12" text-anchor="middle" font-family="Arial">${esc(b.yLabel)}</text>`;
    b.cats.forEach((c, i) => {
      const x = X0 + i * cw;
      s += `<rect x="${x}" y="${Y0}" width="${cw}" height="${H}" fill="transparent" data-col="${i}" style="cursor:pointer"/>`;
      if (vals[i] != null) { const y = yv(vals[i]); s += `<rect x="${x + 10}" y="${y}" width="${cw - 20}" height="${Y0 + H - y}" fill="${i < 3 ? "#2b7bbf" : "#3f9b4f"}" stroke="#2a2623" pointer-events="none"/><text x="${x + cw / 2}" y="${y - 4}" font-size="11" text-anchor="middle" font-family="Arial" pointer-events="none">${vals[i].toFixed(1)}</text>`; }
      s += `<text x="${x + cw / 2}" y="${Y0 + H + 16}" font-size="11" text-anchor="middle" font-family="Arial">${esc(c)}</text>`;
    });
    return s + `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="#2a2623" stroke-width="2" pointer-events="none"/>`;
  }
  function designResults(b) {
    let svg = "";
    b.metals.forEach((m, i) => {
      const x = 30 + i * 105;
      svg += `<rect x="${x}" y="20" width="44" height="120" rx="20" fill="#f4f1ea" stroke="#2a2623" stroke-width="2"/><rect x="${x + 2}" y="60" width="40" height="78" rx="18" fill="#f8f1d0"/><rect x="${x + 12}" y="118" width="20" height="14" fill="#8d8f93" stroke="#2a2623"/>`;
      const R = rng(i + 40);
      for (let k = 0; k < m.b; k++) svg += `<circle cx="${x + 8 + R() * 28}" cy="${64 + R() * 52}" r="${1.5 + R() * 2}" fill="#fff" stroke="#2a2623" stroke-width=".8"/>`;
      svg += `<text x="${x + 22}" y="158" font-size="12" text-anchor="middle" font-family="Arial">${m.n}</text>`;
    });
    const words = ["lots of bubbles", "some bubbles", "a few tiny bubbles", "no bubbles"];
    return `<div class="box grass"><b>Your test results after 10 minutes</b><div class="models">${svgWrap(440, 170, svg)}</div>${tableHTML({ head: ["Metal", "What you saw"], rows: b.metals.map((m, i) => [m.n, words[i]]) })}<div class="tag">Your plan is locked. Use these results in your CER below.</div></div>`;
  }

  /* ---------- block binding ---------- */
  function bindBlock(b, bi, S, save, locked) {
    const root = app.querySelector(`[data-bi="${bi}"]`);
    if (b.type === "sim") return startSim();
    if (!root || locked) return;
    const set = v => { S.answers[b.id] = v; save(); };
    const rerender = () => { const slot = root.querySelector(".fbslot").outerHTML; let n = root.querySelector(".num"); n = n ? +n.textContent : 0; root.innerHTML = renderBlock(b, bi, S, false, n) + slot; bindBlock(b, bi, S, save, false); };
    switch (b.type) {
      case "mc": root.querySelectorAll("input").forEach(inp => inp.onchange = () => {
        if (b.multi) { let cur = [...root.querySelectorAll("input:checked")].map(x => +x.value); if (cur.length > b.multi) { inp.checked = false; cur = cur.filter(x => x !== +inp.value); } set(cur); }
        else set(+inp.value);
        root.querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", o.querySelector("input").checked));
      }); break;
      case "sort": {
        let pick = null;
        root.querySelectorAll("[data-card]").forEach(c => c.onclick = e => {
          e.stopPropagation(); const i = +c.dataset.card, pos = S.answers[b.id] || {};
          if (pos[i] != null && pick != null && pick !== i) { pos[pick] = pos[i]; set(pos); rerender(); return; }
          if (pos[i] != null) { delete pos[i]; set(pos); rerender(); return; }
          pick = i; root.querySelectorAll("[data-card]").forEach(x => x.classList.toggle("pick", +x.dataset.card === i)); root.querySelectorAll(".bin").forEach(x => x.classList.add("target"));
        });
        root.querySelectorAll("[data-bin]").forEach(bn => bn.onclick = () => { if (pick == null) return; const pos = S.answers[b.id] || {}; pos[pick] = +bn.dataset.bin; set(pos); rerender(); });
        break;
      }
      case "order": {
        const list = S.answers[b.id] || b.items.slice();
        const mv = (i, d) => { const j = i + d; if (j < 0 || j >= list.length) return; [list[i], list[j]] = [list[j], list[i]]; set(list.slice()); rerender(); };
        root.querySelectorAll("[data-up]").forEach(x => x.onclick = () => mv(+x.dataset.up, -1));
        root.querySelectorAll("[data-dn]").forEach(x => x.onclick = () => mv(+x.dataset.dn, 1));
        if (!S.answers[b.id]) set(list.slice());
        break;
      }
      case "build": {
        root.querySelectorAll("[data-add]").forEach(x => x.onclick = () => { const l = S.answers[b.id] || []; if (l.length >= 16) return; l.push(x.dataset.add); set(l); rerender(); });
        root.querySelectorAll("[data-rm]").forEach(x => x.onclick = () => { const l = S.answers[b.id] || []; l.splice(+x.dataset.rm, 1); set(l); rerender(); });
        const c = root.querySelector("[data-clear]"); if (c) c.onclick = () => { set([]); rerender(); };
        break;
      }
      case "numeric": root.querySelector("[data-num]").oninput = e => set(e.target.value); break;
      case "bars": {
        const svg = root.querySelector("[data-bars]");
        svg.onclick = e => {
          const col = e.target.closest("[data-col]"); if (!col) return;
          const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
          const frac = Math.min(1, Math.max(0, (20 + 190 - p.y) / 190));
          const v = Math.round((b.min + frac * (b.max - b.min)) / b.step) * b.step;
          const vals = (S.answers[b.id] || []).slice(); vals[+col.dataset.col] = Math.round(v * 10) / 10; set(vals);
          svg.innerHTML = barsInner(b, vals);
        };
        break;
      }
      case "count": root.querySelectorAll("[data-ci]").forEach(inp => inp.oninput = () => { const v = S.answers[b.id] || b.els.map(() => ["", ""]); v[+inp.dataset.ci][+inp.dataset.cj] = inp.value; set(v); }); break;
      case "matrix": root.querySelectorAll("[data-mi]").forEach(sel => sel.onchange = () => {
        const v = S.answers[b.id] || b.rows.map(() => b.cols.map(() => "")); const i = +sel.dataset.mi;
        v[i][+sel.dataset.mj] = sel.value === "" ? "" : +sel.value; set(v);
        root.querySelector(`[data-prev="${i}"]`).innerHTML = stateModel(v[i][0], v[i][1]);
      }); break;
      case "design": {
        const v = S.answers[b.id] || { same: [] };
        root.querySelectorAll("[data-dc]").forEach(x => x.onchange = () => { v.change = +x.dataset.dc; set(v); rerender(); });
        root.querySelectorAll("[data-ds]").forEach(x => x.onchange = () => { v.same = [...root.querySelectorAll("[data-ds]:checked")].map(y => +y.dataset.ds); set(v); rerender(); });
        root.querySelectorAll("[data-de]").forEach(x => x.onchange = () => { v.evidence = +x.dataset.de; set(v); rerender(); });
        const run = root.querySelector("[data-run]");
        if (run) run.onclick = () => {
          if (v.change == null || !(v.same || []).length || v.evidence == null) { root.querySelector("[data-runmsg]").textContent = "Answer all three parts of your plan first."; return; }
          if (!run.dataset.armed) { run.dataset.armed = "1"; run.textContent = "Tap again to run. Your plan will lock."; return; }
          v.ran = true; set(v); rerender();
        };
        break;
      }
      case "write": {
        const ta = root.querySelector("textarea");
        const upd = () => { set(ta.value); root.querySelector("[data-wc]").textContent = words(ta.value); root.querySelectorAll("[data-must]").forEach(s => { const ok = has(ta.value, s.dataset.must); s.classList.toggle("ok", ok); s.textContent = (ok ? "✓ " : "") + s.dataset.must; }); };
        ta.oninput = upd;
        ta.addEventListener("paste", e => e.preventDefault());
        root.querySelectorAll("[data-frame]").forEach(f => f.onclick = () => { ta.value = (ta.value ? ta.value.trimEnd() + " " : "") + f.dataset.frame; upd(); ta.focus(); });
        break;
      }
    }
  }

  /* ---------- particle sim ---------- */
  let simRAF = null;
  function startSim() {
    const cv = $("#simc"); if (!cv) return; const ctx = cv.getContext("2d");
    const sl = $("#sims"), R = rng(5), P = [];
    for (let i = 0; i < 10; i++) { const a = R() * Math.PI * 2; P.push({ x: 30 + R() * 400, y: 30 + R() * 170, dx: Math.cos(a), dy: Math.sin(a) }); }
    let hits = 0, t0 = performance.now();
    cancelAnimationFrame(simRAF);
    function frame(now) {
      if (!document.body.contains(cv)) return;
      const T = +sl.value; $("#simt").textContent = T;
      const sp = 0.4 + (T + 20) * 0.035;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fbe9c6"; ctx.fillRect(0, 0, cv.width, 6); ctx.fillRect(0, cv.height - 6, cv.width, 6); ctx.fillRect(0, 0, 6, cv.height); ctx.fillRect(cv.width - 6, 0, 6, cv.height);
      P.forEach(p => {
        p.x += p.dx * sp; p.y += p.dy * sp;
        if (p.x < 16 || p.x > cv.width - 16) { p.dx *= -1; hits++; p.x = Math.min(Math.max(p.x, 16), cv.width - 16); }
        if (p.y < 16 || p.y > cv.height - 16) { p.dy *= -1; hits++; p.y = Math.min(Math.max(p.y, 16), cv.height - 16); }
        ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fillStyle = "#9cc7ee"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#2a2623"; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x + p.dx * 10, p.y + p.dy * 10); ctx.lineTo(p.x + p.dx * (10 + sp * 9), p.y + p.dy * (10 + sp * 9)); ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 2; ctx.stroke();
      });
      if (now - t0 > 1000) { $("#simh").textContent = hits; hits = 0; t0 = now; }
      simRAF = requestAnimationFrame(frame);
    }
    simRAF = requestAnimationFrame(frame);
  }

  /* ---------- router ---------- */
  function go(hash) { if (location.hash.replace(/^#/, "") === hash) route(); else location.hash = hash; }
  function route() {
    if (!user) return signIn();
    const h = location.hash.replace(/^#/, ""), [wid, sid] = h.split(/[-/]/);
    const w = LAB.weeks.find(x => x.id === wid);
    if (!w) return home();
    const s = w.stations.find(x => x.id === sid) || w.stations[0];
    stationView(w, s);
  }
  window.addEventListener("hashchange", route);
  window.MatterLab = { renderModel, keyHTML };
  flush();
  route();
})();
