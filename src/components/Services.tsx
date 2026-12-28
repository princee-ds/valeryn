import { useEffect, useState } from "react";
import auditImg from "../assets/audit.webp";
import reviewImg from "../assets/review.webp";
import taxImg from "../assets/tax.webp";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";
import { cn } from "../utils/cn";

type ServiceItem = {
  id: string;
  no: string;
  shortTitle: string;
  title: string;
  img: string;
  alt: string;
  summary: string;
  governanceNote?: string;
  phases?: { phase: string; items: string }[];
  capabilities?: string[];
  cta: string;
  topic: string;
};

const SERVICES: ServiceItem[] = [
  {
    id: "service-audit",
    no: "01",
    shortTitle: "Audit",
    title: "Audit & Assurance",
    img: auditImg,
    alt: "A fountain pen resting on cream paper beside a black leather ledger",
    summary: "End-to-end audit execution within your firm\u2019s methodology and software.",
    governanceNote: "CPA firm determines and approves audit approach, evidence, and conclusions.",
    phases: [
      { phase: "Planning", items: "Roll-forward, trial balance mapping, draft planning docs & analytics" },
      {
        phase: "Fieldwork",
        items: "Cash, AR/AP, revenue, payroll, grant receipts, leases, net assets & functional expenses",
      },
      {
        phase: "Completion",
        items: "Draft financial statements, disclosures, tie-outs, open items & review comments",
      },
    ],
    cta: "Discuss Audit Support",
    topic: "Audit & Assurance",
  },
  {
    id: "service-review",
    no: "02",
    shortTitle: "Review",
    title: "Review & Compilation",
    img: reviewImg,
    alt: "A desk lamp and magnifying glass over paper beside a laptop in a dark, refined workspace",
    summary: "Clean financial reporting support ready for partner or manager review.",
    capabilities: [
      "Prior-year roll-forward & mapping",
      "Analytical procedures & variance notes",
      "Draft financial statement preparation",
      "Supporting schedules & tie-outs",
      "Workpaper indexing & review docs",
      "Completion & wrap-up support",
    ],
    cta: "Discuss Review Support",
    topic: "Review & Compilation",
  },
  {
    id: "service-tax",
    no: "03",
    shortTitle: "US Tax",
    title: "U.S. Tax & Accounting",
    img: taxImg,
    alt: "A brushed brass calculator, fountain pen, tabbed cream workpapers, and black leather dossier under a brass desk lamp",
    summary: "Federal return preparation, bookkeeping, and reconciliations in your tax stack.",
    capabilities: [
      "Form 1040 — Individual returns",
      "Form 1065 — Partnership returns",
      "Form 1120 — C-Corporation returns",
      "Form 1120-S — S-Corporation returns",
      "Form 990 — Nonprofit filings",
      "Bookkeeping, reconciliations & schedules",
    ],
    cta: "Discuss Tax & Accounting",
    topic: "US Tax",
  },
];

