import aboutBg from "../assets/about-nyc.webp";
import { Arrow, SectionLabel, d } from "./ui";

const FIRM_PROFILES = [
  { metric: "Solo", label: "Founder-Led Practices" },
  { metric: "2–10", label: "Small CPA Firms" },
  { metric: "11–50", label: "Mid-Sized CPA Firms" },
];

const CONTROL_CHAIN = [
  { no: "01", title: "You define scope", note: "Methodology, deadlines & review standards." },
  { no: "02", title: "We execute", note: "Prepared workpapers, schedules & open items." },
  { no: "03", title: "You sign off", note: "Professional judgment & client ownership." },
];

const PARTNER_NEEDS = [
  "Workload pressure",
  "Review bottlenecks",
  "Staffing flexibility",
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

        {/* Compact single-line Partner Needs + Practices We Support bar */}
        <div className="io mt-8 space-y-6 border-t border-line/80 pt-6 sm:mt-10 sm:pt-7">
          <div className="reveal flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted sm:gap-x-4 sm:text-[0.82rem]">
            <span className="eyebrow mr-1 text-gold">Built to Resolve</span>
            {PARTNER_NEEDS.map((need, idx) => (
              <span key={need} className="inline-flex items-center gap-3 text-ivory/82 sm:gap-4">
                {idx > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-gold/60" />}
                <span>{need}</span>
              </span>
            ))}
          </div>

          <div className="reveal flex flex-col gap-4 border-t border-line/65 pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10" style={d(0.08)}>
            <span className="eyebrow shrink-0 text-warm">Practices We Support</span>
            <ul className="grid flex-1 gap-3.5 sm:grid-cols-3 sm:gap-6 lg:max-w-4xl lg:gap-10">
              {FIRM_PROFILES.map((item) => (
                <li
                  key={item.label}
                  className="flex items-baseline gap-3 sm:justify-start lg:justify-end"
                >
                  <span className="font-display lining-nums tabular-nums w-16 shrink-0 text-[1.85rem] leading-none text-champagne sm:w-auto sm:text-[2.15rem]">
                    {item.metric}
                  </span>
                  <span className="text-sm font-medium text-ivory/88">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
