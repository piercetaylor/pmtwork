// Footer year + click-to-enlarge for gallery photos.
document.getElementById("year").textContent = new Date().getFullYear();

const box = document.querySelector(".lightbox");
if (box && typeof box.showModal === "function") {
  const img = box.querySelector("img");
  const cap = box.querySelector(".lightbox-caption");
  document.querySelectorAll(".gallery").forEach((g) =>
    g.addEventListener("click", (e) => {
      const target = e.target.closest("img");
      if (!target) return;
      img.src = target.currentSrc || target.src;
      img.alt = target.alt;
      cap.textContent = target.closest("figure").querySelector("figcaption")?.textContent || "";
      box.showModal();
    })
  );
  box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
}
