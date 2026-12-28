import { escapeHtml, type ValidatedInquiry } from "./security.js";

export function buildPartnerConfirmationEmail(data: ValidatedInquiry, referenceId: string) {
  const firstName = escapeHtml(data.name.split(/\s+/)[0] || data.name);
  const fullName = escapeHtml(data.name);
  const company = escapeHtml(data.company);
  const topic = escapeHtml(data.topic);
  const timeframeBlock = data.timeframe
    ? `<tr>
         <td style="font-size:12px;color:#a5a19b;padding:4px 0;"><span style="color:#c8ae8a;text-transform:uppercase;letter-spacing:0.14em;font-size:10px;">Start Timeframe:</span> &nbsp;${escapeHtml(data.timeframe)}</td>
       </tr>`
    : "";
  const noteBlock = data.message
    ? `<tr><td style="padding:14px 0 0;color:#a5a19b;font-size:13px;line-height:1.6;">
         <div style="text-transform:uppercase;letter-spacing:0.18em;font-size:10px;color:#c8ae8a;margin-bottom:6px;">Your Note</div>
         <div style="color:#f5f0e8;white-space:pre-line;">${escapeHtml(data.message)}</div>
       </td></tr>`
    : "";

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#000000;color:#f5f0e8;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#000000;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#0b0a09;border:1px solid rgba(232,214,189,0.28);padding:40px 36px;">
          <tr>
            <td style="border-bottom:1px solid rgba(232,214,189,0.16);padding-bottom:20px;">
              <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.32em;text-transform:uppercase;color:#c8ae8a;">VALERYN</div>
              <div style="margin-top:6px;font-size:14px;font-style:italic;color:#a5a19b;">Folio V &mdash; Partner Correspondence</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 0 18px;">
              <h1 style="margin:0;font-weight:400;font-size:28px;line-height:1.2;color:#f5f0e8;">
                Thank you, <span style="color:#e8d6bd;font-style:italic;">${firstName}</span>.
              </h1>
              <p style="margin:18px 0 0;font-family:Arial,sans-serif;font-size:14px;line-height:1.75;color:#cac4b8;">
                We have received your correspondence regarding <strong style="color:#f5f0e8;font-weight:600;">${topic}</strong> for <strong style="color:#f5f0e8;font-weight:600;">${company}</strong>. A member of our leadership team will review your note and reach out to arrange a conversation.
              </p>
            </td>
          </tr>
          <tr>
            <td style="border-top:1px solid rgba(232,214,189,0.14);border-bottom:1px solid rgba(232,214,189,0.14);padding:18px 0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-family:Arial,sans-serif;">
                <tr>
                  <td style="font-size:12px;color:#a5a19b;padding:4px 0;"><span style="color:#c8ae8a;text-transform:uppercase;letter-spacing:0.14em;font-size:10px;">Reference:</span> &nbsp;${escapeHtml(referenceId)}</td>
                </tr>
                <tr>
                  <td style="font-size:12px;color:#a5a19b;padding:4px 0;"><span style="color:#c8ae8a;text-transform:uppercase;letter-spacing:0.14em;font-size:10px;">Contact:</span> &nbsp;${fullName} (${company})</td>
                </tr>
                <tr>
                  <td style="font-size:12px;color:#a5a19b;padding:4px 0;"><span style="color:#c8ae8a;text-transform:uppercase;letter-spacing:0.14em;font-size:10px;">Practice Focus:</span> &nbsp;${topic}</td>
                </tr>
                ${timeframeBlock}
                ${noteBlock}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding-top:22px;font-family:Arial,sans-serif;font-size:11px;line-height:1.6;color:#a5a19b;">
              <div style="letter-spacing:0.22em;text-transform:uppercase;">Precision &bull; Partnership &bull; Progress</div>
              <div style="margin-top:8px;">Direct replies: <a href="mailto:connect@thevaleryn.com" style="color:#e8d6bd;text-decoration:none;">connect@thevaleryn.com</a></div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `Dear ${data.name},`,
    "",
    `Thank you for contacting VALERYN regarding ${data.topic} for ${data.company}.`,
    "We have received your correspondence and a member of our leadership team will reach out shortly to arrange a conversation.",
    "",
    `Reference: ${referenceId}`,
    `Practice Focus: ${data.topic}`,
    data.timeframe ? `Start Timeframe: ${data.timeframe}` : "",
    data.message ? `Your Note: ${data.message}` : "",
    "",
    "With strict confidentiality,",
    "VALERYN — Precision • Partnership • Progress",
    "Direct: connect@thevaleryn.com",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject: `Thank you for contacting VALERYN (${referenceId})`,
    html,
    text,
  };
}

export function buildFounderAlertEmail(
  data: ValidatedInquiry,
  meta: { referenceId: string; receivedAt: string; ip: string },
) {
  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#0c0c0d;color:#f5f0e8;font-family:Arial,sans-serif;">
  <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#111111;border:1px solid #2b2722;padding:28px;">
    <tr>
      <td style="border-bottom:1px solid #2b2722;padding-bottom:14px;">
        <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#e8d6bd;">New Partner Inquiry</div>
        <h2 style="margin:8px 0 0;font-size:22px;color:#f5f0e8;">${escapeHtml(data.company)} &mdash; ${escapeHtml(data.topic)}</h2>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 0;font-size:14px;line-height:1.7;color:#d6d1c9;">
        <div><strong>Reference:</strong> ${escapeHtml(meta.referenceId)}</div>
        <div><strong>Full Name:</strong> ${escapeHtml(data.name)}</div>
        <div><strong>Firm Name:</strong> ${escapeHtml(data.company)}</div>
        <div><strong>Email:</strong> ${escapeHtml(data.email)}</div>
        <div><strong>Practice Focus:</strong> ${escapeHtml(data.topic)}</div>
        <div><strong>Start Timeframe:</strong> ${escapeHtml(data.timeframe || "Not specified")}</div>
        <div><strong>Received (UTC):</strong> ${escapeHtml(meta.receivedAt)}</div>
        <div><strong>Client IP:</strong> ${escapeHtml(meta.ip)}</div>
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid #2b2722;">
          <strong>Brief Note:</strong><br/>
          <span style="white-space:pre-line;">${data.message ? escapeHtml(data.message) : "(No optional note provided)"}</span>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `New VALERYN Inquiry [${meta.referenceId}]`,
    `Full Name: ${data.name}`,
    `Firm Name: ${data.company}`,
    `Email: ${data.email}`,
    `Practice Focus: ${data.topic}`,
    `Start Timeframe: ${data.timeframe || "Not specified"}`,
    `Received (UTC): ${meta.receivedAt}`,
    `Client IP: ${meta.ip}`,
    `Brief Note: ${data.message || "(No optional note provided)"}`,
  ].join("\n");

  return {
    subject: `New inquiry: ${data.company} (${data.topic})`,
    html,
    text,
  };
}
