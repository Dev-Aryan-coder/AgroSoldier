/* ==========================================================================
   Contact Us Page JavaScript (js/contact.js)
   - Pre-fills message if redirected from Programs page
   - Validates form & opens WhatsApp with pre-filled inquiry message
   ========================================================================== */

const WHATSAPP_NUMBER = "919075001484";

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

    const whatsappText = [
      "Namaste Mane Agro Soldier Foundation,",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Mobile: ${phone}`,
      `Message: ${msg}`
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    statusEl.className = "form-status success";
    statusEl.textContent = `Thank you, ${name}! WhatsApp has been opened in a new tab with your message ready — just click Send. `;

    const fallbackLink = document.createElement("a");
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "Click here if it didn't open.";
    fallbackLink.style.textDecoration = "underline";
    fallbackLink.style.fontWeight = "600";
    statusEl.appendChild(fallbackLink);

    form.reset();
  });
});
