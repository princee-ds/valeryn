import { useEffect, useRef, useState } from "react";
import contactBg from "../assets/contact-handshake.webp";
import { Mark } from "./Logo";
import { Arrow, SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

type Values = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const TOPICS = [
  "Audit & Assurance",
  "Review & Compilation",
  "US Tax",
  "Dedicated Capacity",
] as const;

const TIMEFRAMES = [
  "Immediate",
  "Within 30 days",
  "Next busy season",
  "Just exploring",
] as const;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (v.company.trim().length < 2) e.company = "Please enter your firm name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Please enter a valid email address.";
  return e;
}

const NEXT = [
  "Share your practice focus, engagement timing, and capacity needs.",
  "We review your note and reach out to arrange an introductory conversation.",
  "Together, we align scope, systems, and workflow expectations.",
];

const GOVERNANCE = [
  "Work performed inside your agreed systems & access protocols",
  "Strict confidentiality & structured internal review layers",
  "Your firm retains client relationships, judgment & sign-off",
];

export default function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", company: "", message: "" });
  const [topic, setTopic] = useState<string>("Audit & Assurance");
  const [timeframe, setTimeframe] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [apiError, setApiError] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const [website, setWebsite] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const cardRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const selectedTopic = (e as CustomEvent<string>).detail;
      if (selectedTopic) setTopic(selectedTopic);
      setStatus((s) => (s === "sent" ? "idle" : s));
    };
    window.addEventListener("valeryn:interest", on);
    return () => window.removeEventListener("valeryn:interest", on);
  }, []);

  const onCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const set = (k: keyof Values, val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (k === "message" && messageRef.current) {
      const el = messageRef.current;
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
    }
    if (apiError) setApiError("");
    if (submittedOnce) setErrors(validate(next));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedOnce(true);
    setApiError("");
    const errs = validate(values);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          company: values.company,
          email: values.email,
          topic,
          timeframe,
          message: values.message,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; referenceId?: string; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setApiError(
          payload?.error || "We could not send your correspondence right now. Please try again.",
        );
        setStatus("idle");
        return;
      }

      setReferenceId(payload.referenceId || "");
      setStatus("sent");
    } catch {
      setApiError("Network error while sending. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  const reset = () => {
    setValues({ name: "", email: "", company: "", message: "" });
    setTimeframe("");
    if (messageRef.current) messageRef.current.style.height = "";
    setErrors({});
    setSubmittedOnce(false);
    setApiError("");
    setReferenceId("");
    setWebsite("");
    startedAtRef.current = Date.now();
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="grain relative isolate overflow-hidden bg-black py-14 sm:py-24 lg:py-36 xl:py-44"
      aria-labelledby="contact-title"
    >
      {/* executive handshake backdrop + deep obsidian vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={contactBg}
          alt=""
          loading="lazy"
          decoding="async"
          data-parallax="30"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.28] will-change-transform lg:opacity-[0.22]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.66) 48%, rgba(0,0,0,0.92) 100%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.62) 28%, rgba(0,0,0,0.68) 74%, #000000 100%)",
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/55 to-transparent"
        aria-hidden
      />

      <div className="mx-auto grid max-w-[1500px] gap-9 px-5 sm:gap-14 sm:px-10 lg:grid-cols-12 lg:gap-10 xl:gap-12 xl:px-14">
        {/* left editorial intro */}
        <div className="io min-w-0 lg:col-span-5">
          <SectionLabel no="06" className="reveal">
            Contact
          </SectionLabel>
          <h2 id="contact-title" className="font-display mt-6 text-[clamp(2.15rem,7.8vw,3.5rem)] text-ivory sm:mt-10 sm:text-[clamp(2.8rem,5.6vw,5.4rem)]">
            <span className="mask-line" style={d(0.1)}>
              <span>Ready to</span>
            </span>
            <span className="mask-line" style={d(0.22)}>
              <span>
                <em className="champagne-text">Add</em> Capacity?
              </span>
            </span>
          </h2>
          <p className="reveal mt-5 max-w-md text-[0.95rem] leading-[1.8] text-muted sm:mt-9 sm:text-lg sm:leading-[1.9]" style={d(0.35)}>
            Discuss your service line, timing, and capacity requirements with our team.
          </p>

          <button
            type="button"
            onClick={() => setDetailsOpen((o) => !o)}
            aria-expanded={detailsOpen}
            className="reveal mt-4 inline-flex min-h-[44px] items-center gap-2.5 border-b border-champagne/35 py-2 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:border-champagne lg:hidden"
            style={d(0.4)}
          >
            <span>{detailsOpen ? "Hide workflow & confidentiality" : "What happens next & confidentiality"}</span>
            <span className="font-serif text-base leading-none">{detailsOpen ? "\u2212" : "+"}</span>
          </button>

          <div className={cn(detailsOpen ? "block" : "hidden lg:block")}>
            <ol className={cn("reveal mt-6 max-w-md border-t border-line lg:mt-14", detailsOpen && "in")} style={d(0.15)}>
              {NEXT.map((t, i) => (
                <li key={t} className="flex gap-5 border-b border-line py-4 sm:gap-6 sm:py-5">
                  <span className="font-serif tabular-nums shrink-0 text-xl italic text-champagne">0{i + 1}</span>
                  <span className="text-[0.95rem] leading-relaxed text-ivory/85 sm:text-[0.98rem]">{t}</span>
                </li>
              ))}
            </ol>

            <div className={cn("reveal mt-8 max-w-md border-l border-champagne/35 pl-4 lg:mt-11", detailsOpen && "in")} style={d(0.25)}>
              <p className="eyebrow">Control &amp; Confidentiality</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {GOVERNANCE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne/75" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* right: minimal dark old-money ledger folio */}
        <div className="reveal min-w-0 lg:col-span-6 lg:col-start-7" style={d(0.2)}>
          <div
            ref={cardRef}
            onPointerMove={onCardPointerMove}
            className="folio-page relative border border-champagne/25 p-4 pl-5 sm:p-9 sm:pl-10 lg:p-9 lg:pl-10 xl:p-12"
          >
            {/* subtle book binding spine rule + double margin frame */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-2.5 w-px bg-champagne/10 sm:left-4" />
            <div aria-hidden className="pointer-events-none absolute inset-[5px] border border-champagne/10 sm:inset-[7px]" />

            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="relative z-10 flex min-h-[22rem] flex-col items-center justify-center px-2 text-center sm:min-h-[26rem] sm:px-4"
                style={{ animation: "fade-up 0.9s var(--ease-lux) both" }}
              >
                <svg width="70" height="70" viewBox="0 0 74 74" fill="none" aria-hidden className="text-champagne">
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1.2" className="sent-ring" />
                  <path d="M23 38l10 10 18-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className="sent-tick" />
                </svg>
                <p className="mt-8 font-serif text-xs uppercase tracking-[0.3em] text-warm">
                  Correspondence Logged {referenceId ? `\u00b7 ${referenceId}` : ""}
                </p>
                <h3 className="font-display mt-4 text-3xl text-ivory sm:text-5xl">
                  Thank you, <em className="text-champagne">{values.name.trim().split(" ")[0]}</em>.
                </h3>
                <p className="mt-5 max-w-sm text-base leading-[1.85] text-muted">
                  Your note regarding <span className="italic text-ivory">{topic}</span> from{" "}
                  <span className="text-ivory">{values.company.trim()}</span> has been received.
                </p>
                <button type="button" onClick={reset} className="link-line mt-8 sm:mt-10">
                  Write another note
                </button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                aria-label="Partner inquiry folio"
                className="relative z-10 pl-2 sm:pl-4"
              >
                {/* folio header */}
                <div className="mb-6 flex items-center justify-between gap-3 border-b border-champagne/15 pb-4 sm:mb-8">
                  <span className="min-w-0 font-serif text-[0.95rem] italic leading-snug tracking-wide text-champagne sm:text-lg xl:text-xl">
                    Folio V &mdash; Partner Correspondence
                  </span>
                  <Mark className="h-8 w-8 shrink-0 text-champagne/85 sm:h-10 sm:w-10 xl:h-11 xl:w-11" />
                </div>

                {/* invisible anti-spam honeypot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="f-website">Website</label>
                  <input
                    id="f-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {/* crisp 2-column symmetric ledger grid */}
                <div className="grid gap-y-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
                  <div>
                    <label
                      htmlFor="f-name"
                      className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85"
                    >
                      01 &middot; Full Name
                    </label>
                    <div className="folio-field mt-1">
                      <input
                        id="f-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(e) => set("name", e.target.value)}
                        data-invalid={!!errors.name}
                        className="folio-input"
                        required
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-2 text-sm text-[#d9a48f]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f-company"
                      className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85"
                    >
                      02 &middot; Firm Name
                    </label>
                    <div className="folio-field mt-1">
                      <input
                        id="f-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your CPA firm"
                        value={values.company}
                        onChange={(e) => set("company", e.target.value)}
                        data-invalid={!!errors.company}
                        className="folio-input"
                        required
                      />
                    </div>
                    {errors.company && (
                      <p className="mt-2 text-sm text-[#d9a48f]" role="alert">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="f-email"
                      className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85"
                    >
                      03 &middot; Email Address
                    </label>
                    <div className="folio-field mt-1">
                      <input
                        id="f-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => set("email", e.target.value)}
                        data-invalid={!!errors.email}
                        className="folio-input"
                        required
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-2 text-sm text-[#d9a48f]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* understated old-money serif scope selector (2x2 touch chips on <640px; underline bar on sm+) */}
                  <div className="sm:col-span-2">
                    <span className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85">
                      04 &middot; Practice Focus
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 border-b border-champagne/15 pb-3.5 sm:mt-3 sm:flex sm:flex-wrap sm:gap-x-7 sm:gap-y-1 sm:pb-3">
                      {TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={cn(
                              "relative inline-flex min-h-[44px] items-center justify-center border px-2.5 py-2 text-center font-serif text-[0.95rem] italic leading-tight transition-colors duration-400 focus-visible:outline-none sm:justify-start sm:border-0 sm:bg-transparent sm:px-0 sm:py-1.5 sm:text-left sm:text-xl xl:text-[1.45rem]",
                              active
                                ? "border-champagne/70 bg-champagne/[0.08] text-champagne sm:bg-transparent"
                                : "border-line/70 bg-black/35 text-ivory/70 hover:text-ivory sm:bg-transparent",
                            )}
                          >
                            {item}
                            <span
                              aria-hidden
                              className={cn(
                                "absolute bottom-1.5 left-0 right-0 hidden h-px bg-champagne transition-transform duration-500 ease-[var(--ease-lux)] origin-left sm:block",
                                active ? "scale-x-100" : "scale-x-0",
                              )}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="f-timeframe"
                      className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85"
                    >
                      05 &middot; Start Timeframe{" "}
                      <span className="normal-case tracking-normal text-ivory/60">(optional)</span>
                    </label>
                    <div className="folio-field mt-1">
                      <select
                        id="f-timeframe"
                        name="timeframe"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        className="folio-input min-h-[44px] cursor-pointer appearance-none bg-transparent pr-8"
                        style={{
                          backgroundImage:
                            "linear-gradient(45deg, transparent 50%, #c8ae8a 50%), linear-gradient(135deg, #c8ae8a 50%, transparent 50%)",
                          backgroundPosition: "calc(100% - 14px) 55%, calc(100% - 9px) 55%",
                          backgroundSize: "5px 5px, 5px 5px",
                          backgroundRepeat: "no-repeat",
                        }}
                      >
                        <option value="" className="bg-[#0d0c0a] text-muted">
                          Select timeframe...
                        </option>
                        {TIMEFRAMES.map((tf) => (
                          <option key={tf} value={tf} className="bg-[#0d0c0a] text-ivory">
                            {tf}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="f-message"
                      className="block text-xs font-medium uppercase tracking-[0.2em] text-champagne/85"
                    >
                      06 &middot; Brief Note <span className="normal-case tracking-normal text-ivory/60">(optional)</span>
                    </label>
                    <div className="folio-field mt-1">
                      <textarea
                        ref={messageRef}
                        id="f-message"
                        name="message"
                        rows={2}
                        placeholder="Timing, engagement volume, or context..."
                        value={values.message}
                        onChange={(e) => set("message", e.target.value)}
                        className="folio-input min-h-[3.5rem] resize-none overflow-y-auto"
                      />
                    </div>
                  </div>
                </div>

                {apiError && (
                  <p className="mt-5 border-l-2 border-[#d9a48f] pl-3.5 text-sm text-[#d9a48f]" role="alert">
                    {apiError}
                  </p>
                )}

                {/* signature footer */}
                <div className="mt-8 flex flex-col gap-4 pt-2 sm:mt-9 sm:flex-row sm:items-center sm:justify-between sm:gap-5 lg:flex-col lg:items-start xl:flex-row xl:items-center xl:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full justify-center text-center max-[374px]:px-3.5 max-[374px]:tracking-[0.12em] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? "Sending\u2026" : "Request an Introductory Call"}
                    {status !== "sending" && <Arrow />}
                  </button>
                  <div className="text-left sm:text-right lg:text-left xl:text-right">
                    <p className="font-serif text-base italic text-ivory/70">
                      With strict confidentiality.
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      No client records needed to inquire.
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
