(() => {
  const sections = [...document.querySelectorAll("main > section")];
  const navLinks = [...document.querySelectorAll(".bar nav a")];
  const secNum = document.getElementById("secNum");
  const bar = document.getElementById("progress");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll(".reveal, #journey").forEach((el) => io.observe(el));

  // active section, counter, progress
  let current = 0;
  const onScroll = () => {
    const y = scrollY + innerHeight * 0.35;
    let idx = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
    if (idx !== current || !secNum.textContent) {
      current = idx;
      secNum.textContent = sections[idx].dataset.n;
      const id = sections[idx].id;
      navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    }
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // keyboard: move between sections (ignored while typing or when focus is inside the demo)
  addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, select, iframe") || e.altKey || e.ctrlKey || e.metaKey) return;
    const next = ["ArrowRight", "PageDown"].includes(e.key), prev = ["ArrowLeft", "PageUp"].includes(e.key);
    if (!next && !prev) return;
    e.preventDefault();
    const i = Math.max(0, Math.min(sections.length - 1, current + (next ? 1 : -1)));
    sections[i].scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });

  // live demo controls
  const frame = document.getElementById("site");
  try { if (!localStorage.getItem("movio-language")) localStorage.setItem("movio-language", "en"); } catch {}
  frame.src = "../cinema/#home";
  const addr = document.getElementById("addr");
  const chapters = [...document.querySelectorAll("#chapters button")];
  const label = { "#home": "home", "#cinemas": "cinemas", "#food": "food-and-drinks", "#orders": "my-bookings" };
  const click = (sel) => { try { frame.contentDocument.querySelector(sel)?.click(); return true; } catch { return false; } };
  const go = (hash) => {
    chapters.forEach((b) => b.classList.toggle("on", b.dataset.go === hash));
    addr.textContent = "movio-cinema / " + label[hash];
    const map = { "#home": "header [data-action=movies]", "#cinemas": "header [data-action=cinemas]", "#food": "header [data-action=food]", "#orders": "header [data-action=orders]" };
    if (!click(map[hash])) frame.src = "../cinema/" + hash;
    try { frame.contentWindow.scrollTo(0, 0); } catch {}
  };
  chapters.forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));

  // reflect navigation that happens inside the iframe
  frame.addEventListener("load", () => {
    try {
      const w = frame.contentWindow;
      const sync = () => { const h = w.location.hash.split("/")[0] || "#home"; if (label[h]) { addr.textContent = "movio-cinema / " + label[h]; chapters.forEach((b) => b.classList.toggle("on", b.dataset.go === h)); } else if (h === "#booking") addr.textContent = "movio-cinema / booking / step " + (w.location.hash.split("/")[1] || 1); };
      w.addEventListener("hashchange", sync); w.addEventListener("popstate", sync); sync();
    } catch {}
  });

  document.getElementById("reset").addEventListener("click", () => {
    try { frame.contentWindow.sessionStorage.clear(); } catch {}
    frame.src = "../cinema/#home";
    chapters.forEach((b, i) => b.classList.toggle("on", i === 0));
    addr.textContent = "movio-cinema / home";
  });

  // desktop / phone preview
  const vp = document.getElementById("viewport");
  document.querySelectorAll(".device button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".device button").forEach((x) => x.classList.toggle("on", x === b));
    vp.classList.toggle("phone", b.dataset.w === "phone");
  }));
})();
