// Top bar state, scroll reveals, project filters, gallery tabs and the photo lightbox.
{
  document.getElementById("year").textContent = new Date().getFullYear();

  // Top bar turns solid once the cover image has scrolled past.
  const bar = document.querySelector(".topbar");
  const cover = document.querySelector(".cover");
  const setBar = () => bar.classList.toggle("solid", cover.getBoundingClientRect().bottom < 70);
  addEventListener("scroll", setBar, { passive: true });
  setBar();

  // Highlight the nav link for the section in view.
  const links = [...document.querySelectorAll(".topbar nav a")];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting)
      links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Fade sections up as they enter.
  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  // Project category filters.
  const fbtns = document.querySelectorAll("#projects .filters button");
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

  // Gallery tabs.
  const tabs = document.querySelectorAll("#gallery [role=tab]");
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => { x.classList.toggle("on", x === t); x.setAttribute("aria-selected", x === t); });
    document.querySelectorAll(".gallery").forEach((g) => {
      const show = g.dataset.gallery === t.dataset.tab;
      g.hidden = !show;
      g.classList.remove("fade");
      if (show) { void g.offsetWidth; g.classList.add("fade"); }
    });
  }));

  // Lightbox.
  const box = document.querySelector(".lightbox");
  if (box && typeof box.showModal === "function") {
    const img = box.querySelector("img");
    const cap = box.querySelector(".lightbox-caption");
    document.querySelectorAll(".gallery").forEach((g) =>
      g.addEventListener("click", (e) => {
        const t = e.target.closest("img");
        if (!t) return;
        img.src = t.currentSrc || t.src;
        img.alt = t.alt;
        cap.textContent = t.closest("figure").querySelector("figcaption")?.textContent || "";
        box.showModal();
      })
    );
    box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  }
}
