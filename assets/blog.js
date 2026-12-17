// The blog: reading progress on posts and the "Copy link" button. No dependencies.
(() => {
  const bar = document.querySelector(".progress span");
  const article = document.querySelector(".article .prose");
  if (bar && article) {
    let ticking = false;
    const update = () => {
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      bar.style.transform = `scaleX(${done})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  document.querySelectorAll(".share__copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.url);
        btn.textContent = "Link copied";
      } catch {
        window.prompt("Copy this link:", btn.dataset.url);
      }
      setTimeout(() => { btn.textContent = "Copy link"; }, 2000);
    });
  });
})();
