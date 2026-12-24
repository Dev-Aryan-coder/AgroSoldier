/* ==========================================================================
   Donate Page JavaScript (js/donate.js)
   - Zero inline JS (CSP script-src 'self' compatible)
   - Copy UPI ID helper (foundationmane@nyes)
   - Converts INR amount into Indian numbering words
   - Generates printable Donation Acknowledgement Receipt ("Pending Verification")
   - Opens WhatsApp with pre-filled verification details for Mane sir's team
   ========================================================================== */

const DONATE_WHATSAPP = "919075001484";
const OFFICIAL_UPI_ID = "foundationmane@nyes";
/* Paste your deployed Google Apps Script Web App URL below (see docs/google-sheets-setup.md).
   Leave empty "" until ready — the receipt & WhatsApp flow still works safely without it. */
const DONATE_SHEET_WEBHOOK_URL = "";

async function saveDonationToSheet(payload) {
  if (!DONATE_SHEET_WEBHOOK_URL) {
    return { sent: false, reason: "not-configured" };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    await fetch(DONATE_SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    return { sent: true };
  } catch (_) {
    return { sent: false, reason: "network-error" };
  } finally {
    clearTimeout(timeoutId);
  }
}

function numberToIndianWords(num) {
  const n = Math.floor(Number(num));
  if (!Number.isFinite(n) || n <= 0) return "";

  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"
  ];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const twoDigits = (x) => {
    if (x < 20) return ones[x];
    return tens[Math.floor(x / 10)] + (x % 10 ? " " + ones[x % 10] : "");
  };

  const threeDigits = (x) => {
    const h = Math.floor(x / 100);
    const rem = x % 100;
    return (h ? ones[h] + " Hundred" + (rem ? " " : "") : "") + (rem ? twoDigits(rem) : "");
  };

  let remaining = n;
  const parts = [];

  const crore = Math.floor(remaining / 10000000);
  if (crore) {
    parts.push(`${threeDigits(crore)} Crore`);
    remaining %= 10000000;
  }

  const lakh = Math.floor(remaining / 100000);
  if (lakh) {
    parts.push(`${twoDigits(lakh)} Lakh`);
    remaining %= 100000;
  }

  const thousand = Math.floor(remaining / 1000);
  if (thousand) {
    parts.push(`${twoDigits(thousand)} Thousand`);
    remaining %= 1000;
  }

  if (remaining) {
    parts.push(threeDigits(remaining));
  }

  return `${parts.join(" ")} Rupees Only`;
}

document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.getElementById("copyUpiBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const dateInput = document.getElementById("donorDate");
  const form = document.getElementById("donateForm");
  const statusEl = document.getElementById("donateStatus");
  const receiptCard = document.getElementById("receiptCard");
  const receiptRows = document.getElementById("receiptRows");
  const rcptRef = document.getElementById("rcptRef");
  const rcptDate = document.getElementById("rcptDate");
  const printBtn = document.getElementById("printReceiptBtn");
  const waVerifyLink = document.getElementById("whatsappVerifyLink");

  // Default payment date to today
  if (dateInput && !dateInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(OFFICIAL_UPI_ID);
        copyFeedback.textContent = "Copied: foundationmane@nyes";
      } catch (_) {
        copyFeedback.textContent = "UPI ID: foundationmane@nyes (select to copy)";
      }
      setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("donorName").value.trim();
    const phone = document.getElementById("donorPhone").value.trim();
    const email = document.getElementById("donorEmail").value.trim();
    const city = document.getElementById("donorCity").value.trim();
    const amountRaw = document.getElementById("donorAmount").value.trim();
    const amountNum = Number(amountRaw);
    const payDate = dateInput ? dateInput.value : "";
    const utr = document.getElementById("donorUtr").value.trim();
    const purpose = document.getElementById("donorPurpose").value;

    if (!name || !phone || !city || !amountRaw || !Number.isFinite(amountNum) || amountNum <= 0 || !payDate || !utr) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please fill in all required fields marked with * (including a valid amount and UPI UTR/Reference number).";
      return;
    }

    const amountWords = numberToIndianWords(amountNum);
    const formattedAmount = `₹ ${amountNum.toLocaleString("en-IN")}`;
    const refId = `MASF-ACK-${payDate.replaceAll("-", "")}-${utr.slice(-4).toUpperCase()}`;

    const whatsappLines = [
      "Namaste Mane AgroSoldier Foundation,",
      "I have made a donation to the official Foundation UPI ID (foundationmane@nyes). Please verify and issue the official receipt:",
      "",
      `Acknowledgement Ref: ${refId}`,
      `Donor Name: ${name}`,
      `Mobile: ${phone}`,
      email ? `Email: ${email}` : null,
      `City / State: ${city}`,
      `Amount: ${formattedAmount} (${amountWords})`,
      `Payment Date: ${payDate}`,
      `UPI UTR / Ref No.: ${utr}`,
      `Purpose: ${purpose}`
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${DONATE_WHATSAPP}?text=${encodeURIComponent(whatsappLines.join("\n"))}`;

    if (receiptCard && receiptRows && rcptRef && rcptDate) {
      rcptRef.textContent = refId;
      rcptDate.textContent = payDate;
      receiptRows.innerHTML = "";

      const rows = [
        ["Donor Name", name, false],
        ["Mobile Number", phone, false],
        ["Email Address", email || "—", false],
        ["City / Village & State", city, false],
        ["Amount (Figures)", formattedAmount, false],
        ["Payment Mode / UPI ID", `UPI (${OFFICIAL_UPI_ID})`, false],
        ["Amount (Words)", amountWords, true],
        ["UTR / Transaction Ref", utr, false],
        ["Purpose of Donation", purpose, false],
        ["Status", "Submitted — Pending Bank Verification by Foundation", true]
      ];

      rows.forEach(([label, value, fullSpan]) => {
        const div = document.createElement("div");
        div.className = fullSpan ? "receipt-row full-span" : "receipt-row";
        const strong = document.createElement("strong");
        strong.textContent = label;
        const span = document.createElement("span");
        span.textContent = value;
        div.appendChild(strong);
        div.appendChild(span);
        receiptRows.appendChild(div);
      });

      if (waVerifyLink) waVerifyLink.href = whatsappUrl;
      receiptCard.hidden = false;
      receiptCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Non-blocking save to Google Sheet tracker (when DONATE_SHEET_WEBHOOK_URL is set)
    const sheetResult = await saveDonationToSheet({
      refId,
      name,
      phone,
      email: email || "",
      city,
      amount: amountNum,
      amountWords,
      payDate,
      utr,
      purpose,
      upiId: OFFICIAL_UPI_ID
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    statusEl.className = "form-status success";
    const sheetNote = sheetResult.sent
      ? " Your entry has also been logged for Foundation verification."
      : "";
    statusEl.textContent = `Thank you, ${name}! Your acknowledgement receipt (${refId}) is ready below.${sheetNote} WhatsApp has also opened with your details ready to send for verification. `;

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
