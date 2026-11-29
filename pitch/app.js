(() => {
  const sections = [...document.querySelectorAll("main > section")];
  const navLinks = [...document.querySelectorAll(".bar nav a")];
  const secNum = document.getElementById("secNum");
  const bar = document.getElementById("progress");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- 1. build steps: each point appears on → ---------- */
  const FRAGS = {
    top: ".pains li, .team",
    evidence: ".stat, .method",
    gap: ".lane.now, .lane.next, .gaptable",
    solution: ".lead, #journey li, .roles article",
    demo: ".scope",
    benefits: ".cards3 article",
    risks: ".risks article, .note",
    plan: ".lead, .roadmap li",
    qa: ".links, .refs, .disclaimer",
  };
  const frags = sections.map((s) => {
    const list = [...s.querySelectorAll(FRAGS[s.id] || "_none")];
    list.forEach((el) => el.classList.add("frag"));
    return list;
  });
  let presenting = false;   // becomes true on the first arrow press
  let userScrolled = false; // mouse/touch scrolling reveals sections fully
  ["wheel", "touchmove"].forEach((ev) => addEventListener(ev, () => { userScrolled = true; presenting = false; }, { passive: true }));
  let cur = 0;              // current section index
  const shown = sections.map(() => 0); // revealed frag count per section

  const setShown = (si, n) => {
    shown[si] = n;
    frags[si].forEach((el, i) => el.classList.toggle("shown", i < n));
  };
  const showAll = (si) => setShown(si, frags[si].length);

  // normal scrolling (not presenting): reveal everything as it comes into view
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (!presenting && userScrolled) { const si = sections.indexOf(e.target.closest("main > section")); if (si >= 0) showAll(si); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal, #journey, main > section").forEach((el) => io.observe(el));

  /* ---------- 2. section tracking ---------- */
  const markSection = (idx) => {
    cur = idx;
    secNum.textContent = sections[idx].dataset.n;
    navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + sections[idx].id));
  };
  let scrollingByKey = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    if (scrollingByKey) return;
    const y = scrollY + innerHeight * 0.5;
    let idx = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
    if (idx !== cur) markSection(idx);
  };
  addEventListener("scroll", onScroll, { passive: true });
  markSection(0); onScroll();

  const goSection = (idx, fromEnd) => {
    idx = Math.max(0, Math.min(sections.length - 1, idx));
    markSection(idx);
    sections[idx].querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    document.getElementById("journey").classList.add("in");
    if (fromEnd) showAll(idx); else setShown(idx, 0);
    scrollingByKey = true;
    sections[idx].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    setTimeout(() => (scrollingByKey = false), 900);
    if (sections[idx].id === "demo") demoEnter(fromEnd);
  };
  const bringIntoView = (el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom > innerHeight - 24 || r.top < 70) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: r.height > innerHeight * 0.7 ? "start" : "center" });
  };

  const next = async () => {
    presenting = true;
    const s = sections[cur];
    if (s.id === "demo") {
      // the scenario comes first: every → is one journey step until the last one
      if (busy) return;
      if (scn < STEPS.length - 1) {
        if (shown[cur]) setShown(cur, 0);
        const g = document.querySelector(".demo-grid").getBoundingClientRect();
        if (g.top < 40 || g.top > 140) document.querySelector(".demo-grid").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        await runTo(scn + 1);
        return;
      }
    }
    if (shown[cur] < frags[cur].length) { setShown(cur, shown[cur] + 1); bringIntoView(frags[cur][shown[cur] - 1]); return; }
    if (cur < sections.length - 1) goSection(cur + 1, false);
  };
  const prev = async () => {
    presenting = true;
    const s = sections[cur];
    if (shown[cur] > 0) { setShown(cur, shown[cur] - 1); if (shown[cur] > 0) bringIntoView(frags[cur][shown[cur] - 1]); else if (s.id === "demo") document.querySelector(".demo-grid").scrollIntoView({ behavior: "smooth" }); return; }
    if (s.id === "demo" && busy) return;
    if (s.id === "demo" && scn > 0) { await runTo(scn - 1); return; }
    if (cur > 0) goSection(cur - 1, true);
  };

  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && t.closest && t.closest("input, textarea, select")) return;
    const fwd = ["ArrowRight", "PageDown", " "].includes(e.key) && !(e.key === " " && t && t.closest && t.closest("button, a"));
    const back = ["ArrowLeft", "PageUp"].includes(e.key);
    if (!fwd && !back) return;
    e.preventDefault();
    fwd ? next() : prev();
  };
  addEventListener("keydown", onKey);
  // nav links jump to a section with everything shown
  navLinks.forEach((a) => a.addEventListener("click", () => { const i = sections.findIndex((s) => "#" + s.id === a.getAttribute("href")); if (i >= 0) { presenting = true; markSection(i); scrollingByKey = true; setTimeout(() => (scrollingByKey = false), 1200); if (sections[i].id === "demo") { setShown(i, 0); demoEnter(false); } else showAll(i); } }));

  /* theme */
  const themeBtn = document.getElementById("theme");
  const applyTheme = (t) => {
    document.documentElement.dataset.theme = t;
    themeBtn.textContent = t === "dark" ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("pitch-theme", t); localStorage.setItem("movio-theme", t); } catch {}
    try { const b = frame.contentDocument.querySelector("[data-action=theme]"); if (b && frame.contentDocument.documentElement.dataset.theme !== t) b.click(); } catch {}
  };
  themeBtn.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- 3. live demo: scripted journey ---------- */
  const frame = document.getElementById("site");
  const addr = document.getElementById("addr");
  const list = document.getElementById("scenario");
  const W = () => frame.contentWindow, D = () => frame.contentDocument;
  const $ = (sel) => D().querySelector(sel);
  const $$ = (sel) => [...D().querySelectorAll(sel)];
  const click = (sel, i = 0) => { const el = typeof sel === "string" ? $$(sel)[i] : sel; if (el) el.click(); return el; };
  const top = () => { try { W().scrollTo({ top: 0, behavior: "instant" }); } catch {} };
  const into = (sel, block = "center") => { const el = $(sel); if (el) el.scrollIntoView({ block, behavior: "instant" }); };

  const STEPS = [
    { t: "Arrive on MOVIO", d: "Featured film, Now Showing and the Food & Drinks entry.", a: "home", run: () => top(), pulse: ".hero-actions" },
    { t: "Choose the nearest cinema", d: "“Where?” sets the branch for ticket prices and the food menu.", a: "home", run: () => { const s = $("#home-branch"); s.value = "riyadh"; s.dispatchEvent(new Event("change", { bubbles: true })); into(".where-bar"); }, pulse: ".where-bar" },
    { t: "Pick a film", d: "The Now Showing row. One click on a poster starts the booking.", a: "home", run: () => into("#rail-a", "center"), pulse: "#rail-a" },
    { t: "Date & showtime", d: "Branch already selected. Choose the day and the time.", a: "booking / showtime", run: () => { click('#rail-a .poster[data-id="hunger-games"]'); click("[data-action=date]", 1); click("[data-action=time]", 1); top(); }, pulse: ".times" },
    { t: "Choose seats", d: "Seat map with reserved seats. Two seats picked.", a: "booking / seats", run: () => { click("[data-action=next]"); click("[data-action=seat]:not([disabled])", 19); click("[data-action=seat]:not([disabled])", 20); top(); }, pulse: ".seat-map" },
    { t: "Food & Drinks (optional)", d: "Continue to the food step: this branch's menu by category, with Skip food.", a: "booking / food", run: () => { click("[data-action=next]"); top(); }, pulse: ".menu-browser" },
    { t: "Open a combo", d: "Tap a product: choose the drink and quantity, then see the price.", a: "booking / food", run: () => { click("[data-action=product]", 0); }, pulse: "dialog" },
    { t: "Add to cart", d: "The combo lands in the cart and the total updates.", a: "booking / food", run: () => { click("[data-action=add-cart]"); top(); }, pulse: ".cart-panel" },
    { t: "Add popcorn too", d: "Switch to the Popcorn tab and add salted popcorn.", a: "booking / food", run: () => { click('[data-action=category][data-id="popcorn"]'); click("[data-action=product]", 0); click("[data-action=add-cart]"); top(); }, pulse: ".cart-panel" },
    { t: "Review — one checkout", d: "Tickets and food on one page, each with Edit.", a: "booking / review & pay", run: () => { click("[data-action=next]"); top(); }, pulse: ".booking-content" },
    { t: "Same booking, in Arabic", d: "Switch language mid-booking: nothing is lost (RTL).", a: "booking / review & pay", run: () => { click("[data-action=language]"); top(); }, pulse: ".booking-summary" },
    { t: "Pay (simulated)", d: "Back to English and pay. No money is charged in the prototype.", a: "booking / ticket", run: () => { click("[data-action=language]"); click("[data-action=next]"); top(); }, pulse: ".digital-ticket" },
    { t: "Ticket + pickup code", d: "A separate food pickup QR, order number and status. The kitchen marks it Ready.", a: "booking / ticket", run: () => { click("[data-action=ready]"); into(".pickup-card"); }, pulse: ".pickup-card" },
    { t: "My bookings", d: "The history page: every booking with its ticket and pickup code.", a: "my-bookings", run: () => { click("header [data-action=orders]"); click("[data-action=order-toggle]", 0); top(); }, pulse: ".order-card" },
  ];
  document.getElementById("scnTotal").textContent = STEPS.length;
  list.innerHTML = STEPS.map((s, i) => `<li><button data-i="${i}"><b>${String(i + 1).padStart(2, "0")}</b><span>${s.t}<small>${s.d}</small></span></button></li>`).join("");
  let scn = -1, busy = false, ready = null;

  const pulse = (sel) => {
    try {
      $$(".demo-pulse").forEach((e) => e.classList.remove("demo-pulse"));
      const el = $(sel); if (!el) return;
      // bring the highlighted part fully into the screen so nobody has to scroll
      if (el.tagName !== "DIALOG") {
        const r = el.getBoundingClientRect(), vh = W().innerHeight, bar = $(".actionbar") ? 96 : 0;
        if (r.top < 90 || r.bottom > vh - bar) {
          const y = W().scrollY + r.top - (r.height > vh - bar - 120 ? 100 : (vh - bar - r.height) / 2);
          W().scrollTo({ top: Math.max(0, y), behavior: reduced ? "instant" : "smooth" });
        }
      }
      void el.offsetWidth; el.classList.add("demo-pulse");
    } catch {}
  };
  const paint = () => {
    [...list.children].forEach((li, i) => { li.classList.toggle("on", i === scn); li.classList.toggle("done", i < scn); });
    document.getElementById("scnNum").textContent = Math.max(1, scn + 1);
    document.getElementById("scnBar").style.width = ((Math.max(0, scn) + 1) / STEPS.length) * 100 + "%";
    const li = list.children[scn]; if (li) li.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
    addr.textContent = "movio-cinema / " + (STEPS[scn]?.a || "home");
  };
  const fresh = () => new Promise((resolve) => {
    try { sessionStorage.removeItem("movio-booking-v1"); localStorage.removeItem("movio-orders"); localStorage.setItem("movio-language", "en"); localStorage.setItem("movio-theme", document.documentElement.dataset.theme || "dark"); } catch {}
    ready = resolve;
    frame.src = "../cinema/?demo=" + Date.now() + "#home";
  });
  frame.addEventListener("load", () => {
    try {
      const d = D();
      const st = d.createElement("style");
      st.textContent = "h1:focus{outline:none!important}.demo-pulse{position:relative;outline:3px solid #f5b301!important;outline-offset:6px;border-radius:12px;animation:demoPulse 1.4s ease-out 2}@keyframes demoPulse{0%{box-shadow:0 0 0 0 #f5b30199}100%{box-shadow:0 0 0 22px #f5b30100}}";
      d.head.appendChild(st);
      d.addEventListener("keydown", onKey); // keep arrows working when focus is inside the site
    } catch {}
    if (ready) { const r = ready; ready = null; setTimeout(r, 250); }
  });

  async function runTo(target) {
    if (busy) return; busy = true;
    target = Math.max(0, Math.min(STEPS.length - 1, target));
    try {
      if (target <= scn || scn < 0) { await fresh(); scn = 0; STEPS[0].run(); }
      while (scn < target) { scn++; STEPS[scn].run(); await wait(60); }
      paint();
      setTimeout(() => pulse(STEPS[scn].pulse), 120);
    } catch (err) { console.warn("demo step failed", err); }
    busy = false;
    frame.blur(); window.focus();
  }
  function demoEnter(fromEnd) {
    if (scn < 0) runTo(0);
    if (fromEnd && scn < STEPS.length - 1) runTo(STEPS.length - 1);
  }
  list.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { presenting = true; markSection(sections.findIndex((s) => s.id === "demo")); runTo(Number(b.dataset.i)); } });
  document.getElementById("reset").addEventListener("click", () => { scn = -1; runTo(0); });

  // start the demo quietly when it first comes into view
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { if (scn < 0) runTo(0); o.disconnect(); } }, { threshold: 0.1 }).observe(document.getElementById("demo"));

  // desktop / phone preview: render the site at a real screen size and scale it to fit
  const vp = document.getElementById("viewport");
  let mode = "desktop";
  const SIZES = { desktop: [1440, 960], phone: [390, 844] };
  const fit = () => {
    const [w, h] = SIZES[mode];
    const avail = vp.parentElement.clientWidth;
    const maxH = Math.max(320, innerHeight - 190);
    let scale = mode === "desktop" ? Math.min(avail / w, maxH / h) : Math.min(maxH / h, 1, (avail - 40) / w);
    frame.style.width = w + "px"; frame.style.height = h + "px";
    frame.style.transform = `scale(${scale})`;
    vp.style.height = Math.round(h * scale + (mode === "phone" ? 24 : 0)) + "px";
    vp.style.setProperty("--fw", Math.round(w * scale) + "px");
  };
  document.querySelectorAll(".device button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".device button").forEach((x) => x.classList.toggle("on", x === b));
    mode = b.dataset.w; vp.classList.toggle("phone", mode === "phone"); fit();
  }));
  addEventListener("resize", fit); fit();
  applyTheme(document.documentElement.dataset.theme || "dark");
})();
