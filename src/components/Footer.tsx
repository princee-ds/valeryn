import { useEffect, useRef, useState } from "react";
import { Logo, Wordmark } from "./Logo";
import { setScrollLocked, useFocusTrap } from "../hooks";
import { announceInterest } from "./ui";

const NAV = [
  { label: "Who we are", href: "#about" },
  { label: "What we do", href: "#services" },
  { label: "Why choose us", href: "#insights" },
  { label: "How we work", href: "#approach" },
  { label: "Book a call", href: "#contact" },
];

const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    body: "Our full Privacy Policy will be published here prior to launch. It will describe how VALERYN collects, uses and protects information shared through this website.",
  },
  terms: {
    title: "Terms & Conditions",
    body: "Our full Terms & Conditions will be published here prior to launch. They will set out the terms governing the use of this website.",
  },
} as const;

function PolicyDialog({ kind, onClose }: { kind: keyof typeof POLICIES | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(Boolean(kind), ref, onClose);
  useEffect(() => {
    if (!kind) return;
    setScrollLocked("policy-dialog", true);
    return () => {
      setScrollLocked("policy-dialog", false);
    };
  }, [kind]);
  if (!kind) return null;
  const p = POLICIES[kind];
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85dvh] w-full max-w-lg overflow-y-auto border border-line bg-charcoal p-6 outline-none sm:p-10"
        style={{ animation: "fade-up 0.7s var(--ease-lux) both" }}
      >
        <h3 id="policy-title" className="font-display text-3xl text-ivory sm:text-4xl">
          {p.title}
        </h3>
        <p className="mt-5 text-sm leading-[1.85] text-muted sm:mt-6 sm:leading-[1.9]">{p.body}</p>
        <button type="button" onClick={onClose} className="link-line mt-7 sm:mt-10">
          Close
        </button>
      </div>
    </div>
  );
}

export default function Footer() {
  const [policy, setPolicy] = useState<keyof typeof POLICIES | null>(null);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-charcoal pt-10 sm:pt-14 lg:pt-16" aria-label="Site footer">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 lg:gap-8 xl:gap-16">
          <div className="col-span-2 md:col-span-3 lg:col-span-5">
            <a href="#home" aria-label="VALERYN — back to top" className="inline-flex min-h-[44px] items-center">
              <Logo size="lg" />
            </a>
            <p className="mt-5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-champagne sm:mt-8 sm:text-[0.72rem] sm:tracking-[0.34em] xl:tracking-[0.42em]">
              Precision <span className="mx-1 text-warm sm:mx-1.5">&bull;</span> Partnership <span className="mx-1 text-warm sm:mx-1.5">&bull;</span> Progress
            </p>
            <p className="mt-4 max-w-sm text-sm leading-[1.8] text-muted sm:mt-8 sm:leading-[1.9]">
              VALERYN is a delivery partner built for U.S. CPA firms — providing experienced professionals and
              structured execution across audit, review, compilation, and US tax engagements. Your team, extended.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="col-span-1 min-w-0 lg:col-span-2 lg:col-start-7">
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 lg:mt-6 lg:space-y-3">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne lg:min-h-0 lg:min-w-0"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-1 min-w-0 lg:col-span-2">
            <h2 className="eyebrow">Services</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 lg:mt-6 lg:space-y-3">
              <li>
                <a
                  href="#services"
                  onClick={() => announceInterest("Audit & Assurance")}
                  className="inline-flex min-h-[44px] items-center text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne lg:min-h-0"
                >
                  Audit &amp; Assurance
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={() => announceInterest("Review & Compilation")}
                  className="inline-flex min-h-[44px] items-center text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne lg:min-h-0"
                >
                  Review &amp; Compilation
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={() => announceInterest("US Tax")}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne lg:min-h-0 lg:min-w-0"
                >
                  U.S. Tax &amp; Accounting
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 min-w-0 border-t border-line/70 pt-6 sm:border-t-0 sm:pt-0 md:col-span-1 lg:col-span-2">
            <h2 className="eyebrow">Connect</h2>
            <ul className="mt-3 grid grid-cols-1 gap-3 text-sm text-muted min-[375px]:grid-cols-2 min-[375px]:gap-4 sm:mt-4 sm:block sm:space-y-1 lg:mt-6 lg:space-y-4">
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Email</span>
                <a
                  href="mailto:connect@thevaleryn.com"
                  className="inline-flex min-h-[44px] items-center break-all text-[0.82rem] text-ivory/85 transition-colors duration-500 hover:text-champagne sm:text-sm lg:mt-1 lg:min-h-0 lg:text-[0.8rem] xl:text-sm"
                >
                  connect@thevaleryn.com
                </a>
              </li>
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Official Website</span>
                <a
                  href="https://www.thevaleryn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[0.82rem] text-ivory/85 transition-colors duration-500 hover:text-champagne sm:text-sm lg:mt-1 lg:min-h-0 lg:text-[0.8rem] xl:text-sm"
                >
                  www.thevaleryn.com
                </a>
              </li>
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Inquiries</span>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center text-champagne transition-colors duration-500 hover:text-ivory lg:mt-1 lg:min-h-0"
                >
                  Book a call
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* oversized wordmark */}
        <div className="mt-8 flex justify-center sm:mt-10 lg:mt-14" aria-hidden>
          <Wordmark className="w-full max-w-[760px] text-champagne opacity-[0.14]" strokeWidth={1} />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line py-5 text-xs text-muted sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:py-6">
          <p>&copy; {new Date().getFullYear()} VALERYN. All rights reserved.</p>
          <p className="hidden text-[0.62rem] uppercase tracking-[0.35em] text-warm/80 md:block">
            Align &bull; Execute &bull; Scale
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-1">
            <button
              type="button"
              onClick={() => setPolicy("privacy")}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-champagne lg:min-h-0"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicy("terms")}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-champagne lg:min-h-0"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
      <PolicyDialog kind={policy} onClose={() => setPolicy(null)} />
    </footer>
  );
}
