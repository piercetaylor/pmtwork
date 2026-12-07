// Footer year, scroll reveals, and click-to-enlarge for gallery photos.
{
  document.getElementById("year").textContent = new Date().getFullYear();

  const targets = document.querySelectorAll(".reveal, .gallery figure");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        if (el.matches(".gallery figure")) {
          const i = [...el.parentElement.children].indexOf(el);
          el.style.transitionDelay = `${(i % 3) * 90}ms`;
        }
        el.classList.add("in");
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add("in"));
  }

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
