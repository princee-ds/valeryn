import { useEffect, useRef, useState } from "react";
import contactBg from "../assets/contact-handshake.jpg";
import { Arrow, SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

type Values = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|aol|icloud|msn|proton|protonmail)\./i;

const TOPICS = [
  "Audit & Assurance",
  "Review Services",
  "Dedicated Capacity",
  "General Inquiry",
] as const;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!v.email.trim()) e.email = "Please enter your business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  else if (FREE_MAIL.test(v.email.trim())) e.email = "Please use your business email address.";
  if (v.company.trim().length < 2) e.company = "Please enter your company name.";
  if (v.message.trim().length < 10) e.message = "Please share a few details (at least 10 characters).";
  return e;
}

function isFieldReady(k: keyof Values, val: string): boolean {
  const trimmed = val.trim();
  if (k === "name" || k === "company") return trimmed.length >= 2;
  if (k === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) && !FREE_MAIL.test(trimmed);
  return trimmed.length >= 10;
}

const FIELDS: { key: keyof Values; label: string; type: string; autoComplete: string }[] = [
  { key: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Business Email", type: "email", autoComplete: "email" },
  { key: "company", label: "Company Name", type: "text", autoComplete: "organization" },
];

const NEXT = [
  "Tell us a little about your firm and what you have in mind.",
  "We review your note and reach out to arrange a conversation.",
  "Together, we explore how VALERYN can support your delivery needs.",
];

const ValidTick = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden
    className="pointer-events-none absolute right-0 top-7 text-champagne transition-all duration-500"
  >
    <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="1.25" />
  </svg>
);

