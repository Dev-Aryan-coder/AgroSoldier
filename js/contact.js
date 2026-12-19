/* ==========================================================================
   Contact Us Page JavaScript (js/contact.js)
   - Pre-fills message if redirected from Programs page
   - Validates form & displays confirmation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const program = params.get("program");
  const messageInput = document.getElementById("contactMessage");

  if (program && messageInput) {
    messageInput.value = `Hello, I am interested in: ${program}. Please share more details.`;
  }

  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const msg = messageInput.value.trim();

    if (!name || !email || !phone || !msg) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please fill in all fields before submitting.";
      return;
    }

    statusEl.className = "form-status success";
    statusEl.textContent = `Thank you, ${name}! Your message has been received. Our team will contact you shortly at ${phone}.`;
    form.reset();
  });
});
