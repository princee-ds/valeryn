import auditImg from "../assets/audit.jpg";
import reviewImg from "../assets/review.jpg";
import taxImg from "../assets/tax.jpg";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";

const SERVICES = [
  {
    no: "01",
    title: "Audit & Assurance",
    img: auditImg,
    alt: "A fountain pen resting on cream paper beside a black leather ledger",
    summary: "End-to-end audit support across planning, fieldwork, documentation, and completion.",
    scope: "Executed within your firm's audit methodology, templates, software, and documentation standards.",
    capabilities: [
      "Planning & PBC",
      "Prior-year roll-forward",
      "Materiality & risk assessment",
      "Sample selection & analytical procedures",
      "Substantive testing",
      "US GAAP financial statements",
      "Disclosure support",
      "Completion workpapers",
    ],
    cta: "Discuss Audit & Assurance",
    topic: "Audit & Assurance",
  },
  {
    no: "02",
    title: "Review & Compilation",
    img: reviewImg,
    alt: "A desk lamp and magnifying glass over paper beside a laptop in a dark, refined workspace",
    summary: "Engagement and preparation support across review and compilation workflows.",
    scope: "Prepared against your firm's templates, checklists, and review expectations from planning through completion.",
    capabilities: [
      "Engagement planning",
      "Prior-year roll-forward",
      "Analytical procedures",
      "Documentation",
      "Financial statement preparation",
      "Supporting schedules",
      "Completion support",
    ],
    cta: "Discuss Review & Compilation",
    topic: "Review & Compilation",
  },
  {
    no: "03",
    title: "US Tax",
    img: taxImg,
    alt: "A brushed brass calculator, fountain pen, tabbed cream workpapers, and black leather dossier under a brass desk lamp",
    summary: "Federal tax preparation support structured around your firm's workpapers and review points.",
    scope: "Support across individual, partnership, corporate, nonprofit, and tax-exempt filings.",
    capabilities: [
      "Form 1040 — Individual",
      "Form 1065 — Partnership",
      "Form 1120 — C-Corporation",
      "Form 1120-S — S-Corporation",
      "Form 990 — Nonprofit and tax-exempt",
    ],
    cta: "Discuss US Tax",
    topic: "US Tax",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-paper-strong py-20 text-paper-ink sm:py-28 lg:py-36 xl:py-44" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="02" tone="light" className="reveal">
              Service Capabilities
            </SectionLabel>
            <h2 id="services-title" className="font-display mt-7 text-[clamp(2.35rem,7.5vw,3.9rem)] text-[#24211c] sm:mt-10 sm:text-[clamp(3rem,6vw,5.6rem)]">
              <span className="mask-line" style={d(0.1)}>
                <span>Expertise That Extends</span>
              </span>
              <span className="mask-line" style={d(0.22)}>
                <span><em className="text-[#94744f]">Your Capacity.</em></span>
              </span>
            </h2>
          </div>
          <p className="reveal max-w-sm text-base leading-[1.8] text-paper-muted lg:col-span-3 lg:col-start-10 lg:justify-self-end" style={d(0.3)}>
            Three focused practice lines for U.S. CPA firms, with defined engagement support shaped around your workflow.
          </p>
        </div>

        <div className="mt-12 border-t border-[#d0c7ba] sm:mt-16 lg:mt-20">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="group reveal grid gap-7 border-b border-[#d0c7ba] py-9 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-14"
              style={d(i * 0.08)}
            >
              <div className="min-w-0 lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#24211c]">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-85 transition-transform duration-[1600ms] ease-[var(--ease-lux)] group-hover:scale-[1.035]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                  <span className="font-display absolute left-4 top-3 text-5xl italic text-[#f3e9d9] sm:left-6 sm:top-4 sm:text-7xl">
                    {s.no}
                  </span>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-col gap-3 border-b border-[#d0c7ba] pb-5 sm:pb-6">
                  <h3 className="font-display text-3xl text-[#24211c] sm:text-4xl xl:text-5xl">{s.title}</h3>
                  <p className="max-w-2xl text-base leading-[1.8] text-[#454138] sm:text-[1.05rem] sm:leading-[1.85]">
                    {s.summary}
                  </p>
                  <p className="max-w-2xl text-sm leading-[1.75] text-paper-muted">{s.scope}</p>
                </div>

                <div className="mt-5">
                  <h4 className="eyebrow text-[#806b50]">Scope of Support</h4>
                  <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                    {s.capabilities.map((capability, index) => (
                      <li
                        key={capability}
                        className="group/item flex items-baseline gap-3 border-b border-[#d8d0c4] py-2.5 text-sm text-[#454138] transition-colors duration-300"
                      >
                        <span className="font-serif shrink-0 text-xs italic text-[#94744f]">0{index + 1}</span>
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 sm:mt-7">
                  <a href="#contact" onClick={() => announceInterest(s.topic)} className="link-line link-line-paper">
                    {s.cta} <Arrow />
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
