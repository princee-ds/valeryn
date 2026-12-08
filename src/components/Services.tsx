import auditImg from "../assets/audit.jpg";
import reviewImg from "../assets/review.jpg";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";

const SERVICES = [
  {
    no: "01",
    title: "Audit & Assurance",
    img: auditImg,
    alt: "A fountain pen resting on cream paper beside a black leather ledger",
    summary:
      "Dedicated support for audit and assurance engagements, helping your team keep fieldwork moving and documentation in order.",
    scope:
      "Defined areas of engagement work, performed to your firm\u2019s methodology, templates and review standards — and returned ready for your team\u2019s review.",
    capabilities: [
      "Engagement workpaper preparation",
      "Testing and fieldwork support",
      "Supporting schedules and documentation",
      "Tie-outs and cross-referencing",
      "Open-item tracking and status updates",
    ],
    cta: "Discuss Audit & Assurance",
    topic: "Audit & Assurance",
  },
  {
    no: "02",
    title: "Review Services",
    img: reviewImg,
    alt: "A desk lamp and magnifying glass over paper beside a laptop in a dark, refined workspace",
    summary:
      "A structured second look at completed work, so your reviewers can focus their time where professional judgment matters most.",
    scope:
      "Defined work product reviewed against your firm\u2019s requirements, with clear, documented feedback and follow-through to resolution.",
    capabilities: [
      "Workpaper and documentation review",
      "Completeness and consistency checks",
      "Tie-out and cross-reference verification",
      "Review-note preparation and follow-up",
      "Quality checks aligned to firm standards",
    ],
    cta: "Discuss Review Services",
    topic: "Review Services",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal py-28 sm:py-36 lg:py-44" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="io grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel no="02" className="reveal">
              Our Services
            </SectionLabel>
            <h2 id="services-title" className="font-display mt-10 text-[clamp(2.7rem,6vw,5.8rem)] text-ivory">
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
            Two focused capabilities, delivered with the discipline your engagements demand.
          </p>
        </div>

        <div className="mt-16 grid border-t border-line lg:mt-24 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className={`group reveal relative flex flex-col py-12 lg:py-16 ${
                i === 0 ? "lg:border-r lg:border-line lg:pr-14" : "border-t border-line lg:border-t-0 lg:pl-14"
              }`}
              style={d(i * 0.15)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-75 transition-all duration-[2200ms] ease-[var(--ease-lux)] group-hover:scale-[1.05] group-hover:opacity-85"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-black/30 to-black/45 transition-opacity duration-700"
                  aria-hidden
                />
                <span className="font-display absolute left-6 top-4 text-6xl italic text-champagne/90 sm:text-7xl">{s.no}</span>
              </div>

              <h3 className="font-display mt-10 text-4xl text-ivory sm:text-5xl">{s.title}</h3>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-muted sm:text-[1.05rem]">{s.summary}</p>

              <div className="mt-10 grid gap-10 border-t border-line pt-8 sm:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <h4 className="eyebrow">Scope of support</h4>
                  <p className="mt-4 text-sm leading-[1.85] text-ivory/80">{s.scope}</p>
                </div>
                <div>
                  <h4 className="eyebrow">Key capabilities</h4>
                  <ul className="mt-4">
                    {s.capabilities.map((c, k) => (
                      <li
                        key={c}
                        className="group/item flex items-baseline gap-4 border-b border-line py-3 text-sm text-ivory/90 transition-all duration-500 hover:translate-x-1.5 hover:text-champagne"
                      >
                        <span className="font-serif text-xs italic text-warm">0{k + 1}</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="#contact"
                  onClick={() => announceInterest(s.topic)}
                  className="link-line"
                >
                  {s.cta}
                  <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
