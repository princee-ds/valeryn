import type { IncomingMessage } from "node:http";

export const MAX_BODY_BYTES = 16 * 1024; // 16 KB strict cap
export const ALLOWED_TOPICS = [
  "Audit & Assurance",
  "Review & Compilation",
  "US Tax",
  "Dedicated Capacity",
  "Review Services",
  "Accounting & Bookkeeping",
] as const;

export const ALLOWED_TIMEFRAMES = [
  "",
  "Immediate",
  "Within 30 days",
  "Next busy season",
  "Just exploring",
] as const;

export type PracticeTopic = (typeof ALLOWED_TOPICS)[number];
export type StartTimeframe = (typeof ALLOWED_TIMEFRAMES)[number];

export type ValidatedInquiry = {
  name: string;
  company: string;
  email: string;
  topic: PracticeTopic;
  timeframe: StartTimeframe;
  message: string;
};

export type ValidationOutcome =
  | { status: "ok"; data: ValidatedInquiry }
  | { status: "bot" }
  | { status: "invalid"; error: string };

type RateBucket = {
  timestamps: number[];
  lastSeen: number;
};

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 5000;
const rateStore = new Map<string, RateBucket>();

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

/** Strips ASCII control characters and directional Unicode overrides. */
export function stripControlChars(input: string, allowNewlines = false): string {
  const withoutBidi = input.replace(/[\u202A-\u202E\u2066-\u2069\u200B-\u200F\uFEFF]/g, "");
  if (allowNewlines) {
    return withoutBidi.replace(/[\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/g, "");
  }
  return withoutBidi.replace(/[\x00-\x1F\x7F]/g, "");
}

export function hasLineBreak(input: string): boolean {
  return /[\r\n]/.test(input);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Prevents CSV / Google Sheets formula injection (`=`, `+`, `-`, `@`, tab, CR). */
export function sanitizeSheetCell(input: string): string {
  const cleaned = stripControlChars(input, true).trim();
  if (/^[=+\-@\t\r]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

export function getClientIp(req: IncomingMessage): string {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return req.socket?.remoteAddress?.slice(0, 64) || "unknown";
}

export function checkRateLimit(ip: string, now = Date.now()): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  // Evict oldest entry when bounded cache reaches capacity
  if (!rateStore.has(ip) && rateStore.size >= MAX_TRACKED_IPS) {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;
    for (const [k, v] of rateStore) {
      if (v.lastSeen < oldestTime) {
        oldestTime = v.lastSeen;
        oldestKey = k;
      }
    }
    if (oldestKey) rateStore.delete(oldestKey);
  }

  const bucket = rateStore.get(ip) ?? { timestamps: [], lastSeen: now };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
  bucket.lastSeen = now;

  if (bucket.timestamps.length >= RATE_MAX_REQUESTS) {
    rateStore.set(ip, bucket);
    const oldestInWindow = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldestInWindow)) / 1000),
    );
    return { allowed: false, retryAfterSeconds };
  }

  bucket.timestamps.push(now);
  rateStore.set(ip, bucket);
  return { allowed: true, retryAfterSeconds: 0 };
}

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.origin.toLowerCase();
  } catch {
    return null;
  }
}

export function isOriginAllowed(req: IncomingMessage): boolean {
  const isProd = process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production";
  const allowed = new Set<string>();

  const envOrigins = process.env.ALLOWED_ORIGINS || "";
  for (const entry of envOrigins.split(",")) {
    const norm = normalizeOrigin(entry.trim());
    if (norm) allowed.add(norm);
  }

  if (process.env.VERCEL_URL) {
    allowed.add(`https://${process.env.VERCEL_URL.toLowerCase()}`);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowed.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.toLowerCase()}`);
  }

  // Same-host origin matching for production and Vercel preview deployments (strict suffix check)
  const host = typeof req.headers.host === "string" ? req.headers.host.trim().toLowerCase() : "";
  if (host) {
    const isExactValerynDomain =
      host === "thevaleryn.com" ||
      host === "www.thevaleryn.com" ||
      host.endsWith(".thevaleryn.com");
    const isVercelPreviewHost =
      host === "valeryn.vercel.app" ||
      /^valeryn-[a-z0-9-]+\.vercel\.app$/.test(host);

    if (!isProd && (host.startsWith("localhost:") || host.startsWith("127.0.0.1:"))) {
      allowed.add(`http://${host}`);
    } else if (allowed.size === 0) {
      allowed.add(`https://${host}`);
    } else if (isExactValerynDomain || isVercelPreviewHost) {
      allowed.add(`https://${host}`);
    }
  }

  if (!isProd) {
    allowed.add("http://localhost:5173");
    allowed.add("http://127.0.0.1:5173");
  }

  const originHeader = typeof req.headers.origin === "string" ? req.headers.origin : undefined;
  const refererHeader = typeof req.headers.referer === "string" ? req.headers.referer : undefined;

  if (originHeader !== undefined) {
    const norm = normalizeOrigin(originHeader);
    return norm !== null && allowed.has(norm);
  }

  if (refererHeader !== undefined) {
    const norm = normalizeOrigin(refererHeader);
    return norm !== null && allowed.has(norm);
  }

  // Missing both Origin and Referer headers: block cross-site/raw automated requests in production
  return !isProd;
}

