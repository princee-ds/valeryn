import { useEffect, useRef, useState } from "react";
import contactBg from "../assets/contact-handshake.jpg";
import { Mark } from "./Logo";
import { Arrow, SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

type Values = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|aol|icloud|msn|proton|protonmail)\./i;

const TOPICS = ["Audit & Assurance", "Review Services", "Dedicated Capacity"] as const;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (v.company.trim().length < 2) e.company = "Please enter your firm name.";
  if (!v.email.trim()) e.email = "Please enter your business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Please enter a valid work email address.";
  else if (FREE_MAIL.test(v.email.trim()))
    e.email = "Please use your business email address.";
  return e;
}

const NEXT = [
  "Tell us a little about your firm and what you have in mind.",
  "We review your note and reach out to arrange a conversation.",
  "Together, we explore how VALERYN can support your delivery needs.",
];

export default function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", company: "", message: "" });
  const [topic, setTopic] = useState<string>("Audit & Assurance");
  const [errors, setErrors] = useState<Errors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const cardRef = useRef<HTMLDivElement>(null);

  // prefill topic when a service CTA is clicked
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
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const set = (k: keyof Values, val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (submittedOnce) setErrors(validate(next));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedOnce(true);
    const errs = validate(values);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1300);
  };

  const reset = () => {
    setValues({ name: "", email: "", company: "", message: "" });
    setErrors({});
    setSubmittedOnce(false);
    setStatus("idle");
  };

  const firstError = errors.name || errors.company || errors.email;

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
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.22] will-change-transform"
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

      <div className="mx-auto grid max-w-[1500px] gap-20 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        {/* left editorial intro */}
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
            {NEXT.map((t, i) => (
              <li key={t} className="flex gap-6 border-b border-line py-5">
                <span className="font-serif text-lg italic text-champagne">0{i + 1}</span>
                <span className="text-sm leading-relaxed text-ivory/80">{t}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* right: dark old-money book page correspondence folio */}
        <div className="reveal lg:col-span-6 lg:col-start-7" style={d(0.2)}>
          <div
            ref={cardRef}
            onPointerMove={onCardPointerMove}
            className="folio-page relative border border-champagne/25 p-8 sm:p-12 lg:p-14"
          >
            {/* subtle book binding spine rule + inner page margin frame */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-3 w-px bg-champagne/10 sm:left-4" />
            <div aria-hidden className="pointer-events-none absolute inset-[8px] border border-champagne/10" />

            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="relative z-10 flex min-h-[28rem] flex-col items-center justify-center px-4 text-center"
                style={{ animation: "fade-up 0.9s var(--ease-lux) both" }}
              >
                <svg width="70" height="70" viewBox="0 0 74 74" fill="none" aria-hidden className="text-champagne">
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                  <circle cx="37" cy="37" r="34" stroke="currentColor" strokeWidth="1.2" className="sent-ring" />
                  <path d="M23 38l10 10 18-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className="sent-tick" />
                </svg>
                <p className="mt-8 font-serif text-xs uppercase tracking-[0.3em] text-warm">
                  Folio Recorded
                </p>
                <h3 className="font-display mt-4 text-4xl text-ivory sm:text-5xl">
                  Thank you, <em className="text-champagne">{values.name.trim().split(" ")[0]}</em>.
                </h3>
                <p className="mt-5 max-w-sm text-base leading-[1.85] text-muted">
                  Your note regarding <span className="italic text-ivory">{topic}</span> from{" "}
                  <span className="text-ivory">{values.company.trim()}</span> has been received.
                </p>
                <button type="button" onClick={reset} className="link-line mt-10">
                  Write another note
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label="Partner correspondence form" className="relative z-10 pl-3 sm:pl-4">
                {/* book chapter / folio header */}
                <div className="mb-10 flex items-center justify-between border-b border-champagne/15 pb-4">
                  <span className="font-serif text-sm italic tracking-wide text-warm">
                    Folio V &mdash; Partner Correspondence
                  </span>
                  <Mark className="h-5 w-5 text-champagne/70" />
                </div>

                {/* salutation */}
                <p className="font-display text-2xl italic text-champagne sm:text-[1.75rem]">
                  Dear VALERYN,
                </p>

                {/* natural inline minimal correspondence fields */}
                <div className="mt-7 space-y-6 text-base leading-[2.3] text-ivory/80 sm:text-[1.06rem]">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2">
                    <span>My name is</span>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      aria-label="Full Name"
                      placeholder="your full name"
                      value={values.name}
                      onChange={(e) => set("name", e.target.value)}
                      data-invalid={!!errors.name}
                      className="folio-input w-44 sm:w-52"
                      required
                    />
                    <span>from</span>
                    <input
                      id="f-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      aria-label="Firm Name"
                      placeholder="firm name"
                      value={values.company}
                      onChange={(e) => set("company", e.target.value)}
                      data-invalid={!!errors.company}
                      className="folio-input w-44 sm:w-52"
                      required
                    />
                    <span>.</span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2">
                    <span>Reach me at</span>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      aria-label="Business Email"
                      placeholder="name@firm.com"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      data-invalid={!!errors.email}
                      className="folio-input w-56 sm:w-64"
                      required
                    />
                  </div>

                  {/* subtle understated serif scope selector */}
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 pt-1">
                    <span>Regarding</span>
                    <div className="inline-flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      {TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={cn(
                              "border-b pb-0.5 font-serif text-xl italic transition-all duration-400",
                              active
                                ? "border-champagne text-champagne"
                                : "border-transparent text-muted/75 hover:border-champagne/30 hover:text-ivory",
                            )}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* quiet ruled book lines for optional note */}
                <div className="mt-9">
                  <textarea
                    id="f-message"
                    name="message"
                    rows={3}
                    aria-label="Scope or timing note (optional)"
                    placeholder="Notes on timing, engagement type, or scope (optional)..."
                    value={values.message}
                    onChange={(e) => set("message", e.target.value)}
                    className="folio-ruled"
                  />
                </div>

                {/* single calm validation message if needed */}
                <p
                  className="min-h-[1.5rem] pt-3 text-xs italic text-[#d9a48f]"
                  role={firstError ? "alert" : undefined}
                >
                  {firstError || ""}
                </p>

                {/* signature / submit */}
                <div className="mt-6 flex flex-col gap-5 border-t border-champagne/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary justify-center disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending\u2026" : "Schedule a Conversation"}
                    {status !== "sending" && <Arrow />}
                  </button>
                  <p className="font-serif text-sm italic text-muted">
                    With strict confidentiality.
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
