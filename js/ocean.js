/* Tarun Challa — Data side: the ocean.
   Stacked paper wave strips. One strip is open; the rest are thin bands
   above and below it. A depth meter on the side follows the open strip.

   Switch strips by: clicking a strip, wheel (one notch = one strip, only
   once the open strip's own content has reached its end), arrow / Page keys,
   swipe on touch. URL hash follows (#about, #projects ...).
   All text comes from js/content.js.
*/
(() => {
  "use strict";

  const DATA = window.PORTFOLIO;
  const ocean = document.querySelector(".ocean");
  if (!DATA || !ocean) return;

  const CFG = {
    lock: 750,          // ms after a switch during which wheel input is swallowed
    gestureGap: 260,    // ms without wheel events = a new gesture
    wheelMin: 18,       // ignore tiny trackpad jitters
    swipeMin: 46,       // px for a swipe to count
  };

  const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const S = DATA.sections;
  const maxDepth = Math.max(...S.map(s => s.depth)) || 1;

  // ---------- tiny helpers ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const num = i => String(i + 1).padStart(2, "0");
  const ext = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  const stats = list => list && list.length ? `<ul class="stats">${list.map(s => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("")}</ul>` : "";

  // paper-cut portrait: tinted backing card + cut-out photo + small tag
  const portrait = p => p && p.src ? `
    <figure class="portrait">
      <span class="portrait__back" aria-hidden="true"></span>
      <img class="portrait__img" src="${esc(p.src)}" alt="${esc(p.alt || "")}" width="952" height="1234" loading="lazy" decoding="async">
      ${p.tag ? `<figcaption class="portrait__tag">${esc(p.tag)}</figcaption>` : ""}
    </figure>` : "";

  // ---------- section bodies ----------
  const R = {
    about: s => `
      <div class="about">
        <div class="about__main">
          <p class="kicker">${esc(s.kicker || "")}</p>
          <h2 class="big">${md(s.heading)}</h2>
          ${(s.paragraphs || []).map(p => `<p class="lede">${md(p)}</p>`).join("")}
          ${s.location ? `<p class="meta">${esc(s.location)}</p>` : ""}
        </div>
        <div class="about__side">${portrait(s.photo)}${stats(s.stats)}</div>
      </div>`,

    projects: s => `
      <div class="sec-head"><p class="intro">${md(s.intro || "")}</p>
        ${s.moreLink ? `<a class="more" href="${esc(s.moreLink.url)}"${ext(s.moreLink.url)}>${esc(s.moreLink.label)} <span aria-hidden="true">↗</span></a>` : ""}</div>
      <div class="cards">
        ${s.projects.map((p, i) => `
        <article class="card" style="--tilt:${[-0.6, 0.4, -0.3, 0.3, -0.4, 0.5][i % 6]}deg">
          <div class="card__face">
            <p class="card__meta">${esc(p.platform)} · ${esc(p.year)}</p>
            <h3 class="card__title">${esc(p.name)}</h3>
            <p class="card__pitch">${md(p.pitch)}</p>
            ${stats(p.stats)}
            <ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            <div class="card__actions">
              <button class="btn btn--open" type="button" aria-expanded="false" aria-controls="pd-${i}">Details <span aria-hidden="true">↓</span></button>
              ${(p.links || []).map(l => `<a class="btn btn--ghost" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")}
            </div>
          </div>
          <div class="card__detail" id="pd-${i}" hidden>
            <div class="card__detail-head">
              <h3 class="card__title card__title--sm">${esc(p.name)}</h3>
              <button class="btn btn--close" type="button" aria-label="Close details">✕</button>
            </div>
            ${p.image ? `<img class="card__img" src="${esc(p.image)}" alt="${esc(p.name)} architecture" loading="lazy">`
                      : (p.note ? `<div class="card__ph"><span>${esc(p.note)}</span></div>` : "")}
            <ul class="bullets">${p.details.map(d => `<li>${md(d)}</li>`).join("")}</ul>
            <ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            <div class="card__actions">
              ${(p.links || []).map(l => `<a class="btn" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")}
            </div>
          </div>
        </article>`).join("")}
      </div>`,

    skills: s => `
      <div class="sec-head"><p class="intro">${md(s.intro || "")}</p></div>
      <div class="skills">
        ${s.groups.map((g, i) => `
        <section class="layer" style="--i:${i}">
          <h3>${esc(g.name)}</h3>
          <ul class="tags">${g.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        </section>`).join("")}
      </div>
      ${s.certs && s.certs.length ? `
      <div class="certs">
        <h3>${esc(s.certsTitle || "Certifications")}</h3>
        <ul>${s.certs.map(c => `<li><a href="${esc(c.url)}"${ext(c.url)}>${esc(c.name)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul>
      </div>` : ""}`,

    experience: s => `
      <div class="sec-head"><p class="intro">${md(s.intro || "")}</p></div>
      <div class="roles">
        ${s.roles.map((r, i) => `
        <article class="role" style="--tilt:${i % 2 ? 0.5 : -0.5}deg">
          <p class="card__meta">${esc(r.when)}</p>
          <h3 class="role__title">${esc(r.role)}</h3>
          <p class="role__org"><strong>${esc(r.org)}</strong>${r.orgNote ? ` · ${esc(r.orgNote)}` : ""}</p>
          ${stats(r.stats)}
          <p class="role__text">${md(r.text)}</p>
        </article>`).join("")}
      </div>
      ${s.education ? `
      <div class="edu">
        <span class="edu__tag">Education</span>
        <span><strong>${esc(s.education.school)}</strong> · ${esc(s.education.degree)}</span>
        <span class="edu__right">${esc(s.education.when)} · ${esc(s.education.score)}</span>
      </div>` : ""}`,

    contact: s => `
      <div class="contact">
        <div class="contact__main">
          <h2 class="big">${md(s.heading)}</h2>
          <p class="lede">${md(s.text || "")}</p>
          <ul class="contact__links">
            ${s.links.map(l => `<li><a href="${esc(l.url)}"${ext(l.url)}><span class="contact__k">${esc(l.label)}</span><span class="contact__v">${esc(l.value)}</span></a></li>`).join("")}
          </ul>
        </div>
        <div class="contact__resumes">
          <h3>${esc(s.resumesTitle || "Resume")}</h3>
          <ul>${s.resumes.map(r => `<li><a class="btn btn--dl" href="${esc(r.file)}" download>${esc(r.label)} <span aria-hidden="true">↓ PDF</span></a></li>`).join("")}</ul>
        </div>
      </div>
      <div class="seabed" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      ${s.footer ? `<p class="footer">${esc(s.footer)}</p>` : ""}`
  };

  // ---------- build ----------
  const strata = ocean.querySelector(".strata");
  strata.innerHTML = S.map((s, i) => `
    <section class="stratum stratum--${esc(s.id)}" data-id="${esc(s.id)}" style="--k:${i}" aria-labelledby="st-${esc(s.id)}">
      <svg class="stratum__crest" viewBox="0 0 2400 40" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
      <h2 class="stratum__head">
        <button type="button" id="st-${esc(s.id)}" aria-expanded="false" aria-controls="sb-${esc(s.id)}">
          <span class="stratum__num">${num(i)}</span>
          <span class="stratum__title">${esc(s.title)}</span>
          <span class="stratum__depth">${s.depth} m</span>
        </button>
      </h2>
      <div class="stratum__body" id="sb-${esc(s.id)}" tabindex="-1">
        <div class="stratum__inner">${(R[s.id] || (() => ""))(s)}</div>
      </div>
    </section>`).join("");

  // wave crests: seamless (6 periods across 2400 so -50% loops)
  strata.querySelectorAll(".stratum__crest path").forEach((p, k) => {
    const amp = 9 - (k % 3), per = 400, ph = k * 130;
    let d = "M0 40";
    for (let x = 0; x <= 2400; x += 20) {
      const y = 20 - amp * Math.sin(((x + ph) / per) * Math.PI * 2) - amp * 0.35 * Math.sin(((x + ph) / (per / 3)) * Math.PI * 2);
      d += `L${x} ${y.toFixed(1)}`;
    }
    p.setAttribute("d", d + "L2400 40Z");
  });

  // depth meter
  const meter = ocean.querySelector(".meter");
  meter.innerHTML = `
    <div class="meter__track">
      ${S.map(s => `<span class="meter__tick" style="--p:${s.depth / maxDepth}"><em>${s.depth} m</em></span>`).join("")}
      <span class="meter__fill"></span>
      <span class="meter__mark"><b class="meter__read">0 m</b></span>
    </div>`;
  const readOut = meter.querySelector(".meter__read");

  const els = [...strata.querySelectorAll(".stratum")];
  const bodies = els.map(e => e.querySelector(".stratum__body"));
  const heads = els.map(e => e.querySelector(".stratum__head button"));
  const ids = S.map(s => s.id);
  let active = -1;

  // ---------- switching ----------
  let readTimer = 0, shownDepth = 0;
  function animateDepth(to) {
    cancelAnimationFrame(readTimer);
    if (reduceMQ.matches) { shownDepth = to; readOut.textContent = to + " m"; return; }
    const from = shownDepth, t0 = performance.now(), dur = 650;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shownDepth = Math.round(from + (to - from) * e);
      readOut.textContent = shownDepth + " m";
      if (k < 1) readTimer = requestAnimationFrame(step);
    };
    readTimer = requestAnimationFrame(step);
  }

  function go(i, opts = {}) {
    i = Math.max(0, Math.min(S.length - 1, i));
    if (i === active && !opts.force) return;
    const prev = active;
    active = i;
    ocean.dataset.active = ids[i];
    ocean.style.setProperty("--depth", (S[i].depth / maxDepth).toFixed(3));
    ocean.style.setProperty("--dir", prev < 0 || i > prev ? "1" : "-1");
    els.forEach((el, k) => {
      const on = k === i;
      el.classList.toggle("is-open", on);
      el.classList.toggle("is-above", k < i);
      el.classList.toggle("is-below", k > i);
      heads[k].setAttribute("aria-expanded", String(on));
      bodies[k].inert = !on;
      if (on) bodies[k].scrollTop = 0;
    });
    closeCards();
    animateDepth(S[i].depth);
    if (!opts.noHash) history.replaceState(null, "", "#" + ids[i]);
    lockUntil = performance.now() + CFG.lock;
  }

  heads.forEach((b, k) => b.addEventListener("click", () => {
    if (!aligned()) bringIn();
    go(k);
  }));

  // ---------- project cards: detail opens inside the card ----------
  function setCard(card, open) {
    const face = card.querySelector(".card__face"), det = card.querySelector(".card__detail");
    card.classList.toggle("is-open", open);
    card.parentElement.classList.toggle("has-open", open);
    face.hidden = open; det.hidden = !open;
    card.querySelector(".btn--open").setAttribute("aria-expanded", String(open));
    if (open) {
      det.scrollTop = 0;
      det.querySelector(".btn--close").focus({ preventScroll: true });
      // if the card's top is above the visible area (phones), bring it back into view
      const body = card.closest(".stratum__body");
      const dy = card.getBoundingClientRect().top - body.getBoundingClientRect().top;
      if (dy < 0) body.scrollBy({ top: dy - 12, behavior: reduceMQ.matches ? "auto" : "smooth" });
    }
  }
  function closeCards() { strata.querySelectorAll(".card.is-open").forEach(c => setCard(c, false)); }
  strata.addEventListener("click", e => {
    const open = e.target.closest(".btn--open"), close = e.target.closest(".btn--close");
    if (open) setCard(open.closest(".card"), true);
    if (close) { const c = close.closest(".card"); setCard(c, false); c.querySelector(".btn--open").focus({ preventScroll: true }); }
  });

  // ---------- where are we? ----------
  const aligned = () => !ocean.hidden && Math.abs(ocean.getBoundingClientRect().top) < 6;
  function bringIn(smooth = true) {
    ocean.scrollIntoView({ behavior: smooth && !reduceMQ.matches ? "smooth" : "auto", block: "start" });
  }

  // the scroller that is actually in play for this event (open body, or an open card detail)
  function scroller(target) {
    const det = target && target.closest && target.closest(".card__detail");
    if (det && !det.hidden && det.scrollHeight > det.clientHeight + 1) return det;
    return bodies[active];
  }
  const atEnd = (el, dir) => dir > 0
    ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
    : el.scrollTop <= 1;

  // ---------- wheel: one notch = one strip, only when content is at its end ----------
  let lockUntil = 0, lastWheel = 0, scrolledThisGesture = false;
  ocean.addEventListener("wheel", e => {
    if (!aligned() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    const now = performance.now();
    const newGesture = now - lastWheel > CFG.gestureGap;
    lastWheel = now;
    if (newGesture) scrolledThisGesture = false;
    const dir = Math.sign(e.deltaY);
    if (!dir) return;

    // locked right after a switch: swallow the tail of the same gesture
    if (now < lockUntil) { e.preventDefault(); lockUntil = Math.max(lockUntil, now + 160); return; }

    const sc = scroller(e.target);
    if (!atEnd(sc, dir)) { scrolledThisGesture = true; return; }   // let it scroll natively
    if (scrolledThisGesture) { e.preventDefault(); return; }       // reached the end mid-gesture: stop here, next notch switches

    const next = active + dir;
    if (next < 0) { e.preventDefault(); return; }   // top of About: stay (use the name chip to go back)
    if (next >= S.length) { e.preventDefault(); return; }
    if (Math.abs(e.deltaY) < CFG.wheelMin && e.deltaMode === 0) { e.preventDefault(); return; }
    e.preventDefault();
    go(next);
  }, { passive: false });

  // ---------- keys ----------
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const map = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
    const dir = map[e.key];
    if (!dir) return;

    // from the hero: down arrow dives into the ocean
    if (!aligned()) {
      const r = ocean.getBoundingClientRect();
      if (dir > 0 && r.top > 0 && r.top < innerHeight * 1.01) { e.preventDefault(); bringIn(); }
      return;
    }
    const sc = scroller(t);
    if (!atEnd(sc, dir)) {
      e.preventDefault();
      sc.scrollBy({ top: dir * (e.key.startsWith("Page") ? sc.clientHeight * 0.85 : 70), behavior: reduceMQ.matches ? "auto" : "smooth" });
      return;
    }
    const next = active + dir;
    if (next < 0) { e.preventDefault(); return; }
    e.preventDefault();
    if (next < S.length) go(next);
  });

  // ---------- touch swipe ----------
  let ty = 0, tx = 0, tDir = 0, tTake = false, tScroller = null;
  ocean.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    ty = e.touches[0].clientY; tx = e.touches[0].clientX;
    tDir = 0; tTake = false; tScroller = scroller(e.target);
  }, { passive: true });

  ocean.addEventListener("touchmove", e => {
    if (!aligned() || e.touches.length !== 1) return;
    const dy = ty - e.touches[0].clientY, dx = tx - e.touches[0].clientX;
    if (!tDir) {
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx)) return;
      tDir = Math.sign(dy);
      const next = active + tDir;
      // take over only when the content can't scroll that way and there is a strip to go to
      tTake = atEnd(tScroller, tDir) && next >= -1 && next < S.length && performance.now() > lockUntil;
    }
    if (tTake) e.preventDefault();
  }, { passive: false });

  ocean.addEventListener("touchend", e => {
    if (!tTake) return;
    const dy = ty - (e.changedTouches[0] ? e.changedTouches[0].clientY : ty);
    if (Math.abs(dy) >= CFG.swipeMin && Math.sign(dy) === tDir) (active + tDir >= 0 && go(active + tDir));
    tTake = false;
  });

  // ---------- two views: HOME (hero only) and DATA (ocean below the hero) ----------
  // On HOME the ocean is hidden: nothing below the hero, nothing to scroll or tab into.
  // The only way in is the Data side's "See work" (or a #section link).
  const hero = document.querySelector(".hero");
  let hideTimer = 0;
  const isData = () => !ocean.hidden;

  function enter(i, { push = false, sink = false, smooth = true } = {}) {
    clearTimeout(hideTimer);
    ocean.classList.remove("is-surfacing");
    ocean.hidden = false;
    go(i, { force: true, noHash: true });
    const url = "#" + ids[i];
    push ? history.pushState({ v: "data" }, "", url) : history.replaceState({ v: "data" }, "", url);
    if (sink) {
      ocean.classList.remove("is-sinking");
      void ocean.offsetWidth;                 // restart the animation
      ocean.classList.add("is-sinking");
      setTimeout(() => ocean.classList.remove("is-sinking"), 1600);
      setTimeout(() => bodies[i].focus({ preventScroll: true }), reduceMQ.matches ? 0 : 700);
    }
    requestAnimationFrame(() => bringIn(smooth));
  }

  function surface({ push = false, smooth = true } = {}) {
    if (!hero) return;
    const anim = smooth && !reduceMQ.matches && isData() && scrollY > 2;
    clearTimeout(hideTimer);
    if (window.heroOpen) window.heroOpen(-1);            // remember: you came from the Data side
    push ? history.pushState({ v: "home" }, "", "#home") : history.replaceState({ v: "home" }, "", "#home");
    const hide = () => { ocean.hidden = true; ocean.classList.remove("is-surfacing"); scrollTo(0, 0); };
    if (!anim) { hide(); return; }
    ocean.classList.add("is-surfacing");
    hero.scrollIntoView({ behavior: "smooth", block: "start" });
    hideTimer = setTimeout(hide, 900);
  }

  const homeChip = ocean.querySelector(".home-chip");
  if (homeChip) homeChip.addEventListener("click", e => { e.preventDefault(); surface({ push: true }); });

  // hero hand-off: Data "See work" sinks into the About strip
  document.querySelectorAll('a[href="#about"], a[href="#data"]').forEach(a => {
    if (ocean.contains(a)) return;
    a.addEventListener("click", e => { e.preventDefault(); enter(0, { push: true, sink: true }); });
  });

  // routing: #home / empty = HOME, #about ... #contact = DATA (also for Back / Forward)
  function route(smooth) {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    // Design-side hashes belong to studio.js: just step aside
    if (h === "secret") return;            // secret page overlay (secret.js)
    if (h === "design" || h.startsWith("design-")) { if (isData()) { clearTimeout(hideTimer); ocean.classList.remove("is-surfacing"); ocean.hidden = true; } return; }
    const i = h === "data" ? 0 : ids.indexOf(h);
    if (i < 0) { if (isData()) surface({ smooth }); return; }
    if (isData() && aligned()) { go(i); return; }
    enter(i, { smooth });
  }
  addEventListener("popstate", () => route(true));
  addEventListener("hashchange", () => route(true));

  // if the user drags the scrollbar all the way back up, that counts as going home
  addEventListener("scroll", () => {
    if (!isData() || scrollY > 2 || ocean.classList.contains("is-surfacing")) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { if (isData() && scrollY <= 2 && performance.now() > lockUntil) surface({ smooth: false }); }, 400);
  }, { passive: true });

  // ---------- boot ----------
  go(0, { noHash: true, force: true });
  ocean.classList.add("is-built");
  route(false);
  requestAnimationFrame(() => ocean.classList.add("is-live"));   // enable transitions after first paint
})();
