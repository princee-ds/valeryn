import {
  buildFounderAlertEmail,
  buildPartnerConfirmationEmail,
} from "./emailTemplate.js";
import { sanitizeSheetCell, type ValidatedInquiry } from "./security.js";

const DEFAULT_FOUNDER_EMAIL = "connect@thevaleryn.com";

export type DeliveryResult =
  | { ok: true; referenceId: string; mode: "live" | "dev-mock" }
  | { ok: false; status: number; error: string };

const UPSTREAM_TIMEOUT_MS = 8000;

async function sendViaWeb3Forms(
  accessKey: string,
  data: ValidatedInquiry,
  meta: { referenceId: string; receivedAt: string },
): Promise<boolean> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New inquiry: ${data.company} — ${data.topic}`,
      from_name: "VALERYN Website",
      replyto: data.email,
      botcheck: "",
      reference_id: meta.referenceId,
      name: data.name,
      firm: data.company,
      email: data.email,
      practice_focus: data.topic,
      start_timeframe: data.timeframe || "(Not specified)",
      message: data.message || "(No optional note provided)",
      submitted_at_utc: meta.receivedAt,
    }),
  });

  if (!response.ok) return false;
  const payload = (await response.json().catch(() => null)) as { success?: boolean } | null;
  return payload?.success === true;
}

async function sendResendEmail(
  apiKey: string,
  params: {
    from: string;
    to: string[];
    replyTo?: string;
    subject: string;
    html: string;
    text: string;
    idempotencyKey?: string;
    headers?: Record<string, string>;
  },
): Promise<boolean> {
  const reqHeaders: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
  if (params.idempotencyKey) {
    reqHeaders["Idempotency-Key"] = params.idempotencyKey;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: reqHeaders,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      from: params.from,
      to: params.to,
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
      headers: params.headers,
    }),
  });
  return response.ok;
}

async function logToGoogleSheets(
  webhookUrl: string,
  secret: string | undefined,
  data: ValidatedInquiry,
  meta: { referenceId: string; receivedAt: string },
): Promise<boolean> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      secret: secret || "",
      referenceId: sanitizeSheetCell(meta.referenceId),
      timestamp: sanitizeSheetCell(meta.receivedAt),
      name: sanitizeSheetCell(data.name),
      firm: sanitizeSheetCell(data.company),
      email: sanitizeSheetCell(data.email),
      topic: sanitizeSheetCell(data.topic),
      timeframe: sanitizeSheetCell(data.timeframe || ""),
      message: sanitizeSheetCell(data.message),
      status: "New",
    }),
  });
  return response.ok;
}

export async function dispatchInquiry(
  data: ValidatedInquiry,
  ip: string,
): Promise<DeliveryResult> {
  const referenceId = `VAL-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const founderEmail = process.env.FOUNDER_NOTIFICATION_EMAIL?.trim() || DEFAULT_FOUNDER_EMAIL;
  const sheetsUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const sheetsSecret = process.env.GOOGLE_SHEETS_SECRET?.trim();

  const hasWeb3Forms = Boolean(web3FormsKey);
  const hasResendFounder = Boolean(resendKey && resendFrom && founderEmail);
  const hasResendAutoReply = Boolean(resendKey && resendFrom);
  const hasSheets = Boolean(sheetsUrl);

  // Explicit local mock mode only when NOT on Vercel production and explicitly opted in
  const isVercelProd = process.env.VERCEL_ENV === "production";
  if (!hasWeb3Forms && !hasResendFounder && !hasSheets) {
    if (!isVercelProd && process.env.DEV_MOCK_CONTACT === "true") {
      console.info("[VALERYN dev-mock inquiry]", {
        referenceId,
        receivedAt,
        firm: data.company,
        topic: data.topic,
        timeframe: data.timeframe || "(Not specified)",
      });
      return { ok: true, referenceId, mode: "dev-mock" };
    }
    return {
      ok: false,
      status: 503,
      error: "Inquiry delivery is not configured yet. Please check back shortly.",
    };
  }

  const primaryTasks: Promise<boolean>[] = [];
  const secondaryTasks: Promise<boolean>[] = [];

  if (hasWeb3Forms && web3FormsKey) {
    primaryTasks.push(sendViaWeb3Forms(web3FormsKey, data, { referenceId, receivedAt }));
  }

  if (hasResendFounder && resendKey && resendFrom && founderEmail) {
    const alert = buildFounderAlertEmail(data, { referenceId, receivedAt, ip });
    primaryTasks.push(
      sendResendEmail(resendKey, {
        from: resendFrom,
        to: [founderEmail],
        replyTo: data.email,
        subject: alert.subject,
        html: alert.html,
        text: alert.text,
        idempotencyKey: `${referenceId}-alert`,
        headers: {
          "X-Entity-Ref-ID": referenceId,
        },
      }),
    );
  }

  if (hasResendAutoReply && resendKey && resendFrom) {
    const confirmation = buildPartnerConfirmationEmail(data, referenceId);
    secondaryTasks.push(
      sendResendEmail(resendKey, {
        from: resendFrom,
        to: [data.email],
        replyTo: founderEmail,
        subject: confirmation.subject,
        html: confirmation.html,
        text: confirmation.text,
        idempotencyKey: `${referenceId}-confirm`,
        headers: {
          "X-Entity-Ref-ID": referenceId,
          "Auto-Submitted": "auto-replied",
        },
      }),
    );
  }

  if (hasSheets && sheetsUrl) {
    // If Sheets is the sole configured channel in staging, treat it as primary; otherwise backup log
    const targetList = primaryTasks.length === 0 ? primaryTasks : secondaryTasks;
    targetList.push(logToGoogleSheets(sheetsUrl, sheetsSecret, data, { referenceId, receivedAt }));
  }

  const [primaryResults, secondaryResults] = await Promise.all([
    Promise.allSettled(primaryTasks),
    Promise.allSettled(secondaryTasks),
  ]);

  const primaryDelivered = primaryResults.some(
    (r) => r.status === "fulfilled" && r.value === true,
  );

  secondaryResults.forEach((res, idx) => {
    if (res.status === "rejected" || !res.value) {
      console.warn(`[VALERYN secondary channel #${idx + 1} failed]`, referenceId);
    }
  });

  if (!primaryDelivered) {
    console.error("[VALERYN primary delivery failed]", referenceId);
    return {
      ok: false,
      status: 502,
      error: "We could not deliver your inquiry right now. Please try again shortly.",
    };
  }

  return { ok: true, referenceId, mode: "live" };
}
