# VALERYN Backend Setup Guide

This project includes a hardened Vercel serverless endpoint at [`api/contact.ts`](../api/contact.ts) (`POST /api/contact`) with local Vite middleware integration.

---

## 1. Security Features Built In
- **Strict Method & Content-Type Enforcement:** Accepts only `POST` with `application/json`.
- **Origin / CSRF Verification:** Validates `Origin` / `Referer` against `ALLOWED_ORIGINS` and Vercel deployment domains.
- **Per-IP Rate Limiting:** Bounded sliding-window limiter (`5` requests per `15 minutes` per IP -> `429 Retry-After`).
- **Payload Size Cap:** Aborts raw streams larger than `16 KB` (`413 Payload Too Large`).
- **Invisible Bot Protection (No CAPTCHA):** Hidden `website` honeypot + minimum human completion timing check (`startedAt`), silently dropping bots without triggering upstream APIs.
- **Injection Neutralization:**
  - Rejects `\r` / `\n` header injection in `name`, `company`, `email`, and `topic`.
  - HTML-escapes every dynamic field inside Resend emails.
  - Prefixes formula-starting cells (`=`, `+`, `-`, `@`, `\t`, `\r`) with `'` before logging to Google Sheets.
- **HTTP Security Headers ([`vercel.json`](../vercel.json)):** `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`.

---

## 2. Connecting Services (Vercel Environment Variables)

Copy [`.env.example`](../.env.example) to `.env.local` for local testing, and add the production variables in **Vercel → Project Settings → Environment Variables**:

### A. Web3Forms (Founder Instant Notification)
1. Go to [web3forms.com](https://web3forms.com), enter Parth's receiving email, and copy the Access Key.
2. Set `WEB3FORMS_ACCESS_KEY=<your_key>`.

### B. Resend (Branded Partner Auto-Reply)
1. Create an API key at [resend.com](https://resend.com) and verify `thevaleryn.com` DNS records (SPF / DKIM).
2. Set:
   - `RESEND_API_KEY=<re_...>`
   - `RESEND_FROM_EMAIL=VALERYN <hello@thevaleryn.com>`
   - *(Optional secondary founder email alert via Resend)* `FOUNDER_NOTIFICATION_EMAIL=parth@thevaleryn.com`

### C. Google Sheets Lead Tracker (Backup CRM)
1. Create a Google Sheet with columns in Row 1:
   `Timestamp | Reference ID | Name | Firm | Email | Practice Focus | Note | Status`
2. Open **Extensions → Apps Script**, paste the script below, and replace `YOUR_SHARED_SECRET` with a long random string:

```javascript
const SHARED_SECRET = "YOUR_SHARED_SECRET";

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    if (!SHARED_SECRET || body.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      body.timestamp || new Date().toISOString(),
      body.referenceId || "",
      body.name || "",
      body.firm || "",
      body.email || "",
      body.topic || "",
      body.message || "",
      body.status || "New",
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the Web App URL and set in Vercel:
   - `GOOGLE_SHEETS_WEBHOOK_URL=<https://script.google.com/macros/s/.../exec>`
   - `GOOGLE_SHEETS_SECRET=<YOUR_SHARED_SECRET>`

### D. Allowed Production Origins
Set:
- `ALLOWED_ORIGINS=https://www.thevaleryn.com,https://thevaleryn.com`
