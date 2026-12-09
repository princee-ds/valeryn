import { SectionLabel, d } from "./ui";

const EXPERIENCE_AREAS = [
  {
    no: "01",
    title: "Not-for-Profit Organizations",
    focus: "Audit & Form 990 Support",
    detail:
      "Experience supporting nonprofit audit engagements, functional expense schedules, net asset classifications, and Form 990 preparation.",
  },
  {
    no: "02",
    title: "Employee Benefit Plans",
    focus: "Including 401(k) Plan Audits",
    detail:
      "Familiarity with participant testing, contributions, distributions, investment schedules, and benefit plan documentation workflows.",
  },
  {
    no: "03",
    title: "Real Estate Management",
    focus: "Audit Support Across Key Cycles",
    detail:
      "Support across property-level revenue, lease schedules, operating expenses, debt covenants, and supporting workpaper schedules.",
  },
  {
    no: "04",
    title: "Closely Held & Commercial Entities",
    focus: "Privately Held Business Audits",
    detail:
      "Structured execution across core balance sheet and income statement cycles for middle-market and privately held organizations.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-line bg-black py-20 sm:py-28 lg:py-32 xl:py-36"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="03" className="reveal">
              Engagement Experience
            </SectionLabel>
            <h2
              id="experience-title"
              className="font-display mt-7 text-[clamp(2.15rem,7.6vw,3.5rem)] text-ivory sm:mt-10 sm:text-[clamp(2.6rem,5.4vw,5.2rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>Documented Practice</span>
              </span>
              <span className="mask-line" style={d(0.22)}>
                <span>
                  <em className="champagne-text">Experience.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-base leading-relaxed text-muted lg:col-span-4 lg:justify-self-end"
            style={d(0.3)}
          >
            Core engagement categories supported by our team within CPA-firm review structures.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {EXPERIENCE_AREAS.map((area, i) => (
            <article
              key={area.title}
              className="reveal flex min-w-0 flex-col justify-between border border-line bg-charcoal/65 p-6 transition-colors duration-500 sm:p-7 lg:hover:border-champagne/45"
              style={d(0.08 * i)}
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-serif text-lg italic text-champagne">{area.no}</span>
                  <span className="text-[0.62rem] uppercase tracking-[0.22em] text-warm">
                    Practice Area
                  </span>
                </div>
                <h3 className="font-display mt-6 text-2xl leading-[1.15] text-ivory sm:text-[1.75rem]">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.2em] text-champagne/90">
                  {area.focus}
                </p>
              </div>
              <p className="mt-5 border-t border-line/70 pt-5 text-sm leading-[1.8] text-muted">
                {area.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
