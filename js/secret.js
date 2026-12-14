/* Secret page: click the name letters R, U, N (in "Tarun") in order.
   Wrong letter resets. Hash #secret. Text lives in js/content-secret.js. */
(() => {
  const S = window.SECRET || {};
  const letters = document.querySelector(".name__letters");
  if (!letters) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CODE = [2, 3, 4];                 // chip indexes of r, u, n in "Tarun Challa"
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- build overlay ----------
  const el = document.createElement("div");
  el.className = "secret"; el.hidden = true; el.tabIndex = -1;
  el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", S.heading || "Secret");
  el.innerHTML = `
    <div class="secret__tiles" aria-hidden="true"></div>
    <div class="secret__bg" aria-hidden="true"></div>
    <p class="secret__quote">${esc(S.quote || "")}</p>
    <div class="secret__body">
      <h2 class="secret__h">${esc(S.heading || "")}</h2>
      ${(S.paragraphs || []).map(p => `<p class="secret__p">${esc(p)}</p>`).join("")}
    </div>
    <a class="secret__back" href="#home">← ${esc(S.back || "back")}</a>`;
  document.body.appendChild(el);
  const tiles = el.querySelector(".secret__tiles");
  const back = el.querySelector(".secret__back");

  function makeTiles() {
    const cols = innerWidth < 600 ? 5 : 10, rows = Math.ceil(cols * innerHeight / innerWidth) + 1;
    tiles.style.setProperty("--cols", cols);
    const pal = ["#dcb8c0", "#cdbbd6", "#e3c6cc", "#c4b6d6", "#d6bfd0"];
    tiles.innerHTML = Array.from({ length: cols * rows }, () =>
      `<i style="--t:${pal[Math.random() * pal.length | 0]};--d:${(Math.random() * 0.7).toFixed(2)}s"></i>`).join("");
  }

  let timers = [], openNow = false;
  const later = (fn, ms) => timers.push(setTimeout(fn, reduce ? 0 : ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  function open(animated) {
    if (openNow) return; openNow = true; clear();
    el.className = "secret"; el.hidden = false;
    document.documentElement.classList.add("secret-open");
    if (!animated) { el.classList.add("is-bg", "is-body"); el.focus({ preventScroll: true }); return; }
    makeTiles();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
    later(() => el.classList.add("is-bg"), 1100);
    later(() => el.classList.add("is-quote"), 1500);
    later(() => el.classList.remove("is-quote"), 4300);
    later(() => { el.classList.add("is-body"); el.focus({ preventScroll: true }); }, 5100);
  }
  function close() {
    if (!openNow) return; openNow = false; clear();
    el.classList.add("is-out");
    later(() => { el.hidden = true; el.className = "secret"; tiles.innerHTML = ""; document.documentElement.classList.remove("secret-open"); }, 600);
  }
  const isSecret = () => location.hash.toLowerCase() === "#secret";
  function leave() {
    if (history.state && history.state.secret) history.back();
    else { history.replaceState(null, "", "#home"); close(); }
  }

  // intro drop is done after ~2.5s: let letters take click wiggles from then on
  setTimeout(() => letters.classList.add("is-settled"), 2600);

  // ---------- the code ----------
  let step = 0, resetT;
  letters.addEventListener("click", e => {
    const chip = e.target.closest(".chip"); if (!chip) return;
    e.stopPropagation();
    chip.classList.remove("is-wiggle"); void chip.offsetWidth;          // restart the wiggle
    chip.classList.add("is-wiggle", "is-tap");
    clearTimeout(chip._t); chip._t = setTimeout(() => chip.classList.remove("is-wiggle", "is-tap"), 520);
    const i = [...letters.children].indexOf(chip);
    step = i === CODE[step] ? step + 1 : (i === CODE[0] ? 1 : 0);
    clearTimeout(resetT); resetT = setTimeout(() => (step = 0), 5000);
    if (step === CODE.length) {
      step = 0;
      history.pushState({ secret: true }, "", "#secret");
      open(true);
    }
  });

  back.addEventListener("click", e => { e.preventDefault(); leave(); });
  addEventListener("keydown", e => { if (openNow && e.key === "Escape") leave(); });
  const sync = () => { if (isSecret()) open(false); else close(); };
  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  if (isSecret()) open(false);
})();
