// Scroll-driven intro, growing research stem, pinned sideways gallery, plus filters and lightbox.
{
  document.getElementById("year").textContent = new Date().getFullYear();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  const bar = document.querySelector(".progress");
  const intro = document.querySelector(".intro");
  const photo = document.querySelector(".intro-photo");
  const text = document.querySelector(".intro-text");
  const hint = document.querySelector(".scroll-hint");
  const stem = document.querySelector(".stem");
  const nodes = [...document.querySelectorAll(".node")];
  const hs = document.querySelector(".hscroll");
  const track = document.querySelector(".hscroll-track");
  const figs = [...document.querySelectorAll(".hscroll figure img")];

  // The gallery section is tall enough to scroll the whole track sideways.
  let travel = 0;
  const sizeGallery = () => {
    if (reduce) return;
    travel = Math.max(0, track.scrollWidth - innerWidth);
    hs.style.height = `${innerHeight + travel}px`;
  };

  const frame = () => {
    const y = scrollY, vh = innerHeight;
    bar.style.setProperty("--p", clamp(y / (document.documentElement.scrollHeight - vh)));
    if (reduce) return;

    // Intro: photo full-bleed at the top, shrinks aside while the name slides in.
    const s = clamp(y / (intro.offsetHeight - vh) * 1.15);
    photo.style.setProperty("--s", s);
    text.style.setProperty("--s", clamp((s - .35) / .55));
    hint.style.setProperty("--s", s);

    // Research stem grows with scroll; each node lights as the stem reaches it.
    const r = stem.getBoundingClientRect();
    const g = clamp((vh * .6 - r.top) / r.height);
    stem.style.setProperty("--grow", g);
    nodes.forEach((n) => n.classList.toggle("lit", n.getBoundingClientRect().top < vh * .6));

    // Gallery: vertical scroll drives the track sideways, with slight parallax inside each photo.
    const h = hs.getBoundingClientRect();
    const p = clamp(-h.top / Math.max(1, travel));
    track.style.transform = `translateX(${-p * travel}px)`;
    figs.forEach((img) => {
      const b = img.parentElement.getBoundingClientRect();
      img.style.setProperty("--par", ((b.left + b.width / 2) / innerWidth - .5) * -6);
    });
  };
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
  addEventListener("resize", () => { sizeGallery(); frame(); });
  addEventListener("load", () => { sizeGallery(); frame(); });
  sizeGallery(); frame();

  // Section reveals.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    if (el.classList.contains("pcard")) el.style.transitionDelay = `${(i % 3) * 70}ms`;
    io.observe(el);
  });

  // Sidebar: mark the section in view.
  const links = [...document.querySelectorAll(".toc a")];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting)
      links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("#about, #research, #projects, #teaching, #gallery").forEach((s) => spy.observe(s));

  // Project filters.
  const fbtns = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".pcard");
  fbtns.forEach((b) => b.addEventListener("click", () => {
    fbtns.forEach((x) => x.classList.toggle("on", x === b));
    let i = 0;
    cards.forEach((c) => {
      const show = b.dataset.filter === "all" || c.dataset.cat === b.dataset.filter;
      c.classList.toggle("hide", !show);
      c.classList.remove("pop");
      if (show) { void c.offsetWidth; c.style.animationDelay = `${i++ * 50}ms`; c.classList.add("pop"); }
    });
  }));

  // Lightbox.
  const box = document.querySelector(".lightbox");
  if (box && typeof box.showModal === "function") {
    const img = box.querySelector("img");
    const cap = box.querySelector(".lightbox-caption");
    track.addEventListener("click", (e) => {
      const t = e.target.closest("img");
      if (!t) return;
      img.src = t.currentSrc || t.src;
      img.alt = t.alt;
      cap.textContent = t.closest("figure").querySelector("figcaption")?.textContent || "";
      box.showModal();
    });
    box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  }
}