const INDUSTRIES = [
  { label: "Not-for-Profit", badge: "Priority" },
  { label: "Employee Benefit Plans", badge: "401(k)" },
  { label: "Real Estate", badge: "Core" },
  { label: "Privately Held Businesses", badge: "Core" },
];

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const [switchKey, setSwitchKey] = useState(0);

  useEffect(() => {
    const onInterest = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      const idx = SERVICES.findIndex((s) => s.topic === topic);
      if (idx >= 0) {
        setActiveService(idx);
        setSwitchKey((k) => k + 1);
      }
    };
    window.addEventListener("valeryn:interest", onInterest);
    return () => window.removeEventListener("valeryn:interest", onInterest);
  }, []);

  const selectTab = (idx: number) => {
    if (idx === activeService) return;
    setActiveService(idx);
    setSwitchKey((k) => k + 1);
  };

  const active = SERVICES[activeService];

  return (
    <section
      id="services"
      className="relative bg-charcoal py-12 sm:py-16 lg:py-22"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="02" className="reveal">
              What We Do
            </SectionLabel>
            <h2
              id="services-title"
              className="font-display mt-5 text-[clamp(2rem,7vw,3.3rem)] text-ivory sm:mt-6 sm:text-[clamp(2.5rem,4.8vw,4.3rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>
                  Execution, from <em className="champagne-text">start to finish.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-sm text-[0.92rem] leading-relaxed text-muted sm:text-[0.95rem] lg:col-span-4 lg:justify-self-end"
            style={d(0.2)}
          >
            Choose a service line below to view scope inside your firm&rsquo;s workflow.
          </p>
        </div>

        {/* Unified responsive editorial tabs (mobile + desktop single-stage showcase) */}
        <div
          role="tablist"
          aria-label="Select service capability"
          className="mt-7 grid grid-cols-3 border-b border-line sm:mt-9 sm:flex sm:gap-10"
        >
          {SERVICES.map((s, idx) => {
            const selected = activeService === idx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={s.id}
                onClick={() => selectTab(idx)}
                className={cn(
                  "relative flex min-h-[48px] items-center justify-center gap-1.5 px-2 py-3 text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors duration-400 sm:justify-start sm:gap-2.5 sm:px-0 sm:text-xs sm:tracking-[0.2em]",
                  selected ? "text-champagne" : "text-ivory/60 hover:text-ivory/90",
                )}
              >
                <span className="font-serif italic tabular-nums text-gold/85">{s.no}</span>
                <span className="sm:hidden">{s.shortTitle}</span>
                <span className="hidden sm:inline">{s.title}</span>
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-[-1px] left-0 right-0 h-px origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-lux)]",
                    selected ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Active single-stage editorial panel */}
        <article
          key={`${active.id}-${switchKey}`}
          id={active.id}
          role="tabpanel"
          className="group mt-7 grid gap-6 sm:mt-10 md:grid-cols-12 md:items-center md:gap-8 lg:gap-12"
          style={{ animation: "fade-up 0.45s var(--ease-lux) both" }}
        >
          <div className="min-w-0 md:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden border border-line/60 bg-black">
              <img
                src={active.img}
                alt={active.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center opacity-85 transition-transform duration-[1800ms] ease-[var(--ease-lux)] group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-black/25 to-black/35"
                aria-hidden
              />
              <span className="font-display tabular-nums absolute left-4 top-3 text-5xl italic text-champagne/90 sm:left-6 sm:top-4 sm:text-6xl">
                {active.no}
              </span>
            </div>
          </div>

          <div className="min-w-0 md:col-span-7">
            <h3 className="font-display text-[1.9rem] text-ivory sm:text-4xl lg:text-[2.6rem]">
              {active.title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-[0.98rem]">
              {active.summary}
            </p>

            {active.phases ? (
              <div className="mt-5 divide-y divide-line/80 border-y border-line/80 sm:mt-6">
                {active.phases.map((row) => (
                  <div key={row.phase} className="grid gap-1 py-3 sm:grid-cols-[110px_1fr] sm:items-baseline sm:gap-4 sm:py-3.5">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      {row.phase}
                    </span>
                    <span className="text-sm leading-relaxed text-ivory/88">{row.items}</span>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-5 grid gap-x-6 border-t border-line/80 sm:mt-6 sm:grid-cols-2">
                {active.capabilities?.map((c, k) => (
                  <li
                    key={c}
                    className="flex items-baseline gap-3 border-b border-line/80 py-2.5 text-sm text-ivory/88 sm:py-3"
                  >
                    <span className="font-serif shrink-0 text-xs italic text-gold tabular-nums">0{k + 1}</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 sm:mt-6">
              {active.governanceNote ? (
                <p className="border-l-2 border-gold/45 pl-3 text-xs text-muted">
                  {active.governanceNote}
                </p>
              ) : (
                <span className="text-xs text-muted">Executed inside your templates &amp; review standards.</span>
              )}
              <a
                href="#contact"
                onClick={() => announceInterest(active.topic)}
                className="link-line shrink-0"
              >
                {active.cta} <Arrow />
              </a>
            </div>
          </div>
        </article>

        {/* Compact Industry Experience strip (replaces standalone full-screen Experience section) */}
        <div
          id="experience"
          className="mt-10 flex scroll-mt-24 flex-col gap-4 border-t border-line/80 pt-6 sm:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
        >
          <span className="eyebrow shrink-0 text-gold">Industry Experience</span>
          <ul className="flex flex-wrap gap-2.5 sm:gap-3">
            {INDUSTRIES.map((ind) => (
              <li
                key={ind.label}
                className="inline-flex items-center gap-2 border border-line/85 bg-black/35 px-3.5 py-2 text-xs text-ivory/90 sm:text-[0.8rem]"
              >
                <span>{ind.label}</span>
                <span className="text-[0.62rem] uppercase tracking-[0.16em] text-gold/90">
                  {ind.badge}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
