/* ==========================================================================
   Join Us / Enrollment Page JavaScript (js/join.js)
   - Zero inline JS (CSP script-src 'self' compatible)
   - Category pre-selection from cards or ?category= URL param
   - Auto-calculates age from Date of Birth
   - Validates & opens WhatsApp with structured enrollment message
   - Never transmits raw Aadhaar/PAN numbers in WhatsApp URLs
   - Renders printable summary with Office Use Only block
   ========================================================================== */

const ENROLL_WHATSAPP = "919075001484";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("enrollmentForm");
  const statusEl = document.getElementById("enrollStatus");
  const dobInput = document.getElementById("enrollDob");
  const ageInput = document.getElementById("enrollAge");
  const dateInput = document.getElementById("enrollDate");
  const printFormBtn = document.getElementById("printFormBtn");
  const printSummaryBtn = document.getElementById("printSummaryBtn");
  const summaryCard = document.getElementById("enrollmentSummaryCard");
  const summaryBody = document.getElementById("enrollmentSummaryBody");

  // Default declaration date to today
  if (dateInput && !dateInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  // Auto-calculate age from DOB
  if (dobInput && ageInput) {
    dobInput.addEventListener("change", () => {
      const dob = new Date(dobInput.value);
      if (Number.isNaN(dob.getTime())) return;
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age -= 1;
      }
      if (age >= 0 && age <= 120) {
        ageInput.value = String(age);
      }
    });
  }

  // Helper to check a category checkbox by value
  const selectCategory = (categoryName) => {
    const target = categoryName.toLowerCase();
    document.querySelectorAll('input[name="enrollCategory"]').forEach((box) => {
      if (box.value.toLowerCase().includes(target)) {
        box.checked = true;
      }
    });
  };

  // Pre-select from URL query parameter (?category=volunteer)
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get("category");
  if (urlCat) {
    selectCategory(urlCat);
  }

  // Role cards click handler
  document.querySelectorAll(".role-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-category");
      if (cat) selectCategory(cat);
      const section = document.getElementById("enrollmentFormSection");
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameInput = document.getElementById("enrollFullName");
      if (nameInput) setTimeout(() => nameInput.focus(), 400);
    });
  });

  if (printFormBtn) {
    printFormBtn.addEventListener("click", () => window.print());
  }

  if (printSummaryBtn) {
    printSummaryBtn.addEventListener("click", () => window.print());
  }

  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("enrollFullName").value.trim();
    const guardian = document.getElementById("enrollGuardianName").value.trim();
    const dob = dobInput ? dobInput.value : "";
    const age = ageInput ? ageInput.value.trim() : "";
    const gender = document.getElementById("enrollGender").value;
    const phone = document.getElementById("enrollPhone").value.trim();
    const email = document.getElementById("enrollEmail").value.trim();
    const address = document.getElementById("enrollAddress").value.trim();
    const village = document.getElementById("enrollVillage").value.trim();
    const taluka = document.getElementById("enrollTaluka").value.trim();
    const district = document.getElementById("enrollDistrict").value.trim();
    const pin = document.getElementById("enrollPin").value.trim();
    const aadhaarReady = document.getElementById("enrollAadhaarReady").checked ? "Yes (for offline verification)" : "Will submit at office";
    const panReady = document.getElementById("enrollPanReady").checked ? "Available" : "Not indicated";

    const categories = Array.from(document.querySelectorAll('input[name="enrollCategory"]:checked')).map((el) => el.value);
    const occupation = document.getElementById("enrollOccupation").value;
    const otherOcc = document.getElementById("enrollOtherOcc").value.trim();
    const farmArea = document.getElementById("enrollFarmArea").value.trim();
    const areaUnit = document.getElementById("enrollAreaUnit").value;
    const landType = document.getElementById("enrollLandType").value;
    const crops = document.getElementById("enrollCrops").value.trim();
    const interests = Array.from(document.querySelectorAll('input[name="enrollInterest"]:checked')).map((el) => el.value);

    const place = document.getElementById("enrollPlace").value.trim();
    const declDate = dateInput ? dateInput.value : "";
    const agreed = document.getElementById("enrollAgree").checked;

    if (!fullName || !guardian || !dob || !gender || !phone || !address || !village || !taluka || !district || !pin || !place || !declDate) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please fill in all required fields marked with *.";
      return;
    }

    if (categories.length === 0) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please select at least one Category of Association.";
      return;
    }

    if (!agreed) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please agree to the Declaration checkbox before submitting.";
      return;
    }

    const occLabel = occupation === "Other" && otherOcc ? `Other (${otherOcc})` : (occupation || "Not specified");
    const farmLabel = farmArea ? `${farmArea} ${areaUnit}${landType ? ` (${landType})` : ""}` : "Not applicable";

    const whatsappLines = [
      "Namaste Mane AgroSoldier Foundation,",
      "I would like to submit my Enrollment Application:",
      "",
      `Category: ${categories.join(", ")}`,
      `Full Name: ${fullName}`,
      `Father/Husband Name: ${guardian}`,
      `DOB / Age / Gender: ${dob}${age ? ` (${age} yrs)` : ""} | ${gender}`,
      `Mobile (WhatsApp): ${phone}`,
      email ? `Email: ${email}` : null,
      `Address: ${address}`,
      `Village / Taluka / District / PIN: ${village}, ${taluka}, ${district} - ${pin}`,
      `KYC Aadhaar Photocopy: ${aadhaarReady}`,
      `PAN Card: ${panReady}`,
      `Occupation: ${occLabel}`,
      `Farm Area: ${farmLabel}`,
      crops ? `Major Crops / Activities: ${crops}` : null,
      interests.length ? `Interests: ${interests.join(", ")}` : null,
      `Place / Date: ${place} | ${declDate}`,
      "",
      "I agree to the Foundation's Declaration rules & Section 8 Associate Membership terms."
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${ENROLL_WHATSAPP}?text=${encodeURIComponent(whatsappLines.join("\n"))}`;

    // Populate printable summary safely via DOM textContent
    if (summaryCard && summaryBody) {
      summaryBody.innerHTML = "";
      const summaryFields = [
        ["Category", categories.join(", ")],
        ["Full Name", fullName],
        ["Father's / Husband's Name", guardian],
        ["DOB / Age / Gender", `${dob}${age ? ` (${age} yrs)` : ""} | ${gender}`],
        ["Mobile (WhatsApp)", phone],
        ["Email", email || "—"],
        ["Address", `${address}, ${village}, ${taluka}, ${district} - ${pin}`],
        ["KYC Status", `Aadhaar: ${aadhaarReady} | PAN: ${panReady}`],
        ["Occupation", occLabel],
        ["Farm Area & Type", farmLabel],
        ["Major Crops / Activities", crops || "—"],
        ["Areas of Interest", interests.length ? interests.join(", ") : "—"],
        ["Place & Date", `${place} | ${declDate}`],
        ["Declaration", "Agreed by applicant"]
      ];

      summaryFields.forEach(([label, val]) => {
        const row = document.createElement("div");
        row.className = "summary-row";
        const strong = document.createElement("strong");
        strong.textContent = label;
        const span = document.createElement("span");
        span.textContent = val;
        row.appendChild(strong);
        row.appendChild(span);
        summaryBody.appendChild(row);
      });

      summaryCard.hidden = false;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    statusEl.className = "form-status success";
    statusEl.textContent = `Thank you, ${fullName}! WhatsApp has opened with your enrollment details pre-filled — just click Send. Your printable summary is also ready below. `;

    const fallbackLink = document.createElement("a");
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "Click here if WhatsApp didn't open.";
    fallbackLink.style.textDecoration = "underline";
    fallbackLink.style.fontWeight = "600";
    statusEl.appendChild(fallbackLink);
  });
});
