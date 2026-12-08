import { useEffect, useRef, useState } from "react";
import { Logo, Wordmark } from "./Logo";
import { setScrollLocked } from "../hooks";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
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
  useEffect(() => {
    if (!kind) return;
    setScrollLocked("policy-dialog", true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked("policy-dialog", false);
    };
  }, [kind, onClose]);
  if (!kind) return null;
  const p = POLICIES[kind];
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg border border-line bg-charcoal p-10 outline-none"
        style={{ animation: "fade-up 0.7s var(--ease-lux) both" }}
      >
        <h3 id="policy-title" className="font-display text-4xl text-ivory">
          {p.title}
        </h3>
        <p className="mt-6 text-sm leading-[1.9] text-muted">{p.body}</p>
        <button type="button" onClick={onClose} className="link-line mt-10">
          Close
        </button>
      </div>
    </div>
  );
}

export default function Footer() {
  const [policy, setPolicy] = useState<keyof typeof POLICIES | null>(null);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-charcoal pt-24" aria-label="Site footer">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="VALERYN — back to top" className="inline-block">
              <Logo size="lg" />
            </a>
            <p className="mt-8 text-[0.72rem] font-medium uppercase tracking-[0.42em] text-champagne">
              Align <span className="mx-1.5 text-warm">&bull;</span> Execute <span className="mx-1.5 text-warm">&bull;</span> Scale
            </p>
            <p className="mt-8 max-w-sm text-sm leading-[1.9] text-muted">
              VALERYN is a delivery partner built for US CPA firms — bringing experienced professionals and structured
              execution to defined areas of work. Your team, extended.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2 lg:col-start-7">
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-6 space-y-3.5">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="eyebrow">Services</h2>
            <ul className="mt-6 space-y-3.5">
              <li>
                <a href="#services" className="text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne">
                  Audit &amp; Assurance
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-ivory/80 transition-colors duration-500 hover:text-champagne">
                  Review Services
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow">Contact</h2>
            <ul className="mt-6 space-y-3.5 text-sm text-muted">
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Email</span>
                <span className="italic">[ Email address to be added ]</span>
              </li>
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Phone</span>
                <span className="italic">[ Phone number to be added ]</span>
              </li>
              <li>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-warm/80">Office</span>
                <span className="italic">[ Address to be added ]</span>
              </li>
            </ul>
          </div>
        </div>

        {/* oversized wordmark */}
        <div className="mt-24 flex justify-center" aria-hidden>
          <Wordmark className="w-full max-w-[1100px] text-champagne opacity-[0.14]" strokeWidth={1} />
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} VALERYN. All rights reserved.</p>
          <p className="hidden text-[0.62rem] uppercase tracking-[0.35em] text-warm/80 md:block">
            Precision &bull; Partnership &bull; Performance
          </p>
          <div className="flex gap-8">
            <button type="button" onClick={() => setPolicy("privacy")} className="transition-colors hover:text-champagne">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setPolicy("terms")} className="transition-colors hover:text-champagne">
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
      <PolicyDialog kind={policy} onClose={() => setPolicy(null)} />
    </footer>
  );
}
