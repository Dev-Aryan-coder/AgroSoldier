/* ==========================================================================
   Global JavaScript - Navigation, Site Search, & Live Chat / WhatsApp Widget
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initSearchModal();
  initChatWidget();
});

function initMobileNav() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initSearchModal() {
  const openBtn = document.getElementById("openSearchBtn");
  const overlay = document.getElementById("searchOverlay");
  const closeBtn = document.getElementById("closeSearchBtn");
  const input = document.getElementById("siteSearchInput");
  const resultsBox = document.getElementById("searchResults");

  if (!openBtn || !overlay || !input || !resultsBox) return;

  const siteIndex = [
    { title: "Home — AI & IoT Smart Agriculture", desc: "Overview of our smart-farming NGO mission & impact", url: "index.html" },
    { title: "About Us — Our Story & Team", desc: "Mane Agro Soldier Foundation mission, vision, and leadership", url: "about.html" },
    { title: "Programs & Services — IoT Soil Sensors", desc: "Affordable soil moisture, pH, and temperature monitoring kits", url: "services.html#iot-sensors" },
    { title: "Programs & Services — AI Crop Doctor", desc: "Mobile AI leaf scanning for early crop disease detection", url: "services.html#ai-crop" },
    { title: "Programs & Services — Smart Solar Irrigation", desc: "Automated drip irrigation saving up to 45% water", url: "services.html#smart-irrigation" },
    { title: "Programs & Services — Farmer Tech Camps", desc: "Village workshops for farmers and rural youth", url: "services.html#training-camps" },
    { title: "Blog & Resources", desc: "Guides on smart irrigation, AI pest detection & IoT farming", url: "blog.html" },
    { title: "Join Us — Volunteer, Farmer Member, Donor", desc: "Enroll online or download the official PDF enrollment form", url: "join.html" },
    { title: "Donate — Official Foundation UPI QR", desc: "Support farmers using foundationmane@nyes and get an acknowledgement receipt", url: "donate.html" },
    { title: "Contact Us / Donate / Volunteer", desc: "Reach our team, view office map, or sponsor an IoT kit", url: "contact.html" },
    { title: "Privacy Policy", desc: "How we protect donor and farmer data", url: "privacy-policy.html" },
    { title: "Terms & Conditions", desc: "Website usage and foundation guidelines", url: "terms.html" }
  ];

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? siteIndex.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q)
        )
      : siteIndex.slice(0, 5);

    if (filtered.length === 0) {
      resultsBox.innerHTML = `<p style="color:#64748b;font-size:0.9rem;padding:8px;">No matching pages found. Try "IoT", "AI", "Blog", or "Contact".</p>`;
      return;
    }

    resultsBox.innerHTML = filtered
      .map(
        (item) => `
        <a href="${item.url}" class="search-result-item">
          <div>
            <strong>${item.title}</strong>
            <span>${item.desc}</span>
          </div>
          <span>→</span>
        </a>`
      )
      .join("");
  };

  openBtn.addEventListener("click", () => {
    overlay.classList.add("open");
    renderResults("");
    setTimeout(() => input.focus(), 50);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => overlay.classList.remove("open"));
  }

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay.classList.remove("open");
  });

  input.addEventListener("input", (e) => renderResults(e.target.value));
}

function initChatWidget() {
  const toggleBtn = document.getElementById("chatToggleBtn");
  const popup = document.getElementById("chatPopup");
  const closeBtn = document.getElementById("chatCloseBtn");

  if (!toggleBtn || !popup) return;

  toggleBtn.addEventListener("click", () => {
    popup.classList.toggle("open");
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => popup.classList.remove("open"));
  }
}
