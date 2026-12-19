/* ==========================================================================
   About Us Page JavaScript (js/about.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".team-card, .mv-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(12px)";
    card.style.transition = `opacity 0.4s ease ${index * 0.08}s, transform 0.4s ease ${index * 0.08}s`;
    requestAnimationFrame(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    });
  });
});
