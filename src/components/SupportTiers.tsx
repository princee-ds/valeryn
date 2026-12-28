import { Arrow, announceInterest, d } from "./ui";

const TIERS = [
  {
    eyebrow: "1–2 Years · Preparation",
    title: "Associate-level support",
    subtitle: "For defined tasks with clear instructions and established templates.",
    points: [
      "Audit workpaper roll-forward, indexing, and documentation",
      "Assigned testing, reconciliations, and supporting schedules",
      "Draft tax returns and basic accounting support",
      "Clear status updates and escalation of open items",
    ],
    fit: "Repeatable workstreams and routine preparation.",
  },
  {
    eyebrow: "3–4 Years · Execution + Handoff",
    title: "Senior-level support",
    subtitle: "For complex workstreams and a more complete handoff to your reviewers.",
    points: [
      "Audit file preparation from planning through completion",
      "Draft financial statements, disclosures, and tax returns",
      "Internal quality checks and coordination of review notes",
      "Organized files ready for the CPA firm’s review",
    ],
    fit: "Greater ownership of assigned delivery tasks.",
  },
];

const MODELS = [
  { label: "Dedicated FTE", note: "Ongoing capacity" },
  { label: "Hourly Support", note: "Variable workloads" },
  { label: "Project-Based", note: "Defined scope & deadline" },
];

export default function SupportTiers() {
  return (
    <section
      id="tiers"
      className="relative border-t border-line bg-[#0b0d0c] py-14 sm:py-20 lg:py-24"
      aria-labelledby="tiers-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
              <span className="h-px w-8 shrink-0 bg-gold/75 sm:w-10" />
              Experience Tiers
            </p>
            <h2
              id="tiers-title"
              className="font-display mt-5 text-[clamp(2rem,6.8vw,3.1rem)] text-ivory sm:mt-7 sm:text-[clamp(2.4rem,4.4vw,4rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>
                  The right level of <em className="champagne-text">expertise.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-[0.95rem] leading-relaxed text-muted sm:text-base lg:col-span-5 lg:justify-self-end"
            style={d(0.22)}
          >
            From routine preparation to partner-review-ready delivery, choose the experience level that fits your workload.
          </p>
        </div>

        <div className="io mt-8 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-7">
          {TIERS.map((tier, idx) => (
            <article
              key={tier.title}
              className="reveal flex flex-col justify-between border border-line bg-charcoal/70 p-5 transition-colors duration-500 sm:p-8 lg:p-10 lg:hover:border-champagne/40"
              style={d(0.08 * idx)}
            >
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-gold">
                  {tier.eyebrow}
                </p>
                <h3 className="font-display mt-3 text-[1.85rem] text-ivory sm:text-3xl lg:text-[2.3rem]">
                  {tier.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {tier.subtitle}
                </p>

                <ul className="mt-6 space-y-3 border-t border-line/80 pt-6">
                  {tier.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-ivory/88">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-gold/80 bg-gold/25"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-line/80 pt-4 text-xs leading-relaxed text-muted sm:text-[0.82rem]">
                <span className="font-semibold uppercase tracking-[0.14em] text-champagne">Best fit:</span>{" "}
                {tier.fit}
              </div>
            </article>
          ))}
        </div>

        {/* Flexible engagement options strip */}
        <div
          className="reveal mt-6 flex flex-col gap-5 border border-line bg-charcoal/45 px-5 py-5 sm:mt-8 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between"
          style={d(0.2)}
        >
          <p className="font-display text-xl text-ivory sm:text-2xl lg:shrink-0">
            Flexible engagement options
          </p>
          <div className="grid flex-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:max-w-2xl">
            {MODELS.map((m) => (
              <div key={m.label} className="border-l border-champagne/25 pl-4">
                <p className="text-sm font-medium text-ivory">{m.label}</p>
                <p className="mt-0.5 text-xs text-muted">{m.note}</p>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => announceInterest("Dedicated Capacity")}
            className="link-line shrink-0 self-start lg:self-auto"
          >
            Discuss capacity <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
