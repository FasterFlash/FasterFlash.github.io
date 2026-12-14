/* Tarun Challa — hero
   One number drives everything: `split`
     0  = neutral (river on the diagonal)
    +1  = Design open (river slides down-right, design ≈ 65%)
    -1  = Data open   (river slides up-left,   data   ≈ 65%)
*/
(() => {
  "use strict";

  const hero = document.querySelector(".hero");
  if (!hero) return;

  const sideD = hero.querySelector(".side--design");
  const sideA = hero.querySelector(".side--data");
  const artD = hero.querySelector(".art--design");
  const artA = hero.querySelector(".art--data");
  const ripples = [...hero.querySelectorAll(".ripple")];
  const riverSvg = hero.querySelector(".river__svg");
  const nameEl = hero.querySelector(".name");
  const lettersBox = hero.querySelector(".name__letters");
  const tag = hero.querySelector(".tag");
  const panels = { design: hero.querySelector(".panel--design"), data: hero.querySelector(".panel--data") };
  const labels = { design: hero.querySelector("#lbl-design"), data: hero.querySelector("#lbl-data") };

  const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const touchMQ = matchMedia("(hover: none)");

  // ---------- tunables ----------
  const CFG = {
    shift: 0.17,      // how far the river slides (fraction of height) when a side opens
    parallax: 0.55,   // how much each sheet's art slides with the river
    maxAngle: 33,          // river never steeper than this on wide screens
    maxAnglePortrait: 40,  // phones: a bit steeper so the name gets more room
    samples: 160,
    nameAt: 0.6,          // where along the river the name sits (0 = narrow end, 1 = wide end)
    nameAtPortrait: 0.5,
  };

  // seeded random so the torn edges are identical every load
  const rand = (seed => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  })(20270101);

  const N = CFG.samples;
  const jitD = Array.from({ length: N + 1 }, () => rand() * 2 - 1);
  const jitA = Array.from({ length: N + 1 }, () => rand() * 2 - 1);

  let W = 0, H = 0;
  let cur = 0, target = 0, raf = 0, last = 0;
  let chips = [], tagW = 0, tagH = 0, chipH = 0;

  // ---------- geometry ----------
  function geom(split) {
    const m = Math.min(W, H), M = Math.max(W, H);
    const portrait = H > W;
    const ang = portrait ? CFG.maxAnglePortrait : CFG.maxAngle;
    const a = Math.min(0.56, 0.5 * Math.tan((ang * Math.PI) / 180) * (W / H));
    const yAt = x => H * (0.5 + (0.5 - x / W) * 2 * a);
    const x0 = -0.06 * W, x1 = 1.06 * W;
    const off = split * CFG.shift * H;
    const y0 = yAt(x0) + off, y1 = yAt(x1) + off;
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
    const nx = -dy / L, ny = dx / L; // normal → points into the data side
    const amp = 0.045 * m;
    const wMax = (portrait ? 0.36 : 0.24) * m + 0.06 * M, wMin = 3;
    const taper = portrait ? 0.95 : 1.35;

    const c = [], d = [], e = [], w = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const wave = amp * (0.75 * Math.sin(2 * Math.PI * 1.25 * t + 0.4) + 0.25 * Math.sin(2 * Math.PI * 2.9 * t + 2.1)) * (0.35 + 0.65 * t);
      const cx = x0 + dx * t + nx * wave;
      const cy = y0 + dy * t + ny * wave;
      const ww = wMin + (wMax - wMin) * Math.pow(t, taper);
      const hd = ww / 2 + jitD[i] * 1.4;
      const he = ww / 2 + jitA[i] * 1.4;
      c.push([cx, cy]); w.push(ww);
      d.push([cx - nx * hd, cy - ny * hd]);
      e.push([cx + nx * he, cy + ny * he]);
    }
    return { c, d, e, w, nx, ny, off };
  }

  const f = n => n.toFixed(1);
  const line = pts => pts.map((p, i) => (i ? "L" : "M") + f(p[0]) + " " + f(p[1])).join("");

  // Clip paths are built ONCE per resize (at split = 0) in the side's own box,
  // which is taller than the screen by P above and below. Opening a side only
  // translates the sheets, so the clip never changes mid-animation (no flicker).
  let P = 0;
  function clipPaths(g) {
    const d = g.d, e = g.e, X0 = -4, X1 = W + 4, Y0 = -4, Y1 = H + 2 * P + 4;
    const pt = q => `L${f(Math.min(X1, Math.max(X0, q[0])))} ${f(Math.min(Y1, Math.max(Y0, q[1] + P)))}`;
    let dp = `M${X0} ${Y0}L${X1} ${Y0}`;
    for (let i = N; i >= 0; i--) dp += pt(d[i]);
    dp += `L${X0} ${Y1}Z`;
    let ep = `M${X1} ${Y1}L${X0} ${Y1}`;
    for (let i = 0; i <= N; i++) ep += pt(e[i]);
    ep += `L${X1} ${Y0}Z`;
    return [dp, ep];
  }

  function offsetLine(g, k, from) {
    const pts = [];
    for (let i = Math.floor(from * N); i <= N; i++) {
      const o = k * g.w[i];
      pts.push([g.c[i][0] + g.nx * o, g.c[i][1] + g.ny * o]);
    }
    return line(pts);
  }

  // arc-length helpers on the centerline
  function arc(c) {
    const s = [0];
    for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
    return s;
  }
  function at(c, s, d) {
    let i = 1;
    while (i < s.length - 1 && s[i] < d) i++;
    const s0 = s[i - 1], s1 = s[i];
    const k = s1 > s0 ? Math.min(1, Math.max(0, (d - s0) / (s1 - s0))) : 0;
    const p0 = c[i - 1], p1 = c[i];
    return { x: p0[0] + (p1[0] - p0[0]) * k, y: p0[1] + (p1[1] - p0[1]) * k, a: Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) };
  }

  const nameAt = () => (H > W ? CFG.nameAtPortrait : CFG.nameAt);

  // ---------- name chips ----------
  function buildChips() {
    const text = lettersBox.dataset.text || "";
    lettersBox.textContent = "";
    let idx = 0, word = 0;
    chips = [...text].map((ch, i) => {
      const el = document.createElement("span");
      el.className = "chip";
      if (ch === " ") { el.classList.add("chip--space"); word++; }
      else {
        const inner = document.createElement("span");
        inner.className = "chip__in";
        inner.textContent = ch;
        inner.style.setProperty("--i", idx++);
        // each letter cut with its own irregular scissors
        const r = () => (rand() * 7).toFixed(1) + "%";
        const r2 = () => (100 - rand() * 7).toFixed(1) + "%";
        inner.style.setProperty("--cut", `polygon(${r()} ${r()}, ${r2()} ${r()}, ${r2()} ${r2()}, ${r()} ${r2()})`);
        el.appendChild(inner);
        if (i === 0) el.classList.add("chip--t");
        if (word === 1 && text[i - 1] === " ") el.classList.add("chip--c");
      }
      lettersBox.appendChild(el);
      return { el, tilt: (rand() * 2 - 1) * 0.07, lift: (rand() * 2 - 1) * 0.06, w: 0 };
    });
  }

  function measure() {
    W = hero.clientWidth; H = hero.clientHeight;
    const g = geom(0);
    const s = arc(g.c);
    const iName = Math.round(nameAt() * N);
    const width = g.w[iName];
    // font size: fits river width and leaves room for the tagline
    const lenShare = H > W ? 0.5 : 0.4;
    let fs = Math.max(24, Math.min(width * 0.46, 104, s[N] * lenShare / 7.2));
    hero.style.setProperty("--fs", fs.toFixed(1) + "px");
    hero.style.setProperty("--tfs", Math.max(10, Math.min(16, fs * 0.2)).toFixed(1) + "px");
    chips.forEach(ch => (ch.w = ch.el.offsetWidth));
    chipH = chips.find(c => !c.el.classList.contains("chip--space"))?.el.offsetHeight || fs;
    tagW = tag.offsetWidth; tagH = tag.offsetHeight;
  }

  function placeName(g) {
    const s = arc(g.c);
    const gap = chipH * 0.04;
    const total = chips.reduce((a, c) => a + c.w, 0) + gap * (chips.length - 1);
    const sC = s[Math.round(nameAt() * N)];
    // name sits a bit toward the design bank, tagline toward the data bank
    const nameOff = -(tagH + chipH * 0.18) / 2;
    let p = sC - total / 2;
    for (const ch of chips) {
      const q = at(g.c, s, p + ch.w / 2);
      const nx = -Math.sin(q.a), ny = Math.cos(q.a);
      const o = nameOff + ch.lift * chipH;
      const x = q.x + nx * o - ch.w / 2;
      const y = q.y + ny * o - chipH / 2;
      ch.el.style.transform = `translate(${f(x)}px,${f(y)}px) rotate(${(q.a + ch.tilt).toFixed(4)}rad)`;
      p += ch.w + gap;
    }
    const q = at(g.c, s, sC + chipH * 0.25);
    const nx = -Math.sin(q.a), ny = Math.cos(q.a);
    const o = nameOff + chipH / 2 + chipH * 0.18 + tagH / 2;
    tag.style.transform = `translate(${f(q.x + nx * o - tagW / 2)}px,${f(q.y + ny * o - tagH / 2)}px) rotate(${(q.a + 0.025).toFixed(4)}rad)`;
  }

  // ---------- render ----------
  // static layout: everything that depends on the shape (runs on load/resize only)
  function layout() {
    P = Math.round(0.32 * H);
    hero.style.setProperty("--pad", P + "px");
    const g = geom(0);
    const [dp, ep] = clipPaths(g);
    sideD.style.clipPath = `path("${dp}")`;
    sideA.style.clipPath = `path("${ep}")`;
    ripples[0].setAttribute("d", offsetLine(g, -0.22, 0.1));
    ripples[1].setAttribute("d", offsetLine(g, 0.02, 0.18));
    ripples[2].setAttribute("d", offsetLine(g, 0.26, 0.3));
    placeName(g);
    render();
  }

  // per-frame: only transforms (compositor-friendly)
  function render() {
    const off = cur * CFG.shift * H;
    const t = `translate3d(0,${f(off)}px,0)`;
    sideD.style.transform = t;
    sideA.style.transform = t;
    riverSvg.style.transform = t;
    nameEl.style.transform = t;
    const slide = f(-off * (1 - CFG.parallax)) + "px";
    artD.style.setProperty("--slide", slide);
    artA.style.setProperty("--slide", slide);
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000 || 0.016));
    last = now;
    cur += (target - cur) * (1 - Math.exp(-dt * 6.5));
    if (Math.abs(target - cur) < 0.0015) { cur = target; render(); raf = 0; return; }
    render();
    raf = requestAnimationFrame(tick);
  }

  function setTarget(v) {
    if (v === target) return;
    target = v;
    const name = v > 0 ? "design" : v < 0 ? "data" : "";
    hero.dataset.active = name;
    labels.design.setAttribute("aria-expanded", String(v > 0));
    labels.data.setAttribute("aria-expanded", String(v < 0));
    if (reduceMQ.matches) { cur = v; render(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  // let the Data side (ocean.js) reopen a side when you rise back to the hero
  window.heroOpen = v => { cancelPeek(); setTarget(v); };

  // ---------- auto-peek on touch devices ----------
  let peekTimers = [];
  function cancelPeek() { peekTimers.forEach(clearTimeout); peekTimers = []; }
  function peek() {
    if (!touchMQ.matches || reduceMQ.matches) return;
    const at = (ms, fn) => peekTimers.push(setTimeout(fn, ms));
    at(1500, () => setTarget(1));
    at(2900, () => setTarget(-1));
    at(4300, () => setTarget(0));
  }

  // ---------- input ----------
  let lastPointer = "mouse";
  hero.addEventListener("pointerdown", e => { lastPointer = e.pointerType; cancelPeek(); }, { passive: true });

  const hover = v => e => { if (e.pointerType === "mouse") { cancelPeek(); setTarget(v); } };
  sideD.addEventListener("pointerenter", hover(1));
  sideA.addEventListener("pointerenter", hover(-1));
  panels.design.addEventListener("pointerenter", hover(1));
  panels.data.addEventListener("pointerenter", hover(-1));
  hero.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") setTarget(0); });

  // tap: open a side; tap it again (or the river) to close
  sideD.addEventListener("click", () => { if (lastPointer !== "mouse") setTarget(target === 1 ? 0 : 1); });
  sideA.addEventListener("click", () => { if (lastPointer !== "mouse") setTarget(target === -1 ? 0 : -1); });
  hero.querySelector(".river").addEventListener("click", () => { if (lastPointer !== "mouse") setTarget(0); });

  // label buttons: keyboard + tap toggle
  labels.design.addEventListener("click", () => { cancelPeek(); setTarget(target === 1 ? 0 : 1); });
  labels.data.addEventListener("click", () => { cancelPeek(); setTarget(target === -1 ? 0 : -1); });

  // keyboard focus = hover
  panels.design.addEventListener("focusin", () => { cancelPeek(); setTarget(1); });
  panels.data.addEventListener("focusin", () => { cancelPeek(); setTarget(-1); });
  for (const p of Object.values(panels)) {
    p.addEventListener("focusout", e => {
      if (!e.relatedTarget || !hero.contains(e.relatedTarget)) setTarget(0);
    });
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") setTarget(0); });

  // ---------- boot ----------
  let rt = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(rt);
    rt = requestAnimationFrame(() => { measure(); layout(); });
  });

  // sun rays (built once)
  const rays = hero.querySelector(".sun__rays");
  if (rays) {
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? 72 : 96, a = (i / 28) * Math.PI * 2;
      pts.push(f(100 + Math.cos(a) * r) + "," + f(100 + Math.sin(a) * r));
    }
    rays.setAttribute("points", pts.join(" "));
  }

  // wave crests (built once, seamless: 6 periods across 2400 so -50% loops)
  hero.querySelectorAll(".crest path").forEach((p, k) => {
    const amp = 14 - k * 2, per = 400, ph = k * 90;
    let d = "M0 60";
    for (let x = 0; x <= 2400; x += 20) {
      const y = 30 - amp * Math.sin(((x + ph) / per) * Math.PI * 2) - (amp * 0.35) * Math.sin(((x + ph) / (per / 3)) * Math.PI * 2);
      d += `L${x} ${f(y)}`;
    }
    p.setAttribute("d", d + "L2400 60Z");
  });

  buildChips();
  const start = () => {
    measure();
    layout();
    requestAnimationFrame(() => {
      document.body.classList.add("is-ready");
      // preview a state: ?open=design | ?open=data
      const open = new URLSearchParams(location.search).get("open");
      if (open === "design" || open === "data") { reduceMQ.matches ? setTarget(open === "design" ? 1 : -1) : setTimeout(() => setTarget(open === "design" ? 1 : -1), 900); }
      else peek();
    });
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
  if (document.fonts) document.fonts.addEventListener?.("loadingdone", () => { measure(); layout(); });
})();
