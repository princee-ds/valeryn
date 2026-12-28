import aboutBg from "../assets/about-nyc.webp";
import { Arrow, SectionLabel, d } from "./ui";

const FIRM_PROFILES = [
  { metric: "Solo", label: "Founder-Led Practices", note: "Sole practitioners & partner-led teams." },
  { metric: "2–10", label: "Small CPA Firms", note: "Lean teams seeking dependable support." },
  { metric: "11–50", label: "Mid-Sized CPA Firms", note: "Flexible capacity across engagements." },
];

const CONTROL_CHAIN = [
  { no: "01", title: "You define scope", note: "Methodology, deadlines & review standards." },
  { no: "02", title: "We execute", note: "Prepared workpapers, schedules & open items." },
  { no: "03", title: "You sign off", note: "Professional judgment & client ownership." },
];

const PARTNER_NEEDS = [
  { title: "Workload pressure", text: "Peak capacity without adding permanent overhead." },
  { title: "Review bottlenecks", text: "Clean binders, tie-outs & clear open-item logs." },
  { title: "Staffing flexibility", text: "Scale hours or scope to match engagement deadlines." },
];

export default function Intro() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-black py-14 sm:py-20 lg:py-24"
      aria-labelledby="about-title"
    >
      {/* atmospheric skyline backdrop + directional gradient scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={aboutBg}
          alt=""
          loading="lazy"
          decoding="async"
          data-parallax="32"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.34] will-change-transform lg:opacity-[0.26]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 48%, #000000 100%), linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.34) 55%, rgba(0,0,0,0.62) 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        {/* Main Who We Are editorial header (balanced 2-column lockup, no diagram) */}
        <div className="io grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <SectionLabel no="01" className="reveal">
              Who We Are
            </SectionLabel>
            <h2
              id="about-title"
              className="font-display mt-5 max-w-3xl text-[clamp(2.1rem,7vw,3.3rem)] text-ivory sm:mt-7 sm:text-[clamp(2.6rem,4.9vw,4.5rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>Built Around the Way</span>
              </span>
              <span className="mask-line" style={d(0.2)}>
                <span>
                  <em className="champagne-text">CPA Firms</em> Actually Operate.
                </span>
              </span>
            </h2>
          </div>

          <div className="reveal min-w-0 lg:col-span-5 lg:pb-1" style={d(0.18)}>
            <p className="font-display text-[1.3rem] leading-[1.4] text-ivory sm:text-[1.5rem] lg:text-[1.55rem]">
              An <em className="text-champagne">extended offshore delivery partner</em> for U.S. CPA firms. We
              execute inside your systems &mdash;{" "}
              <span className="text-ivory/80">your clients remain yours.</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-4">
              <p className="text-xs leading-relaxed text-muted">
                <span className="font-semibold text-gold">Priority:</span> Not-for-profit &middot;{" "}
                <span className="text-ivory/80">EBP, Real Estate &amp; Privately Held</span>
              </p>
              <a href="#approach" className="link-line shrink-0">
                How we work <Arrow />
              </a>
            </div>
          </div>
        </div>

        {/* Full-width 3-column firm-stays-in-control workflow */}
        <div className="io mt-10 sm:mt-12 lg:mt-14">
          <p className="eyebrow reveal mb-4 text-gold">One Team &middot; Your Firm Stays in Control</p>
          <ol className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {CONTROL_CHAIN.map((step, i) => (
              <li
                key={step.no}
                className="reveal relative border border-line/85 bg-charcoal/55 p-5 transition-colors duration-500 sm:p-6 lg:p-7 lg:hover:border-champagne/45"
                style={d(0.08 * i)}
              >
                <span className="font-serif text-sm italic text-gold tabular-nums">{step.no}</span>
                <h3 className="font-display mt-2 text-2xl text-ivory sm:text-[1.75rem]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Partner needs — airy open editorial hairline columns */}
        <div className="io mt-9 grid gap-6 border-t border-line/75 pt-7 sm:mt-11 sm:grid-cols-3 sm:gap-8 sm:pt-8">
          {PARTNER_NEEDS.map((need, i) => (
            <div key={need.title} className="reveal" style={d(0.06 * i)}>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-champagne">
                {need.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{need.text}</p>
            </div>
          ))}
        </div>

        {/* Redesigned open editorial Who We Serve metrics (clean lining numerals + hairline rules) */}
        <div className="io mt-11 border-t border-line pt-8 sm:mt-14 sm:pt-10">
          <p className="eyebrow reveal mb-6 text-gold">Practices We Support</p>
          <div className="grid gap-7 sm:grid-cols-3 sm:gap-8 lg:gap-12">
            {FIRM_PROFILES.map((item, i) => (
              <div key={item.label} className="reveal group" style={d(0.08 * i)}>
                <div className="font-display lining-nums tabular-nums text-[2.4rem] leading-none text-champagne sm:text-[2.9rem] lg:text-[3.2rem]">
                  {item.metric}
                </div>
                <div className="relative mt-4 h-px w-full bg-line/80">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-10 bg-gold/80 transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-20"
                  />
                </div>
                <p className="mt-4 text-sm font-medium text-ivory sm:text-[0.95rem]">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[0.82rem]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