export default function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", company: "", message: "" });
  const [topic, setTopic] = useState<string>("Audit & Assurance");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [focusedField, setFocusedField] = useState<keyof Values | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const autoFilled = useRef<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const completedCount = (Object.keys(values) as (keyof Values)[]).filter((k) =>
    isFieldReady(k, values[k]),
  ).length;
  const formProgress = completedCount / 4;

  // prefill message when a service CTA is clicked
  useEffect(() => {
    const on = (e: Event) => {
      const selectedTopic = (e as CustomEvent<string>).detail;
      if (selectedTopic) setTopic(selectedTopic);
      const text = `We\u2019d like to discuss ${selectedTopic} support for our firm.`;
      setValues((v) => {
        if (v.message.trim() === "" || v.message === autoFilled.current) {
          autoFilled.current = text;
          return { ...v, message: text };
        }
        return v;
      });
      setStatus((s) => (s === "sent" ? "idle" : s));
    };
    window.addEventListener("valeryn:interest", on);
    return () => window.removeEventListener("valeryn:interest", on);
  }, []);

  const onCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const pickTopic = (nextTopic: string) => {
    setTopic(nextTopic);
    const suggestion =
      nextTopic === "General Inquiry"
        ? "We\u2019d like to schedule an introductory conversation with VALERYN."
        : `We\u2019d like to discuss ${nextTopic} support for our firm.`;
    setValues((v) => {
      if (v.message.trim() === "" || v.message === autoFilled.current) {
        autoFilled.current = suggestion;
        return { ...v, message: suggestion };
      }
      return v;
    });
  };

  const set = (k: keyof Values, val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };

  const blur = (k: keyof Values) => {
    setFocusedField((prev) => (prev === k ? null : prev));
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, company: true, message: true });
    const first = (Object.keys(errs) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1400);
  };

  const reset = () => {
    setValues({ name: "", email: "", company: "", message: "" });
    setTouched({});
    setErrors({});
    autoFilled.current = null;
    setStatus("idle");
  };

  const show = (k: keyof Values) => touched[k] && errors[k];
  const activeStep = status === "sent" ? 1 : focusedField || completedCount > 0 ? 0 : -1;

  return (
    <section
      id="contact"
      className="grain relative isolate overflow-hidden bg-black py-28 sm:py-36 lg:py-44"
      aria-labelledby="contact-title"
    >
      {/* executive handshake backdrop + deep obsidian vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={contactBg}
          alt=""
          loading="eager"
          decoding="async"
          data-parallax="30"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.26] will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 52% 52%, rgba(232,214,189,0.06), transparent 68%), linear-gradient(90deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.62) 48%, rgba(0,0,0,0.92) 100%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.60) 28%, rgba(0,0,0,0.68) 74%, #000000 100%)",
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/55 to-transparent"
        aria-hidden
      />

      <div className="mx-auto grid max-w-[1500px] gap-20 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        {/* copy */}
        <div className="io lg:col-span-5">
          <SectionLabel no="05" className="reveal">
            Contact
          </SectionLabel>
          <h2 id="contact-title" className="font-display mt-10 text-[clamp(2.8rem,5.6vw,5.4rem)] text-ivory">
            <span className="mask-line" style={d(0.1)}>
              <span>Ready to</span>
            </span>
            <span className="mask-line" style={d(0.22)}>
              <span>
                <em className="champagne-text">Extend</em> Your Team?
              </span>
            </span>
          </h2>
          <p className="reveal mt-9 max-w-md text-base leading-[1.9] text-muted sm:text-lg" style={d(0.35)}>
            Let&rsquo;s explore how VALERYN can support your firm&rsquo;s delivery needs.
          </p>

          <ol className="reveal mt-14 max-w-md border-t border-line" style={d(0.45)}>
            {NEXT.map((t, i) => {
              const isHighlighted = activeStep === i;
              return (
                <li
                  key={t}
                  className={cn(
                    "flex gap-6 border-b border-line py-5 transition-all duration-700",
                    isHighlighted && "border-champagne/45 pl-2",
                  )}
                >
                  <span
                    className={cn(
                      "font-serif text-lg italic transition-colors duration-500",
                      isHighlighted ? "text-ivory" : "text-champagne/80",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "text-sm leading-relaxed transition-colors duration-500",
                      isHighlighted ? "text-ivory" : "text-ivory/75",
                    )}
                  >
                    {t}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* interactive spotlight form */}
        <div className="reveal lg:col-span-6 lg:col-start-7" style={d(0.2)}>
          <div
            ref={cardRef}
            onPointerMove={onCardPointerMove}
            className="contact-card relative overflow-hidden border border-line bg-black/82 p-7 backdrop-blur-md transition-colors duration-700 hover:border-champagne/35 sm:p-12"
          >
            {/* animated live completion beam along top border */}
            <div className="absolute left-0 right-0 top-0 h-[2px] bg-champagne/10" aria-hidden>
              <div
                className="h-full origin-left bg-gradient-to-r from-warm via-champagne to-ivory transition-transform duration-700 ease-[var(--ease-lux)]"
                style={{ transform: `scaleX(${status === "sent" ? 1 : formProgress})` }}
              />
            </div>

            {/* corner hairlines */}
            <span className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t border-champagne/80" aria-hidden />
            <span className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r border-champagne/80" aria-hidden />

            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="relative z-10 flex min-h-[30rem] flex-col items-center justify-center text-center"
                style={{ animation: "fade-up 0.9s var(--ease-lux) both" }}
              >
                <svg width="74" height="74" viewBox="0 0 74 74" fill="none" aria-hidden className="text-champagne">
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1.2" className="sent-ring" />
                  <path d="M23 38l10 10 18-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className="sent-tick" />
                </svg>
                <p className="eyebrow mt-8">Enquiry Received</p>
                <h3 className="font-display mt-4 text-4xl text-ivory sm:text-5xl">
                  Thank you, <em className="text-champagne">{values.name.trim().split(" ")[0]}</em>.
                </h3>
                <p className="mt-5 max-w-sm text-base leading-[1.85] text-muted">
                  Your inquiry regarding <span className="text-ivory">{topic}</span> for{" "}
                  <span className="text-ivory">{values.company.trim()}</span> has been received. A member of our
                  team will reach out shortly.
                </p>
                <button type="button" onClick={reset} className="link-line mt-10">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label="Contact VALERYN" className="relative z-10">
                {/* luxury header bar inside card */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden />
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.26em] text-champagne">
                      Direct Partner Inquiry
                    </span>
                  </div>
                  <span className="text-[0.65rem] uppercase tracking-[0.22em] text-muted">
                    {completedCount} of 4 completed
                  </span>
                </div>

                {/* quick topic chips */}
                <div className="mb-7">
                  <span className="mb-3 block text-[0.66rem] uppercase tracking-[0.24em] text-muted">
                    Area of Focus
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => pickTopic(item)}
                          className={cn(
                            "border px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-400",
                            active
                              ? "border-champagne bg-champagne text-black font-semibold"
                              : "border-line bg-charcoal/40 text-muted hover:border-champagne/40 hover:text-ivory",
                          )}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {FIELDS.map((f, i) => {
                    const ready = isFieldReady(f.key, values[f.key]);
                    return (
                      <div key={f.key} className={cn(i === 1 ? "sm:col-span-1" : "", i === 0 ? "sm:col-span-2" : "")}>
                        <div className="field" data-invalid={!!show(f.key)}>
                          <input
                            id={`f-${f.key}`}
                            name={f.key}
                            type={f.type}
                            autoComplete={f.autoComplete}
                            placeholder=" "
                            value={values[f.key]}
                            onFocus={() => setFocusedField(f.key)}
                            onChange={(e) => set(f.key, e.target.value)}
                            onBlur={() => blur(f.key)}
                            aria-invalid={!!show(f.key)}
                            aria-describedby={show(f.key) ? `e-${f.key}` : undefined}
                            required
                          />
                          <label htmlFor={`f-${f.key}`}>{f.label}</label>
                          {ready && !show(f.key) && <ValidTick />}
                        </div>
                        <p
                          id={`e-${f.key}`}
                          className="min-h-[1.5rem] pt-2 text-xs text-[#d9a48f]"
                          role={show(f.key) ? "alert" : undefined}
                        >
                          {show(f.key) || ""}
                        </p>
                      </div>
                    );
                  })}

                  <div className="sm:col-span-2">
                    <div className="field" data-invalid={!!show("message")}>
                      <textarea
                        id="f-message"
                        name="message"
                        rows={4}
                        placeholder=" "
                        value={values.message}
                        onFocus={() => setFocusedField("message")}
                        onChange={(e) => set("message", e.target.value)}
                        onBlur={() => blur("message")}
                        aria-invalid={!!show("message")}
                        aria-describedby={show("message") ? "e-message" : undefined}
                        required
                      />
                      <label htmlFor="f-message">Message</label>
                      {isFieldReady("message", values.message) && !show("message") && <ValidTick />}
                    </div>
                    <p
                      id="e-message"
                      className="min-h-[1.5rem] pt-2 text-xs text-[#d9a48f]"
                      role={show("message") ? "alert" : undefined}
                    >
                      {show("message") || ""}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary justify-center disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending\u2026" : "Schedule a Conversation"}
                    {status !== "sending" && <Arrow />}
                  </button>
                  <p className="text-xs leading-relaxed text-muted sm:max-w-[14rem]">
                    Strict confidentiality. Details are used only to respond to your enquiry.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