export async function readJsonBody(
  req: IncomingMessage & { body?: unknown },
  maxBytes = MAX_BODY_BYTES,
): Promise<{ ok: true; body: unknown } | { ok: false; status: number; error: string }> {
  const declaredLen = Number(req.headers["content-length"] || 0);
  if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
    req.resume();
    return { ok: false, status: 413, error: "Request payload too large." };
  }

  // Handle runtimes (like Vercel @vercel/node) that may pre-parse req.body before handler invocation
  if (req.body !== undefined) {
    try {
      if (typeof req.body === "string") {
        if (Buffer.byteLength(req.body, "utf8") > maxBytes) {
          return { ok: false, status: 413, error: "Request payload too large." };
        }
        if (!req.body.trim()) {
          return { ok: false, status: 400, error: "Empty request body." };
        }
        return { ok: true, body: JSON.parse(req.body) };
      }
      if (Buffer.isBuffer(req.body)) {
        if (req.body.length > maxBytes) {
          return { ok: false, status: 413, error: "Request payload too large." };
        }
        const text = req.body.toString("utf8");
        if (!text.trim()) {
          return { ok: false, status: 400, error: "Empty request body." };
        }
        return { ok: true, body: JSON.parse(text) };
      }
      if (typeof req.body === "object" && req.body !== null) {
        const serialized = JSON.stringify(req.body);
        if (Buffer.byteLength(serialized, "utf8") > maxBytes) {
          return { ok: false, status: 413, error: "Request payload too large." };
        }
        return { ok: true, body: req.body };
      }
    } catch {
      return { ok: false, status: 400, error: "Invalid JSON payload." };
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let total = 0;
    let settled = false;

    const finish = (res: { ok: true; body: unknown } | { ok: false; status: number; error: string }) => {
      if (settled) return;
      settled = true;
      resolve(res);
    };

    req.on("data", (chunk: Buffer | string) => {
      if (settled) return;
      const buf = typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk;
      total += buf.length;
      if (total > maxBytes) {
        chunks.length = 0;
        req.resume();
        finish({ ok: false, status: 413, error: "Request payload too large." });
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (settled) return;
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        if (!raw.trim()) {
          finish({ ok: false, status: 400, error: "Empty request body." });
          return;
        }
        const parsed: unknown = JSON.parse(raw);
        finish({ ok: true, body: parsed });
      } catch {
        finish({ ok: false, status: 400, error: "Invalid JSON payload." });
      }
    });

    req.on("error", () => {
      finish({ ok: false, status: 400, error: "Malformed request stream." });
    });
  });
}

export function validateInquiryPayload(raw: unknown, now = Date.now()): ValidationOutcome {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { status: "invalid", error: "Invalid inquiry format." };
  }

  const record = raw as Record<string, unknown>;

  // 1. Invisible honeypot trap (bots populate hidden `website` field)
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return { status: "bot" };
  }

  // 2. Minimum human interaction timing check (if startedAt is provided)
  if (record.startedAt !== undefined) {
    if (typeof record.startedAt !== "number" || !Number.isFinite(record.startedAt)) {
      return { status: "invalid", error: "Invalid submission timestamp." };
    }
    const elapsed = now - record.startedAt;
    if (elapsed < 1200) {
      return { status: "bot" };
    }
    if (elapsed > 24 * 60 * 60 * 1000 || record.startedAt > now + 60_000) {
      return { status: "invalid", error: "Form session expired. Please refresh and try again." };
    }
  }

  if (
    typeof record.name !== "string" ||
    typeof record.company !== "string" ||
    typeof record.email !== "string" ||
    typeof record.topic !== "string"
  ) {
    return { status: "invalid", error: "Please complete all required fields." };
  }

  if (record.message !== undefined && typeof record.message !== "string") {
    return { status: "invalid", error: "Invalid message format." };
  }

  if (record.timeframe !== undefined && typeof record.timeframe !== "string") {
    return { status: "invalid", error: "Invalid timeframe format." };
  }

  // Reject email/header injection attempts before stripping
  if (
    hasLineBreak(record.name) ||
    hasLineBreak(record.company) ||
    hasLineBreak(record.email) ||
    hasLineBreak(record.topic) ||
    (typeof record.timeframe === "string" && hasLineBreak(record.timeframe))
  ) {
    return { status: "invalid", error: "Invalid characters in contact fields." };
  }

  const name = stripControlChars(record.name).trim();
  const company = stripControlChars(record.company).trim();
  const email = stripControlChars(record.email).trim().toLowerCase();
  const topicRaw = stripControlChars(record.topic).trim();
  const timeframeRaw = stripControlChars(
    typeof record.timeframe === "string" ? record.timeframe : "",
  ).trim();
  const message = stripControlChars(typeof record.message === "string" ? record.message : "", true).trim();

  if (name.length < 2 || name.length > 100) {
    return { status: "invalid", error: "Please enter your full name (2-100 characters)." };
  }
  if (company.length < 2 || company.length > 140) {
    return { status: "invalid", error: "Please enter your firm name (2-140 characters)." };
  }
  if (email.length < 5 || email.length > 254 || email.includes("..") || !EMAIL_RE.test(email)) {
    return { status: "invalid", error: "Please enter a valid email address." };
  }
  if (!ALLOWED_TOPICS.includes(topicRaw as PracticeTopic)) {
    return { status: "invalid", error: "Please select a valid practice focus." };
  }
  if (!ALLOWED_TIMEFRAMES.includes(timeframeRaw as StartTimeframe)) {
    return { status: "invalid", error: "Please select a valid start timeframe." };
  }
  if (message.length > 2000) {
    return { status: "invalid", error: "Note must be 2,000 characters or fewer." };
  }

  return {
    status: "ok",
    data: {
      name,
      company,
      email,
      topic: topicRaw as PracticeTopic,
      timeframe: timeframeRaw as StartTimeframe,
      message,
    },
  };
}
