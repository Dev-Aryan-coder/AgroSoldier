# Google Sheet Donation Tracker + Email Alerts (Option 1)

This free setup turns a private **Google Sheet** into Mane AgroSoldier Foundation's donation tracking panel — keeping the existing official QR (`foundationmane@nyes`) with **₹0 fees**.

Every time a donor submits the form on `/donate`, the entry is automatically:
1. Added as a new row in the Foundation's private Google Sheet (`Pending Verification` — or flagged `Duplicate UTR - Check Bank` if the same UTR is submitted twice).
2. Sent as an instant email alert to the Foundation's email (`maneagrosoldierfoundation@gmail.com` or whichever Gmail you set).
3. Ready for Excel/CSV export for the CA (**Form 10BD / 10BE**).

> **Safety built in:**
> - Formula-injection protection (escapes values starting with `=`, `+`, `-`, `@`).
> - Duplicate UTR check (warns instead of silently hiding duplicates).
> - Does **not** collect raw PAN/Aadhaar numbers on the public web form.
> - If the Sheet URL is empty or unreachable, donors **still** get their printable receipt and WhatsApp link.

---

## Step 1: Create the Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) signed in as the Foundation Gmail account (e.g., `maneagrosoldierfoundation@gmail.com`).
2. Create a new blank sheet named **`MASF Donations Tracker`**.
3. Rename the bottom tab from `Sheet1` to **`Donations`**.
4. In **Row 1**, paste these exact column headings (Columns A to N):

| Col | Header |
|---|---|
| A | `Timestamp` |
| B | `Acknowledgement Ref` |
| C | `Donor Name` |
| D | `Mobile` |
| E | `Email` |
| F | `City / State` |
| G | `Amount (INR)` |
| H | `Amount (Words)` |
| I | `Payment Date` |
| J | `UTR / Ref No.` |
| K | `Purpose` |
| L | `Status` |
| M | `Official Receipt No.` |
| N | `Notes / CA Form 10BD` |

5. Optional (recommended): Select Column **L** (`L2:L1000`) → **Data** → **Data validation** → **Dropdown** with options:
   - `Pending Verification`
   - `Duplicate UTR - Check Bank`
   - `Verified`
   - `Rejected`

---

## Step 2: Add the Google Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**.
2. Delete any code in `Code.gs` and paste the entire script below.
3. Update `NOTIFY_EMAIL` if you want alerts sent to a different Gmail address.

```javascript
const SHEET_NAME = "Donations";
const NOTIFY_EMAIL = "maneagrosoldierfoundation@gmail.com";

function safeCell(value) {
  const s = String(value == null ? "" : value).trim();
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Timestamp", "Acknowledgement Ref", "Donor Name", "Mobile", "Email",
        "City / State", "Amount (INR)", "Amount (Words)", "Payment Date",
        "UTR / Ref No.", "Purpose", "Status", "Official Receipt No.", "Notes / CA Form 10BD"
      ]);
    }

    const utrClean = String(data.utr || "").trim().toUpperCase();
    const lastRow = sheet.getLastRow();
    let isDuplicate = false;

    if (lastRow > 1 && utrClean) {
      const existingUtrs = sheet.getRange(2, 10, lastRow - 1, 1).getValues();
      isDuplicate = existingUtrs.some(function (row) {
        return String(row[0] || "").replace(/^'/, "").trim().toUpperCase() === utrClean;
      });
    }

    const status = isDuplicate ? "Duplicate UTR - Check Bank" : "Pending Verification";
    const amountNum = Number(data.amount || 0);

    sheet.appendRow([
      new Date(),
      safeCell(data.refId),
      safeCell(data.name),
      safeCell(data.phone),
      safeCell(data.email),
      safeCell(data.city),
      isFinite(amountNum) ? amountNum : 0,
      safeCell(data.amountWords),
      safeCell(data.payDate),
      safeCell(utrClean),
      safeCell(data.purpose),
      status,
      "",
      isDuplicate ? "Same UTR already exists — verify carefully in bank app." : ""
    ]);

    if (NOTIFY_EMAIL) {
      const subject = (isDuplicate ? "[DUPLICATE UTR] " : "[New Donation] ")
        + "₹" + (isFinite(amountNum) ? amountNum : 0) + " — " + safeCell(data.name);
      const body = [
        "New donation submission on maneagrosoldierfoundation.in/donate",
        "",
        "Status: " + status,
        "Ref ID: " + safeCell(data.refId),
        "Donor Name: " + safeCell(data.name),
        "Mobile: " + safeCell(data.phone),
        "Email: " + safeCell(data.email || "—"),
        "City / State: " + safeCell(data.city),
        "Amount: ₹" + (isFinite(amountNum) ? amountNum : 0) + " (" + safeCell(data.amountWords) + ")",
        "Payment Date: " + safeCell(data.payDate),
        "UTR / Ref No.: " + utrClean,
        "Purpose: " + safeCell(data.purpose),
        "",
        "Open your Google Sheet to verify against the Navi/bank statement and change Status to Verified."
      ].join("\n");

      MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, status: status }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

---

## Step 3: Deploy as Web App
1. Click **Deploy** → **New deployment**.
2. Click the gear icon next to *Select type* → choose **Web app**.
3. Set:
   - **Description:** `MASF Donate Tracker`
   - **Execute as:** **Me** *(your Foundation Google account)*
   - **Who has access:** **Anyone** *(so donors can submit without logging in)*
4. Click **Deploy** → **Authorize access** → choose your Google account → click **Advanced** → **Go to (project name) (unsafe)** → **Allow**.
5. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Step 4: Connect It to the Website
1. Open `js/donate.js`.
2. Paste your Web app URL into line 14:
   ```js
   const DONATE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/YOUR_URL/exec";
   ```
3. Commit and push to `origin/main` so Vercel redeploys.

---

## Step 5: Daily Workflow for Mane Sir
1. When a donor pays and submits the form, Mane sir receives **both** an **Email alert** and a **WhatsApp message**.
2. Open the **`MASF Donations Tracker`** Google Sheet.
3. Match the **UTR / Ref No.** and **Amount** in the **Navi / bank app**.
4. Change **Status** from `Pending Verification` to **`Verified`** (or `Rejected`), and type the **Official Receipt No.** in Column M.
5. At year-end (before May 31), click **File → Download → Microsoft Excel (.xlsx)** and send it to the CA for **Form 10BD / Form 10BE** filing.
