/* Tarun Challa — Design side: the studio.
   One paper sheet with six sections and a paper-cut colour wheel.
   The wheel turns with the section; the page re-tints to the active colour.

   Switch sections by: wheel / trackpad (one notch = one section, only once the
   open section's own content has reached its end), arrow / Page keys, swipe on
   touch, clicking a wedge (hover the wheel: it pops out, wedges show a tooltip),
   or the text index at the top. URL hash follows (#design-about ...).
   All text comes from js/content-design.js.
   Rule: only transforms / opacity animate. Never clip-path.
*/
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DESIGN;
  const studio = document.querySelector(".studio");
  if (!DATA || !studio) return;

  const CFG = {
    lock: 750,          // ms after a switch during which wheel input is swallowed
    gestureGap: 260,    // ms without wheel events = a new gesture
    wheelMin: 18,       // ignore tiny trackpad jitters
    swipeMin: 46,       // px for a swipe to count
    wheelLock: 420,     // ms between steps when scrolling on the colour wheel itself
    paper: [243, 236, 224],  // page base colour that the section colour is mixed into
    tint: 0.30,              // how strong the page re-tint is
  };

  const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const phoneMQ = matchMedia("(max-width: 820px)");
  const S = DATA.sections;
  const N = S.length;
  const STEP = 360 / N;
  const ids = S.map(s => "design-" + s.id);

  // ---------- tiny helpers ----------
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const num = i => String(i + 1).padStart(2, "0");
  const ext = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  const insta = l => l && l.url ? `<a class="d-insta" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="d-insta__ic" aria-hidden="true"></span>${esc(l.label)} <span aria-hidden="true">↗</span></a>` : "";
  const idx = id => S.findIndex(s => s.id === id);
  const thumbOf = src => src.replace(/(\.\w+)$/, "-t$1");
  const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const mix = (c, k) => { const a = hex(c); return `rgb(${a.map((v, j) => Math.round(CFG.paper[j] * (1 - k) + v * k)).join(",")})`; };
  const lum = c => { const [r, g, b] = hex(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
  const onColor = c => lum(c) > 0.4 ? "#1f2a36" : "#fffaf0";

  // ---------- lightbox groups ----------
  const groups = {};
  let gSeq = 0;
  function group(list) {   // list: [{src, title, caption}]
    const g = "g" + (gSeq++);
    groups[g] = list;
    return g;
  }
  const lbAttr = (g, k) => `data-lb="${g}" data-k="${k}"`;
  const fig = (img, g, k, cls = "") => `
    <button type="button" class="shot ${cls}" ${lbAttr(g, k)} aria-label="Enlarge: ${esc(img.caption || img.title || "")}">
      <img src="${esc(img.thumb || thumbOf(img.src))}" alt="${esc(img.caption || img.title || "")}" loading="lazy" decoding="async">
      ${img.caption ? `<span class="shot__cap">${esc(img.caption)}</span>` : ""}
    </button>`;
  const ph = text => `<div class="ph" role="img" aria-label="${esc(text)}"><span>${esc(text)}</span></div>`;
  const stats = list => list && list.length ? `<ul class="d-stats">${list.map(s => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("")}</ul>` : "";
  const head = s => `
    <p class="d-kicker">${esc(s.kicker || "")}</p>
    <h2 class="d-big">${md(s.heading || "")}</h2>`;

  // ---------- section bodies ----------
  const R = {
    about: s => `
      <div class="d-about">
        <div class="d-about__main">
          ${head(s)}
          ${(s.paragraphs || []).map(p => `<p class="d-lede">${md(p)}</p>`).join("")}
          <div class="d-actions">
            ${(s.actions || []).map((a, k) => `<a class="d-btn ${k ? "d-btn--ghost" : ""}" href="#design-${esc(a.to)}" data-go="${esc(a.to)}">${esc(a.label)} <span aria-hidden="true">→</span></a>`).join("")}
          </div>
        </div>
        <aside class="d-about__side">
          ${s.photo && s.photo.src ? `
          <figure class="portrait">
            <span class="portrait__back" aria-hidden="true"></span>
            <img class="portrait__img" src="${esc(s.photo.src)}" alt="${esc(s.photo.alt || "")}" width="952" height="1274" loading="lazy" decoding="async">
            ${s.photo.tag ? `<figcaption class="portrait__tag">${esc(s.photo.tag)}</figcaption>` : ""}
          </figure>` : ""}
          <div class="d-about__facts">
          ${stats(s.stats)}
          ${s.tools ? `<p class="d-meta">Tools</p><ul class="d-tags">${s.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${s.meta ? `<p class="d-meta">${esc(s.meta)}</p>` : ""}
          </div>
        </aside>
      </div>`,

    work: s => {
      const real = s.pieces.filter(p => p.image);   // only real images are shown
      const g = group(real.map(p => ({ src: p.image, title: p.title, caption: p.context })));
      let k = 0;
      return `
      <div class="d-head">${head(s)}</div>
      ${s.timeline && s.timeline.length ? `
      <section class="tl" aria-label="${esc(s.timelineTitle || "Timeline")}">
        <p class="d-meta tl__t">${esc(s.timelineTitle || "")}</p>
        <ol class="tl__list">
          ${s.timeline.map((t, i) => `
          <li class="tl__item${t.big ? " is-big" : ""}" style="--k:${i}">
            <span class="tl__dot" aria-hidden="true"></span>
            ${t.to ? `<a class="tl__card" href="#design-${esc(t.to)}" data-go="${esc(t.to)}">` : `<div class="tl__card">`}
              <span class="tl__when">${esc(t.when)}</span>
              <b class="tl__role">${esc(t.role)}</b>
              <span class="tl__org">${esc(t.org)}</span>
            ${t.to ? `</a>` : `</div>`}
          </li>`).join("")}
        </ol>
      </section>` : ""}
      <p class="d-intro">${md(s.intro || "")}</p>
      <ul class="gallery">
        ${real.map((p, i) => `
        <li class="piece" style="--tilt:${[-0.8, 0.6, -0.4, 0.7, -0.6, 0.4, -0.7, 0.5][i % 8]}deg">
          ${p.image ? `
          <button type="button" class="piece__btn" ${lbAttr(g, k++)} aria-label="Enlarge: ${esc(p.title)}">
            <span class="piece__img"><img src="${esc(p.thumb || thumbOf(p.image))}" alt="${esc(p.title)}" loading="lazy" decoding="async"></span>
            <span class="piece__t"><b>${num(i)}</b> ${esc(p.title)}</span>
          </button>` : `
          <div class="piece__btn is-ph">
            <span class="piece__img">${ph(p.placeholder || "Image coming")}</span>
            <span class="piece__t"><b>${num(i)}</b> ${esc(p.title)}</span>
          </div>`}
        </li>`).join("")}
      </ul>`;
    },

    tantrafiesta: s => `
      <div class="d-head">${head(s)}${insta(s.insta)}</div>
      ${stats(s.stats)}
      ${s.chapters.map((c, i) => `
      <section class="chap chap--${esc(c.kind)}">
        <h3 class="chap__t"><span>${num(i)}</span> ${esc(c.title)}</h3>
        ${c.text ? `<p class="d-lede">${md(c.text)}</p>` : ""}
        ${chapter(c)}
      </section>`).join("")}`,

    interfaces: s => `
      <div class="d-head">${head(s)}</div>
      ${s.projects.map(p => {
        const g = p.images.length ? group(p.images.map(im => ({ src: im.src, title: p.name, caption: im.caption }))) : "";
        return `
      <article class="ux${p.images.length ? "" : " ux--text"}">
        <div class="ux__text">
          <p class="d-meta">${esc(p.meta)}</p>
          <h3 class="ux__name">${esc(p.name)}</h3>
          <p class="d-lede">${md(p.pitch)}</p>
          ${p.role && p.role.length ? `<p class="d-meta">My part</p><ul class="d-bullets">${p.role.map(r => `<li>${md(r)}</li>`).join("")}</ul>` : ""}
          ${p.process && p.process.length ? `<p class="d-meta">Process</p><ul class="d-tags">${p.process.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
        ${p.images.length ? `<div class="ux__shots">${p.images.map((im, k) => fig(im, g, k, k === 0 ? "shot--hero" : "")).join("")}</div>` : ""}
      </article>`;
      }).join("")}
      ${s.cooking ? `
      <div class="cooking">
        <span class="pot" aria-hidden="true"><i></i><i></i><i></i></span>
        <p><b>${esc(s.cooking)}</b><span class="dots">cooking<i>.</i><i>.</i><i>.</i></span></p>
      </div>` : ""}`,

    leadership: s => `
      <div class="d-head">${head(s)}</div>
      <div class="lead">
        ${s.roles.map((r, i) => {
          const g = r.images && r.images.length ? group(r.images.map(im => ({ src: im.src, title: r.org, caption: im.caption }))) : "";
          return `
        <article class="lead__card" style="--tilt:${i % 2 ? 0.5 : -0.5}deg">
          <p class="d-meta">${esc(r.when)}</p>
          <h3 class="lead__role">${esc(r.role)}</h3>
          <p class="lead__org">${esc(r.org)}</p>
          <p class="lead__text">${md(r.text)}</p>
          ${g ? `<div class="lead__shots">${r.images.map((im, k) => fig(im, g, k)).join("")}</div>` : ""}
          ${r.link ? `<a class="d-link" href="#design-${esc(r.link.to)}" data-go="${esc(r.link.to)}">${esc(r.link.label)} <span aria-hidden="true">→</span></a>` : ""}
          ${insta(r.insta)}
        </article>`;
        }).join("")}
      </div>`,

    contact: s => `
      <div class="d-contact">
        ${head(s)}
        <p class="d-lede">${md(s.text || "")}</p>
        <ul class="d-links">
          ${s.links.filter(l => l.url && l.value).map(l => `<li><a href="${esc(l.url)}"${ext(l.url)}><span class="d-links__k">${esc(l.label)}</span><span class="d-links__v">${esc(l.value)}</span><span class="d-links__a" aria-hidden="true">↗</span></a></li>`).join("")}
        </ul>
        ${s.cross ? `<a class="d-link d-cross" href="${esc(s.cross.url)}">${esc(s.cross.text)} <span aria-hidden="true">→</span></a>` : ""}
        ${s.footer ? `<p class="d-foot">${esc(s.footer)}</p>` : ""}
      </div>`
  };

  function chapter(c) {
    if (c.kind === "pair" || c.kind === "range") {
      const g = group(c.images.map(im => ({ src: im.src, title: c.title, caption: im.caption })));
      return `<div class="${c.kind === "range" ? "range" : "pair"}">${c.images.map((im, k) => fig(im, g, k)).join("")}</div>`;
    }
    if (c.kind === "list") return `<ul class="deliv">${c.items.map((t, k) => `<li style="--k:${k}">${esc(t)}</li>`).join("")}</ul>`;
    if (c.kind === "banner") {
      const g = group([{ src: c.image.src, title: c.title, caption: c.image.caption }]);
      return c.photo && c.photo.src
        ? `<div class="pair pair--banner">${fig(c.image, g, 0)}${fig(c.photo, group([c.photo]), 0)}</div>`
        : `<div class="pair pair--banner is-solo">${fig(c.image, g, 0)}</div>`;
    }
    if (c.kind === "team") return `
      <div class="team">
        <ol class="team__tree">
          ${c.tree.map(t => `<li class="${t.me ? "is-me" : ""}"><span class="team__dots" aria-hidden="true">${"<i></i>".repeat(Math.min(t.n, 12))}</span><b>${esc(t.label)}</b><em>${t.n}</em></li>`).join("")}
        </ol>
        ${c.side ? `<p class="team__side">${md(c.side)}</p>` : ""}
      </div>`;
    return "";
  }

  // ---------- build the sheet ----------
  const panelsBox = studio.querySelector(".studio__panels");
  panelsBox.innerHTML = S.map((s, i) => `
    <section class="sp sp--${esc(s.id)}" data-i="${i}" id="${ids[i]}-panel" aria-labelledby="${ids[i]}-tab" style="--c:${s.color}">
      <div class="sp__scroll" tabindex="-1">
        <div class="sp__inner">${(R[s.id] || (() => ""))(s)}</div>
      </div>
    </section>`).join("");

  // text index (fallback nav, always there)
  const index = studio.querySelector(".studio__index");
  index.innerHTML = S.map((s, i) => `
    <a href="#${ids[i]}" id="${ids[i]}-tab" data-i="${i}" style="--c:${s.color}"><i aria-hidden="true"></i>${esc(s.label)}</a>`).join("");

  // ---------- the colour wheel ----------
  const wheel = studio.querySelector(".wheel");
  const rand = (seed => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  })(20250830);
  const f = n => n.toFixed(2);
  const P = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];

  // a paper petal: annular sector with an even gap to its neighbours and rounded
  // corners (built once, never animated)
  const D2R = Math.PI / 180;
  function petal(a, r0, r1, gap, rc) {
    const h = STEP / 2;
    const o0 = a - h + (gap / 2 / r1) / D2R, o1 = a + h - (gap / 2 / r1) / D2R;
    const i0 = a - h + (gap / 2 / r0) / D2R, i1 = a + h - (gap / 2 / r0) / D2R;
    const ro = Math.min(rc, (r1 - r0) / 3), ri = Math.min(rc * .7, (r1 - r0) / 4);
    const p = (r, t) => P(r, t).map(f).join(" ");
    const along = (rA, tA, rB, tB, d) => {      // point d units from A towards B
      const [ax, ay] = P(rA, tA), [bx, by] = P(rB, tB), L = Math.hypot(bx - ax, by - ay);
      return f(ax + (bx - ax) * d / L) + " " + f(ay + (by - ay) * d / L);
    };
    return `M${along(r0, i0, r1, o0, (r1 - r0) - ro)}` +
      `Q${p(r1, o0)} ${p(r1, o0 + ro / r1 / D2R)}` +
      `A${r1} ${r1} 0 0 1 ${p(r1, o1 - ro / r1 / D2R)}` +
      `Q${p(r1, o1)} ${along(r1, o1, r0, i1, ro)}` +
      `L${along(r0, i1, r1, o1, ri)}` +
      `Q${p(r0, i1)} ${p(r0, i1 - ri / r0 / D2R)}` +
      `A${r0} ${r0} 0 0 0 ${p(r0, i0 + ri / r0 / D2R)}` +
      `Q${p(r0, i0)} ${along(r0, i0, r1, o0, ri)}Z`;
  }
  const arcLine = (a, r, pad) => {          // a thin fold line along the outer edge
    const t0 = a - STEP / 2 + pad, t1 = a + STEP / 2 - pad;
    return `M${P(r, t0).map(f).join(" ")}A${r} ${r} 0 0 1 ${P(r, t1).map(f).join(" ")}`;
  };
  // sun-ray rosette behind the hub (like the hero's paper sun)
  const rays = (() => {
    const pts = [], n = 24;
    for (let k = 0; k < n * 2; k++) { const r = k % 2 ? 30 : 35.5; pts.push(P(r, k * 180 / n).map(f).join(",")); }
    return pts.join(" ");
  })();

  wheel.innerHTML = `
    <svg class="wheel__svg" viewBox="-108 -108 216 216" role="group" aria-label="Section wheel">
      <g class="wheel__rot">
        ${S.map((s, i) => {
          const a = i * STEP, [ux, uy] = P(1, a), [lx, ly] = P(70, a), [nx, ny] = P(84, a);
          return `
        <g class="wedge" data-i="${i}" tabindex="0" role="button" aria-label="Go to ${num(i)} ${esc(s.tip || s.label)}" style="--ux:${f(ux)};--uy:${f(uy)};--wc:${s.color};--wt:${onColor(s.color)}">
          <path class="wedge__under" d="${petal(a, 40, 97, 5, 9)}"/>
          <g class="wedge__lift">
            <path class="wedge__paper" d="${petal(a, 40, 97, 5, 9)}"/>
            <path class="wedge__fold" d="${arcLine(a, 90, 9)}"/>
            <g transform="translate(${f(nx)} ${f(ny)})"><circle class="wedge__dot" r="6.5"/><text class="wedge__num">${i + 1}</text></g>
            <g transform="translate(${f(lx)} ${f(ly)})"><text class="wedge__name">${esc(s.label)}</text></g>
          </g>
        </g>`;
        }).join("")}
      </g>
      <g class="hub" aria-hidden="true">
        <polygon class="hub__rays" points="${rays}"/>
        <circle r="27" class="hub__paper"/>
        <circle r="22.5" class="hub__ring"/>
        <text class="hub__num" y="0">01</text>
        <text class="hub__name" y="11">About</text>
      </g>
    </svg>
`;

  const svg = wheel.querySelector(".wheel__svg");
  const wedges = [...wheel.querySelectorAll(".wedge")];
  const hubNum = wheel.querySelector(".hub__num"), hubName = wheel.querySelector(".hub__name");
  const tip = document.createElement("div");
  tip.className = "wheel__tip"; tip.setAttribute("role", "tooltip"); tip.hidden = true;
  studio.appendChild(tip);

  // the active wedge points at the content: left on desktop, up on phones
  const pointer = () => (phoneMQ.matches ? -90 : 180);
  let rot = 0;
  function turnTo(i, extra = 0) {
    let want = pointer() - i * STEP + extra;
    // shortest way round from where we are
    want = rot + ((((want - rot) % 360) + 540) % 360) - 180;
    rot = want;
    wheel.style.setProperty("--rot", f(rot) + "deg");
  }

  // ---------- state ----------
  const panels = [...panelsBox.querySelectorAll(".sp")];
  const scrollers = panels.map(p => p.querySelector(".sp__scroll"));
  const tabs = [...index.querySelectorAll("a")];
  let active = -1;

  function go(i, opts = {}) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === active && !opts.force) return;
    const prev = active;
    active = i;
    const s = S[i];
    studio.dataset.active = s.id;
    studio.style.setProperty("--dir", prev < 0 || i > prev ? "1" : "-1");
    studio.style.setProperty("--c", s.color);
    studio.style.setProperty("--on-c", onColor(s.color));
    studio.style.setProperty("--tint", mix(s.color, CFG.tint));
    studio.style.setProperty("--tint-deep", mix(s.color, CFG.tint + 0.12));
    panels.forEach((p, k) => {
      const on = k === i;
      p.classList.toggle("is-on", on);
      p.classList.toggle("is-before", k < i);
      p.classList.toggle("is-after", k > i);
      p.inert = !on;
      p.setAttribute("aria-hidden", String(!on));
      if (on) scrollers[k].scrollTop = 0;
    });
    tabs.forEach((t, k) => t.toggleAttribute("aria-current", k === i));
    wedges.forEach((w, k) => w.classList.toggle("is-on", k === i));
    hubNum.textContent = num(i);
    hubName.textContent = s.label;
    hubName.style.fontSize = Math.min(6.5, 34 / Math.max(1, s.label.length * 0.58)).toFixed(2) + "px";
    turnTo(i);
    closeLB(true);
    if (!opts.noHash) history.replaceState({ v: "design" }, "", "#" + ids[i]);
    lockUntil = performance.now() + CFG.lock;
  }

  // ---------- wheel: hover pops, wedges show a tooltip, click navigates ----------
  const pop = on => wheel.classList.toggle("is-pop", on);
  wheel.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") pop(true); });
  wheel.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { pop(false); hideTip(); } });
  wheel.addEventListener("focusin", () => pop(true));
  wheel.addEventListener("focusout", e => { if (!wheel.contains(e.relatedTarget)) { pop(false); hideTip(); } });

  function showTip(w, x, y) {
    const i = +w.dataset.i, s = S[i];
    tip.innerHTML = `<i style="background:${s.color}"></i><b>${num(i)}</b> ${esc(s.tip || s.label)}`;
    tip.hidden = false;
    const r = studio.getBoundingClientRect();
    if (x == null) {   // keyboard: place it at the wedge
      const b = w.getBoundingClientRect();
      x = b.left + b.width / 2; y = b.top + b.height / 2;
    }
    // keep it on screen: flip to the left of the pointer near the right edge
    const tw = tip.offsetWidth, flip = x + 14 + tw > innerWidth - 8;
    tip.style.transform = `translate(${f(x - r.left + (flip ? -tw - 28 : 0))}px, ${f(y - r.top)}px)`;
  }
  function hideTip() { tip.hidden = true; }

  wedges.forEach(w => {
    w.addEventListener("pointermove", e => { if (e.pointerType === "mouse") showTip(w, e.clientX, e.clientY); });
    w.addEventListener("pointerleave", hideTip);
    w.addEventListener("focus", () => showTip(w));
    w.addEventListener("blur", hideTip);
    w.addEventListener("click", () => { go(+w.dataset.i); hideTip(); });
    w.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(+w.dataset.i); } });
  });

  // text index + in-page links
  studio.addEventListener("click", e => {
    const t = e.target.closest("[data-go], .studio__index a");
    if (!t) return;
    e.preventDefault();
    const i = t.dataset.go ? idx(t.dataset.go) : +t.dataset.i;
    if (i >= 0) go(i);
  });

  // ---------- lightbox ----------
  const lb = studio.querySelector(".lb");
  const lbImg = lb.querySelector(".lb__img"), lbT = lb.querySelector(".lb__t"), lbC = lb.querySelector(".lb__c"), lbN = lb.querySelector(".lb__n");
  let lbG = null, lbK = 0, lbFrom = null;
  function showLB(g, k) {
    const list = groups[g]; if (!list) return;
    lbG = g; lbK = (k + list.length) % list.length;
    const it = list[lbK];
    lbImg.src = it.src; lbImg.alt = it.caption || it.title || "";
    lbT.textContent = it.title || "";
    lbC.textContent = it.caption || "";
    lbN.textContent = list.length > 1 ? `${lbK + 1} / ${list.length}` : "";
    lb.classList.toggle("is-single", list.length < 2);
  }
  function openLB(g, k, from) {
    lbFrom = from || null;
    showLB(g, k);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-open"));
    lb.querySelector(".lb__x").focus({ preventScroll: true });
  }
  function closeLB(instant) {
    if (lb.hidden) return;
    lb.classList.remove("is-open");
    const done = () => { lb.hidden = true; lbImg.removeAttribute("src"); };
    instant || reduceMQ.matches ? done() : setTimeout(done, 250);
    if (lbFrom && !instant) lbFrom.focus({ preventScroll: true });
    lbG = null;
  }
  const lbOpen = () => !lb.hidden && lbG;
  studio.addEventListener("click", e => {
    const b = e.target.closest("[data-lb]");
    if (b && !lb.contains(b)) openLB(b.dataset.lb, +b.dataset.k, b);
  });
  lb.addEventListener("click", e => {
    if (e.target.closest(".lb__x") || e.target === lb || e.target.classList.contains("lb__stage")) closeLB();
    else if (e.target.closest(".lb__prev")) showLB(lbG, lbK - 1);
    else if (e.target.closest(".lb__next")) showLB(lbG, lbK + 1);
  });

  // ---------- where are we? ----------
  const isDesign = () => !studio.hidden;
  const aligned = () => isDesign() && Math.abs(studio.getBoundingClientRect().top) < 6;
  function bringIn(smooth = true) {
    studio.scrollIntoView({ behavior: smooth && !reduceMQ.matches ? "smooth" : "auto", block: "start" });
  }

  function scroller(target) {
    const box = target && target.closest && target.closest(".sp__scroll");
    return box && box === scrollers[active] ? box : scrollers[active];
  }
  const atEnd = (el, dir) => dir > 0
    ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
    : el.scrollTop <= 1;

  // ---------- wheel / trackpad: one notch = one section, only when content is at its end ----------
  let lockUntil = 0, lastWheel = 0, scrolledThisGesture = false;
  studio.addEventListener("wheel", e => {
    if (!aligned() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    if (lbOpen()) { e.preventDefault(); return; }
    const now = performance.now();
    const newGesture = now - lastWheel > CFG.gestureGap;
    lastWheel = now;
    if (newGesture) scrolledThisGesture = false;
    const dir = Math.sign(e.deltaY);
    if (!dir) return;

    if (now < lockUntil) { e.preventDefault(); lockUntil = Math.max(lockUntil, now + 160); return; }

    // scrolling ON the wheel turns it: one notch = one section, content position doesn't matter
    if (e.target.closest && e.target.closest(".wheel")) {
      e.preventDefault();
      if (Math.abs(e.deltaY) < CFG.wheelMin && e.deltaMode === 0) return;
      const n = active + dir;
      if (n >= 0 && n < N) { go(n); lockUntil = now + CFG.wheelLock; }
      const w = wedges[active]; if (!tip.hidden && w) showTip(w);
      return;
    }

    const sc = scroller(e.target);
    if (!atEnd(sc, dir)) { scrolledThisGesture = true; return; }
    if (scrolledThisGesture) { e.preventDefault(); return; }

    const next = active + dir;
    if (next < 0 || next >= N) { e.preventDefault(); return; }   // ends: stay (the name chip goes home)
    if (Math.abs(e.deltaY) < CFG.wheelMin && e.deltaMode === 0) { e.preventDefault(); return; }
    e.preventDefault();
    go(next);
  }, { passive: false });

  // ---------- keys ----------
  document.addEventListener("keydown", e => {
    if (!isDesign() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (lbOpen()) {
      if (e.key === "Escape") { e.preventDefault(); closeLB(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); showLB(lbG, lbK - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); showLB(lbG, lbK + 1); }
      else if (/^(ArrowUp|ArrowDown|PageUp|PageDown)$/.test(e.key)) e.preventDefault();
      return;
    }
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const map = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
    const dir = map[e.key];
    if (!dir || !aligned()) return;
    const sc = scroller(t);
    if (!atEnd(sc, dir)) {
      e.preventDefault();
      sc.scrollBy({ top: dir * (e.key.startsWith("Page") ? sc.clientHeight * 0.85 : 70), behavior: reduceMQ.matches ? "auto" : "smooth" });
      return;
    }
    e.preventDefault();
    const next = active + dir;
    if (next >= 0 && next < N) go(next);
  });

  // ---------- touch swipe ----------
  let ty = 0, tx = 0, tDir = 0, tTake = false, tScroller = null;
  studio.addEventListener("touchstart", e => {
    if (e.touches.length !== 1 || lbOpen()) { tTake = false; return; }
    ty = e.touches[0].clientY; tx = e.touches[0].clientX;
    tDir = 0; tTake = false; tScroller = scroller(e.target);
  }, { passive: true });

  studio.addEventListener("touchmove", e => {
    if (!aligned() || e.touches.length !== 1) return;
    if (lbOpen()) { e.preventDefault(); return; }
    const dy = ty - e.touches[0].clientY, dx = tx - e.touches[0].clientX;
    if (!tDir) {
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx)) return;
      tDir = Math.sign(dy);
      const next = active + tDir;
      tTake = atEnd(tScroller, tDir) && next >= 0 && next < N && performance.now() > lockUntil;
    }
    if (tTake) e.preventDefault();
  }, { passive: false });

  studio.addEventListener("touchend", e => {
    if (!tTake) return;
    const dy = ty - (e.changedTouches[0] ? e.changedTouches[0].clientY : ty);
    if (Math.abs(dy) >= CFG.swipeMin && Math.sign(dy) === tDir) go(active + tDir);
    tTake = false;
  });

  // ---------- two views: HOME (hero only) and DESIGN (studio below the hero) ----------
  const hero = document.querySelector(".hero");
  const ocean = document.querySelector(".ocean");
  let hideTimer = 0;

  function enter(i, { push = false, arrive = false, smooth = true } = {}) {
    clearTimeout(hideTimer);
    if (ocean && !ocean.hidden) ocean.hidden = true;      // one side at a time
    studio.classList.remove("is-surfacing");
    studio.hidden = false;
    if (arrive && !reduceMQ.matches) {
      // wheel spins in from a third of a turn back; content rises
      studio.classList.remove("is-live");
      turnTo(i, 140);
      void studio.offsetWidth;
      studio.classList.add("is-live");
      studio.classList.remove("is-arriving"); void studio.offsetWidth; studio.classList.add("is-arriving");
      setTimeout(() => studio.classList.remove("is-arriving"), 1500);
    }
    go(i, { force: true, noHash: true });
    const url = "#" + ids[i];
    push ? history.pushState({ v: "design" }, "", url) : history.replaceState({ v: "design" }, "", url);
    requestAnimationFrame(() => bringIn(smooth));
    setTimeout(() => scrollers[i].focus({ preventScroll: true }), reduceMQ.matches ? 0 : 700);
  }

  function hideNow() { clearTimeout(hideTimer); studio.hidden = true; studio.classList.remove("is-surfacing"); closeLB(true); }

  function surface({ push = false, smooth = true } = {}) {
    if (!hero) return;
    const anim = smooth && !reduceMQ.matches && isDesign() && scrollY > 2;
    clearTimeout(hideTimer);
    closeLB(true);
    if (window.heroOpen) window.heroOpen(1);            // remember: you came from the Design side
    push ? history.pushState({ v: "home" }, "", "#home") : history.replaceState({ v: "home" }, "", "#home");
    const hide = () => { hideNow(); scrollTo(0, 0); };
    if (!anim) { hide(); return; }
    studio.classList.add("is-surfacing");
    hero.scrollIntoView({ behavior: "smooth", block: "start" });
    hideTimer = setTimeout(hide, 900);
  }

  const homeChip = studio.querySelector(".home-chip");
  if (homeChip) homeChip.addEventListener("click", e => { e.preventDefault(); surface({ push: true }); });

  // hero hand-off: Design "See work" opens About
  document.querySelectorAll('a[href="#design"], a[href="#design-about"]').forEach(a => {
    if (studio.contains(a)) return;
    a.addEventListener("click", e => { e.preventDefault(); enter(0, { push: true, arrive: true }); });
  });

  // routing: #design / #design-<id> = DESIGN; #home / empty = HOME; anything else (Data) = not ours
  function route(smooth) {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (h === "secret") return;            // secret page overlay (secret.js)
    const i = h === "design" ? 0 : ids.indexOf(h);
    if (i < 0) {
      if (!isDesign()) return;
      if (!h || h === "home" || h === "top") surface({ smooth });
      else hideNow();                       // a Data link: ocean.js takes over
      return;
    }
    if (isDesign() && aligned()) { go(i); return; }
    enter(i, { smooth });
  }
  addEventListener("popstate", () => route(true));
  addEventListener("hashchange", () => route(true));

  // In DESIGN the page never scrolls back up to the hero by wheel / touch / keys:
  // the only way home is the name chip (or Back). While the arrival scroll is still
  // running, page-level wheel/touch input is swallowed.
  const surfacing = () => studio.classList.contains("is-surfacing");
  addEventListener("wheel", e => {
    if (isDesign() && !surfacing() && !aligned()) e.preventDefault();
  }, { passive: false });
  addEventListener("touchmove", e => {
    if (isDesign() && !surfacing() && !aligned()) e.preventDefault();
  }, { passive: false });
  document.addEventListener("keydown", e => {
    if (!isDesign() || surfacing() || lbOpen()) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName) && e.key === " ")) return;
    if (!/^(Home|End| )$/.test(e.key)) return;
    e.preventDefault();          // these would scroll the page itself: scroll the open section instead
    const sc = scrollers[active], sm = reduceMQ.matches ? "auto" : "smooth";
    if (e.key === "Home") sc.scrollTo({ top: 0, behavior: sm });
    else if (e.key === "End") sc.scrollTo({ top: sc.scrollHeight, behavior: sm });
    else sc.scrollBy({ top: (e.shiftKey ? -1 : 1) * sc.clientHeight * 0.85, behavior: sm });
  });

  // If the page still reaches the top (scrollbar drag), that IS home: hide Design completely.
  function checkHome() {
    if (!isDesign() || surfacing()) return;
    if (scrollY > 2) return;
    if (performance.now() < lockUntil) { hideTimer = setTimeout(checkHome, 200); return; }   // retry, never give up
    surface({ smooth: false });
  }
  addEventListener("scroll", () => {
    if (!isDesign() || scrollY > 2 || surfacing()) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(checkHome, 400);
  }, { passive: true });

  // the pointer direction changes between phone and desktop layouts
  phoneMQ.addEventListener("change", () => { if (active >= 0) turnTo(active); });

  // ---------- boot ----------
  go(0, { noHash: true, force: true });
  studio.classList.add("is-built");
  route(false);
  requestAnimationFrame(() => requestAnimationFrame(() => studio.classList.add("is-live")));
})();
