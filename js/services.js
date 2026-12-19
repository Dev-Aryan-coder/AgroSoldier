/* ==========================================================================
   Services / Programs Page JavaScript (js/services.js)
   - Pre-fills inquiry redirect to Contact page based on selected program
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const inquiryButtons = document.querySelectorAll("[data-program]");
  inquiryButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const program = btn.getAttribute("data-program");
      window.location.href = `contact.html?program=${encodeURIComponent(program)}#contactFormSection`;
    });
  });
});
