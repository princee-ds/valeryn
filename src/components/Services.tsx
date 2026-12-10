import auditImg from "../assets/audit.webp";
import reviewImg from "../assets/review.webp";
import taxImg from "../assets/tax.webp";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";

const SERVICES = [
  {
    id: "service-audit",
    no: "01",
    title: "Audit & Assurance",
    img: auditImg,
    alt: "A fountain pen resting on cream paper beside a black leather ledger",
    summary:
      "End-to-end audit support helping your engagement teams keep fieldwork progressing cleanly and workpapers organized for review.",
    scope:
      "Executed within your firm\u2019s audit methodology, templates, software, and documentation standards.",
    capabilities: [
      "End-to-end audit support",
      "Planning & PBC coordination",
      "Prior-year roll-forward",
      "Materiality & risk assessment",
      "Sample selection & analytical procedures",
      "Substantive testing & supporting schedules",
      "US GAAP financial statements",
      "Disclosure support & completion workpapers",
    ],
    cta: "Discuss Audit & Assurance",
    topic: "Audit & Assurance",
  },
  {
    id: "service-review",
    no: "02",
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
    title: "US Tax",
    img: taxImg,
    alt: "A brushed brass calculator, fountain pen, tabbed cream workpapers, and black leather dossier under a brass desk lamp",
    summary:
      "Dedicated federal tax preparation support structured around your firm\u2019s workpaper binders, tax platforms, and review points.",
    scope:
      "Federal return preparation support across individual, partnership, corporate, and tax-exempt filings.",
    capabilities: [
      "Federal tax preparation support",
      "Form 1040 — Individual returns",
      "Form 1065 — Partnership returns",
      "Form 1120 — C-Corporation returns",
      "Form 1120-S — S-Corporation returns",
      "Form 990 — Nonprofit & tax-exempt support",
    ],
    cta: "Discuss US Tax",
    topic: "US Tax",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal py-20 sm:py-28 lg:py-36 xl:py-44" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="02" className="reveal">
              Service Capabilities
            </SectionLabel>
            <h2 id="services-title" className="font-display mt-7 text-[clamp(2.15rem,7.8vw,3.6rem)] text-ivory sm:mt-10 sm:text-[clamp(2.7rem,6vw,5.8rem)]">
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
          <p className="reveal max-w-sm text-base leading-relaxed text-muted lg:col-span-3 lg:col-start-10 lg:justify-self-end" style={d(0.3)}>
            Three focused practice lines, delivered with the discipline your engagements demand.
          </p>
        </div>

        {/* quick-jump service index */}
        <nav
          aria-label="Service capabilities index"
          className="reveal mt-8 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3"
          style={d(0.35)}
        >
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-line bg-black/40 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ivory/80 transition-colors duration-400 hover:border-champagne/55 hover:text-champagne"
            >
              <span className="font-serif text-xs italic text-warm tabular-nums">{s.no}</span>
              {s.title}
            </a>
          ))}
        </nav>

        <div className="mt-10 border-t border-line sm:mt-12 lg:mt-16">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              id={s.id}
              className="group reveal grid scroll-mt-24 gap-8 border-b border-line py-10 sm:py-14 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16"
              style={d(i * 0.08)}
            >
              <div className="min-w-0 lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden border border-line/60 bg-black">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-75 transition-all duration-[2200ms] ease-[var(--ease-lux)] group-hover:scale-[1.04] group-hover:opacity-85"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-black/30 to-black/45 transition-opacity duration-700"
                    aria-hidden
                  />
                  <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-champagne/0 transition-colors duration-700 group-hover:border-champagne/60" aria-hidden />
                  <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-champagne/0 transition-colors duration-700 group-hover:border-champagne/60" aria-hidden />
                  <span className="font-display tabular-nums absolute left-4 top-3 text-5xl italic text-champagne/90 sm:left-6 sm:top-4 sm:text-7xl">
                    {s.no}
                  </span>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-col gap-4 border-b border-line pb-6 sm:pb-7">
                  <h3 className="font-display text-3xl text-ivory sm:text-4xl xl:text-5xl">{s.title}</h3>
                  <p className="max-w-2xl text-base leading-[1.8] text-ivory/85 sm:text-[1.05rem] sm:leading-[1.85]">
                    {s.summary}
                  </p>
                  <p className="max-w-2xl text-sm leading-[1.75] text-muted">{s.scope}</p>
                </div>

                <div className="mt-6">
                  <h4 className="eyebrow">Scope of Support</h4>
                  <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {s.capabilities.map((c, k) => (
                      <li
                        key={c}
                        className="group/item flex items-baseline gap-3.5 border-b border-line/80 py-3 text-sm text-ivory/90 transition-all duration-500 lg:hover:translate-x-1 lg:hover:text-champagne"
                      >
                        <span className="font-serif shrink-0 text-xs italic text-warm">0{k + 1}</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 sm:mt-8">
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
          ))}
        </div>
      </div>
    </section>
  );
}
