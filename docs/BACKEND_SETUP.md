# VALERYN Backend & Zero-Spam Deliverability Setup

This project includes a hardened Vercel serverless endpoint at [`api/contact.ts`](../api/contact.ts) (`POST /api/contact`) with local Vite middleware integration.

**Official Inbox:** `connect@thevaleryn.com`

---

## 1. Security Features Built In
- **Strict Method & Content-Type Enforcement:** Accepts only `POST` with `application/json`.
- **Strict Origin / CSRF Verification:** Validates `Origin` / `Referer` against `ALLOWED_ORIGINS`, exact `thevaleryn.com` domains, and exact Vercel preview patterns (no substring spoofing).
- **Per-IP Rate Limiting:** Bounded sliding-window limiter (`5` requests per `15 minutes` per IP -> `429 Retry-After`).
- **Payload Size Cap:** Rejects payloads larger than `16 KB` (`413 Payload Too Large`), supporting both raw Node streams and Vercel pre-parsed `req.body`.
- **Invisible Bot Protection (No CAPTCHA):** Hidden `website` honeypot + minimum human completion timing check (`startedAt`), silently dropping bots without calling upstream APIs.
- **Injection Neutralization:**
  - Rejects `\r` / `\n` header injection across all header/select fields.
  - Strict allowlist validation for `topic` and `timeframe`.
  - HTML-escapes every dynamic field inside Resend emails.
  - Prefixes formula-starting cells (`=`, `+`, `-`, `@`, `\t`, `\r`) with `'` before logging to Google Sheets.
- **Deliverability & Anti-Spam Headers:**
  - Authenticated sender `From` (never spoofs visitor's address) + clean `Reply-To`.
  - `Idempotency-Key` & `X-Entity-Ref-ID` prevent duplicate sends and Gmail thread collapse.
  - RFC 3834 `Auto-Submitted: auto-replied` on confirmation emails.
- **HTTP Security Headers ([`vercel.json`](../vercel.json)):** `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`.

---

## 2. Live DNS Audit (`thevaleryn.com`) — CRITICAL FOR ZERO SPAM

Live DNS checked for `thevaleryn.com`:
- **MX (GoDaddy Email):** `smtp.secureserver.net` (`0`), `mailstore1.secureserver.net` (`10`)
- **SPF (current):** `v=spf1 include:secureserver.net -all` *(strict hard-fail `-all`)*
- **DMARC (current):** `v=DMARC1; p=quarantine; adkim=r; aspf=r; ...`
- **Resend DKIM (`resend._domainkey.thevaleryn.com`):** **Missing — must be added in GoDaddy DNS before enabling Resend!**

> **Important:** Because DMARC is already `p=quarantine` and SPF uses `-all`, sending `From: connect@thevaleryn.com` through Resend **without** verifying Resend's DNS records will push emails to Spam/Quarantine.

### Exact GoDaddy DNS Steps (When connecting Resend)
1. Sign up at [resend.com](https://resend.com) → **Domains → Add Domain** → `thevaleryn.com`.
   - *Best practice:* Use a dedicated sending subdomain like **`mail.thevaleryn.com`** (isolates reputation & keeps GoDaddy's root SPF untouched), OR add Resend's exact DKIM `TXT` (`resend._domainkey`) and `send` subdomain `MX`/`TXT` records shown by Resend.
2. **Do NOT delete `include:secureserver.net` from your root SPF record.** Keep GoDaddy mail working!
3. Wait for Resend status to show **Verified**.

---

## 3. Vercel Environment Variables

Add these in **Vercel → Project Settings → Environment Variables** (then **Redeploy**):

### A. Resend *(Primary recommended — zero spam once domain Verified)*
- `RESEND_API_KEY=re_...`
- `RESEND_FROM_EMAIL=VALERYN <connect@thevaleryn.com>` *(or `<connect@mail.thevaleryn.com>` if using subdomain)*
- `FOUNDER_NOTIFICATION_EMAIL=connect@thevaleryn.com`

### B. Web3Forms *(Instant Backup / Fast Start before DNS propagation)*
1. Visit [web3forms.com](https://web3forms.com) → enter **`connect@thevaleryn.com`** → verify inbox → copy Access Key.
2. Set `WEB3FORMS_ACCESS_KEY=<your_key>`.

### C. Google Sheets Lead Tracker *(Optional Backup CRM)*
1. Row 1 columns:
   `Timestamp | Reference ID | Name | Firm | Email | Practice Focus | Start Timeframe | Note | Status`
2. Apps Script (`doPost`) checks `body.secret === SHARED_SECRET` and appends:
   `[body.timestamp, body.referenceId, body.name, body.firm, body.email, body.topic, body.timeframe, body.message, body.status]`.
3. Set:
   - `GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec`
   - `GOOGLE_SHEETS_SECRET=<long_random_secret>`

### D. Production Origins
- `ALLOWED_ORIGINS=https://www.thevaleryn.com,https://thevaleryn.com,https://valeryn.vercel.app`
