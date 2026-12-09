import { useEffect, useRef, useState } from "react";
import contactBg from "../assets/contact-handshake.jpg";
import { Arrow, SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

type Values = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|aol|icloud|msn|proton|protonmail)\./i;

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

export default function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const autoFilled = useRef<string | null>(null);

  // prefill message when a service CTA is clicked
  useEffect(() => {
    const on = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      const text = `We\u2019d like to discuss ${topic} support for our firm.`;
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

  const set = (k: keyof Values, val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Values) => {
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

  return (
    <section id="contact" className="grain relative isolate overflow-hidden bg-black py-28 sm:py-36 lg:py-44" aria-labelledby="contact-title">
      {/* executive handshake backdrop + directional trust scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={contactBg}
          alt=""
          loading="eager"
          decoding="async"
          data-parallax="30"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.36] will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 48% 52%, rgba(232,214,189,0.08), transparent 72%), linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.46) 46%, rgba(0,0,0,0.72) 100%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.52) 74%, #000000 100%)",
          }}
        />
      </div>
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent" aria-hidden />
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
            {NEXT.map((t, i) => (
              <li key={t} className="flex gap-6 border-b border-line py-5">
                <span className="font-serif text-lg italic text-champagne">0{i + 1}</span>
                <span className="text-sm leading-relaxed text-ivory/80">{t}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* form */}
        <div className="reveal lg:col-span-6 lg:col-start-7" style={d(0.2)}>
          <div className="relative border border-line bg-charcoal/65 p-7 backdrop-blur-md sm:p-12">
            <span className="absolute -left-px -top-px h-8 w-8 border-l border-t border-champagne" aria-hidden />
            <span className="absolute -bottom-px -right-px h-8 w-8 border-b border-r border-champagne" aria-hidden />

            {status === "sent" ? (
              <div role="status" aria-live="polite" className="flex min-h-[28rem] flex-col items-center justify-center text-center" style={{ animation: "fade-up 1s var(--ease-lux) both" }}>
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden className="text-champagne">
                  <circle cx="36" cy="36" r="34" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                  <path d="M22 37l10 10 18-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
                <h3 className="font-display mt-8 text-4xl text-ivory sm:text-5xl">
                  Thank you, <em className="text-champagne">{values.name.trim().split(" ")[0]}</em>.
                </h3>
                <p className="mt-5 max-w-sm text-base leading-[1.85] text-muted">
                  Your message has been received. A member of the VALERYN team will be in touch to arrange a conversation.
                </p>
                <button type="button" onClick={reset} className="link-line mt-10">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label="Contact VALERYN">
                <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {FIELDS.map((f, i) => (
                    <div key={f.key} className={cn(i === 1 ? "sm:col-span-1" : "", i === 0 ? "sm:col-span-2" : "")}>
                      <div className="field" data-invalid={!!show(f.key)}>
                        <input
                          id={`f-${f.key}`}
                          name={f.key}
                          type={f.type}
                          autoComplete={f.autoComplete}
                          placeholder=" "
                          value={values[f.key]}
                          onChange={(e) => set(f.key, e.target.value)}
                          onBlur={() => blur(f.key)}
                          aria-invalid={!!show(f.key)}
                          aria-describedby={show(f.key) ? `e-${f.key}` : undefined}
                          required
                        />
                        <label htmlFor={`f-${f.key}`}>{f.label}</label>
                      </div>
                      <p id={`e-${f.key}`} className="min-h-[1.5rem] pt-2 text-xs text-[#d9a48f]" role={show(f.key) ? "alert" : undefined}>
                        {show(f.key) || ""}
                      </p>
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <div className="field" data-invalid={!!show("message")}>
                      <textarea
                        id="f-message"
                        name="message"
                        rows={4}
                        placeholder=" "
                        value={values.message}
                        onChange={(e) => set("message", e.target.value)}
                        onBlur={() => blur("message")}
                        aria-invalid={!!show("message")}
                        aria-describedby={show("message") ? "e-message" : undefined}
                        required
                      />
                      <label htmlFor="f-message">Message</label>
                    </div>
                    <p id="e-message" className="min-h-[1.5rem] pt-2 text-xs text-[#d9a48f]" role={show("message") ? "alert" : undefined}>
                      {show("message") || ""}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" disabled={status === "sending"} className="btn-primary justify-center disabled:cursor-wait disabled:opacity-70">
                    {status === "sending" ? "Sending…" : "Schedule a Conversation"}
                    {status !== "sending" && <Arrow />}
                  </button>
                  <p className="text-xs leading-relaxed text-muted sm:max-w-[13rem]">
                    Your details are used only to respond to your enquiry.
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
