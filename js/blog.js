/* ==========================================================================
   Blog / Resources Page JavaScript (js/blog.js)
   - Category filtering
   - Expandable full article summary
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const blogCards = document.querySelectorAll(".blog-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      blogCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        card.style.display = category === "all" || cardCat === category ? "flex" : "none";
      });
    });
  });

  document.querySelectorAll(".read-more-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const extra = btn.previousElementSibling;
      if (!extra) return;
      const isOpen = extra.classList.toggle("open");
      btn.textContent = isOpen ? "Show less ↑" : "Read full guide →";
    });
  });
});
