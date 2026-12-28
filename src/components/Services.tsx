import { useEffect, useState } from "react";
import auditImg from "../assets/audit.webp";
import reviewImg from "../assets/review.webp";
import taxImg from "../assets/tax.webp";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";
import { cn } from "../utils/cn";

const SERVICES = [
  {
    id: "service-audit",
    no: "01",
    shortTitle: "Audit",
    title: "Audit & Assurance",
    img: auditImg,
    alt: "A fountain pen resting on cream paper beside a black leather ledger",
    summary:
      "End-to-end audit support from planning through completion — keeping fieldwork progressing cleanly and workpapers organized for review.",
    scope:
      "Executed within your firm\u2019s audit methodology, templates, software, and documentation standards.",
    governanceNote: "CPA firm determines and approves audit approach, evidence, and conclusions.",
    capabilities: [
      "Planning: Roll-forward & trial balance mapping",
      "Planning: Draft planning docs & analytics",
      "Fieldwork: Cash, AR/AP, revenue & payroll testing",
      "Fieldwork: Grant-receipt & substantive testing",
      "Fieldwork: Fixed assets, leases & net assets",
      "Fieldwork: Functional expense schedules",
      "Completion: Draft financial statements & tie-outs",
      "Completion: Schedules, open items & review notes",
    ],
    cta: "Discuss Audit & Assurance",
    topic: "Audit & Assurance",
  },
  {
    id: "service-review",
    no: "02",
    shortTitle: "Review",
    title: "Review & Compilation",
    img: reviewImg,
    alt: "A desk lamp and magnifying glass over paper beside a laptop in a dark, refined workspace",
    summary:
      "Structured engagement and preparation support across review and compilation workflows, returning clean documentation ready for firm sign-off.",
    scope:
      "Prepared against your templates, checklists, and review expectations from planning through completion.",
    capabilities: [
      "Engagement planning support",
      "Prior-year roll-forward",
      "Analytical procedures",
      "Workpaper & documentation support",
      "Financial statement preparation",
      "Supporting schedules & tie-outs",
      "Completion & wrap-up support",
    ],
    cta: "Discuss Review & Compilation",
    topic: "Review & Compilation",
  },
  {
    id: "service-tax",
    no: "03",
    shortTitle: "US Tax",
    title: "U.S. Tax & Accounting",
    img: taxImg,
    alt: "A brushed brass calculator, fountain pen, tabbed cream workpapers, and black leather dossier under a brass desk lamp",
    summary:
      "Dedicated federal tax preparation and accounting support structured around your firm\u2019s workpaper binders, tax platforms, and review points.",
    scope:
      "Draft federal returns alongside bookkeeping, reconciliation, and tax schedules within agreed scope.",
    capabilities: [
      "Form 1040 — Individual returns",
      "Form 1065 — Partnership returns",
      "Form 1120 — C-Corporation returns",
      "Form 1120-S — S-Corporation returns",
      "Form 990 — Nonprofit & tax-exempt support",
      "Bookkeeping, reconciliations & tax schedules",
    ],
    cta: "Discuss US Tax",
    topic: "US Tax",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);

  useEffect(() => {
    const onInterest = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      const idx = SERVICES.findIndex((s) => s.topic === topic);
      if (idx >= 0) {
        setHasSwitched(true);
        setActiveService(idx);
      }
    };
    window.addEventListener("valeryn:interest", onInterest);
    return () => window.removeEventListener("valeryn:interest", onInterest);
  }, []);

  const selectTab = (idx: number) => {
    setHasSwitched(true);
    setActiveService(idx);
  };

  return (
    <section id="services" className="relative bg-charcoal py-14 sm:py-24 lg:py-36 xl:py-44" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="02" className="reveal">
              Service Capabilities
            </SectionLabel>
            <h2 id="services-title" className="font-display mt-6 text-[clamp(2.1rem,7.8vw,3.5rem)] text-ivory sm:mt-10 sm:text-[clamp(2.7rem,6vw,5.8rem)]">
              <span className="mask-line" style={d(0.1)}>
                <span>Expertise That Extends</span>
              </span>
              <span className="mask-line" style={d(0.22)}>
                <span>
                  <em className="champagne-text">Your Capacity.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="reveal max-w-sm text-[0.95rem] leading-relaxed text-muted sm:text-base lg:col-span-3 lg:col-start-10 lg:justify-self-end" style={d(0.3)}>
            Three focused practice lines, delivered with the discipline your engagements demand.
          </p>
        </div>

        {/* Mobile editorial segmented selector so users explore all 3 practices cleanly without 4+ screens of vertical scroll */}
        <div
          role="tablist"
          aria-label="Select service capability"
          className="mt-8 grid grid-cols-3 border-b border-line sm:hidden"
        >
          {SERVICES.map((s, idx) => {
            const selected = activeService === idx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectTab(idx)}
                className={cn(
                  "relative flex min-h-[48px] items-center justify-center gap-1.5 px-2 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-colors duration-400",
                  selected ? "text-champagne" : "text-ivory/60 hover:text-ivory/85",
                )}
              >
                <span className="font-serif italic tabular-nums text-warm/80">{s.no}</span>
                <span>{s.shortTitle}</span>
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-[-1px] left-0 right-0 h-px bg-champagne transition-transform duration-500 ease-[var(--ease-lux)] origin-left",
                    selected ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-6 sm:mt-14 sm:border-t sm:border-line lg:mt-24">
          {SERVICES.map((s, i) => {
            const isActive = activeService === i;
            return (
              <article
                key={s.title}
                id={s.id}
                className={cn(
                  "group reveal scroll-mt-24 gap-7 border-b border-line pb-10 pt-2 sm:grid sm:gap-8 sm:py-12 md:grid-cols-12 md:items-start md:gap-8 lg:gap-12 lg:py-16",
                  isActive ? "grid" : "hidden sm:grid",
                  isActive && hasSwitched && "in max-sm:animate-[fade-up_0.45s_var(--ease-lux)_both]",
                )}
                style={d(i * 0.08)}
              >
                <div className="min-w-0 md:col-span-5 lg:col-span-5">
                  <div className="relative aspect-[16/9] overflow-hidden border border-line/60 bg-black sm:aspect-[16/10]">
                    <img
                      src={s.img}
                      alt={s.alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center opacity-85 transition-all duration-[2200ms] ease-[var(--ease-lux)] group-hover:scale-[1.04] lg:opacity-75 lg:group-hover:opacity-85"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-black/25 to-black/40 transition-opacity duration-700 lg:from-charcoal/90 lg:via-black/30 lg:to-black/45"
                      aria-hidden
                    />
                    <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-champagne/0 transition-colors duration-700 group-hover:border-champagne/60" aria-hidden />
                    <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-champagne/0 transition-colors duration-700 group-hover:border-champagne/60" aria-hidden />
                    <span className="font-display tabular-nums absolute left-4 top-3 text-5xl italic text-champagne/90 sm:left-6 sm:top-4 sm:text-6xl lg:text-7xl">
                      {s.no}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 md:col-span-7 lg:col-span-7">
                  <div className="flex flex-col gap-3 border-b border-line pb-5 sm:gap-4 sm:pb-6 lg:pb-7">
                    <h3 className="font-display text-[1.85rem] text-ivory sm:text-4xl lg:text-[2.45rem] xl:text-5xl">{s.title}</h3>
                    <p className="max-w-2xl text-[0.95rem] leading-[1.75] text-ivory/85 sm:text-base sm:leading-[1.8] lg:text-[1.05rem] lg:leading-[1.85]">
                      {s.summary}
                    </p>
                    <p className="max-w-2xl text-[0.84rem] leading-[1.7] text-muted sm:text-sm sm:leading-[1.75]">{s.scope}</p>
                  </div>

                  <div className="mt-5 sm:mt-6">
                    <h4 className="eyebrow">Scope of Support</h4>
                    <ul className="mt-3.5 grid gap-x-6 sm:mt-4 sm:grid-cols-2 lg:gap-x-8">
                      {s.capabilities.map((c, k) => (
                        <li
                          key={c}
                          className="group/item flex items-baseline gap-3 border-b border-line/80 py-2.5 text-[0.86rem] text-ivory/90 transition-all duration-500 sm:gap-3.5 sm:py-3 sm:text-sm lg:hover:translate-x-1 lg:hover:text-champagne"
                        >
                          <span className="font-serif shrink-0 text-xs italic text-warm tabular-nums">0{k + 1}</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                    {"governanceNote" in s && s.governanceNote && (
                      <p className="mt-4 border-l-2 border-gold/45 pl-3.5 text-xs leading-relaxed text-ivory/75">
                        {s.governanceNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 sm:mt-8">
                    <a
                      href="#contact"
                      onClick={() => announceInterest(s.topic)}
                      className="link-line"
                    >
                      {s.cta}
                      <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
