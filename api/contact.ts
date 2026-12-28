import type { IncomingMessage, ServerResponse } from "node:http";
import { dispatchInquiry } from "./_lib/contactService.js";
import {
  checkRateLimit,
  getClientIp,
  isOriginAllowed,
  readJsonBody,
  validateInquiryPayload,
} from "./_lib/security.js";

function sendJson(
  res: ServerResponse,
  status: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>,
) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Vary", "Origin");
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      res.setHeader(key, value);
    }
  }
  res.end(JSON.stringify(body));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    // 1. Strict HTTP method guard
    if (req.method !== "POST") {
      return sendJson(
        res,
        405,
        { error: "Method not allowed." },
        { Allow: "POST" },
      );
    }

    // 2. Origin / CSRF verification
    if (!isOriginAllowed(req)) {
      return sendJson(res, 403, { error: "Origin not permitted." });
    }

    // 3. Enforce JSON Content-Type
    const contentType = req.headers["content-type"] || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return sendJson(res, 415, { error: "Unsupported content type." });
    }

    // 4. Sliding-window per-IP rate limiting
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return sendJson(
        res,
        429,
        { error: "Too many requests. Please wait a few minutes before trying again." },
        { "Retry-After": String(limit.retryAfterSeconds) },
      );
    }

    // 5. Bounded JSON parse (handles both raw streams and Vercel pre-parsed req.body)
    const parsed = await readJsonBody(req);
    if (!parsed.ok) {
      return sendJson(res, parsed.status, { error: parsed.error });
    }

    // 6. Strict schema validation + invisible bot/honeypot/timing checks
    const validation = validateInquiryPayload(parsed.body);
    if (validation.status === "bot") {
      // Silent 200 without invoking upstream email/sheet APIs
      return sendJson(res, 200, { ok: true });
    }
    if (validation.status === "invalid") {
      return sendJson(res, 400, { error: validation.error });
    }

    // 7. Dispatch Founder alert, branded partner auto-reply, and Google Sheets log
    const result = await dispatchInquiry(validation.data, ip);
    if (!result.ok) {
      return sendJson(res, result.status, { error: result.error });
    }

    return sendJson(res, 200, {
      ok: true,
      referenceId: result.referenceId,
    });
  } catch (err) {
    console.error(
      "[VALERYN /api/contact unhandled error]",
      err instanceof Error ? err.message : "unknown",
    );
    if (!res.headersSent) {
      return sendJson(res, 500, {
        error: "Unable to process your inquiry right now. Please email connect@thevaleryn.com.",
      });
    }
  }
}
