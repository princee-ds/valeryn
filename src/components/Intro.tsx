import { useState } from "react";
import aboutBg from "../assets/about-nyc.webp";
import { Mark } from "./Logo";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const PILLARS = [
  {
    no: "01",
    title: "Structure",
    widthClass: "w-full sm:w-1/3",
    heightClass: "sm:h-[72%]",
    elevPct: "72%",
    beamDelay: "0s",
    caption: "Defined scope, standardized indexing, and clean binder architecture.",
  },
  {
    no: "02",
    title: "Clarity",
    widthClass: "w-full sm:w-1/3",
    heightClass: "sm:h-[88%]",
    elevPct: "88%",
    beamDelay: "1.4s",
    caption: "Transparent review trails, clear tickmarks, and open-item visibility.",
  },
  {
    no: "03",
    title: "Consistency",
    widthClass: "w-full sm:w-1/3",
    heightClass: "sm:h-[78%]",
    elevPct: "78%",
    beamDelay: "2.8s",
    caption: "Uniform execution aligned to your templates, engagement after engagement.",
  },
];

const BUILT_FOR = [
  { metric: "2–10", label: "Small CPA firms", note: "Lean teams seeking dependable support." },
  { metric: "11–50", label: "Mid-sized CPA firms", note: "Flexible capacity across multiple engagements." },
  { metric: "Solo", label: "Founder-led practices", note: "Sole practitioners and partner-led teams." },
];

const CONTROL_CHAIN = [
  { no: "01", title: "You define scope", note: "Methodology, deadlines & standards" },
  { no: "02", title: "We execute", note: "Workpapers, schedules & open items" },
  { no: "03", title: "You sign off", note: "Judgment & client ownership" },
];

const PARTNER_NEEDS = [
  { title: "Workload pressure", text: "Peak capacity without permanent overhead." },
  { title: "Review bottlenecks", text: "Clean binders & clear open-item logs." },
  { title: "Staffing flexibility", text: "Scale hours or scope to match deadlines." },
];

export default function Intro() {
  const [activePillar, setActivePillar] = useState(1);
  const current = PILLARS[activePillar];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-black py-12 sm:py-16 lg:py-24"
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
              "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.46) 48%, #000000 100%), linear-gradient(90deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.58) 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        {/* Compact audience strip */}
        <div className="io mb-10 border-y border-line/80 py-4 sm:mb-12 sm:py-5 lg:mb-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <span className="eyebrow shrink-0 text-gold">Built For</span>
            <div className="grid flex-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-8">
              {BUILT_FOR.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline gap-4 border-l border-champagne/25 pl-4"
                >
                  <span className="font-display w-16 shrink-0 text-2xl tabular-nums text-gold sm:w-auto sm:text-[1.75rem]">
                    {item.metric}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ivory">{item.label}</p>
                    <p className="text-xs leading-snug text-muted">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="io">
          <SectionLabel no="01" className="reveal">
            Who We Are
          </SectionLabel>
          <h2
            id="about-title"
            className="font-display mt-5 max-w-4xl text-[clamp(2.1rem,7vw,3.3rem)] text-ivory sm:mt-7 sm:text-[clamp(2.5rem,5vw,4.5rem)]"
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

        <div className="mt-8 grid gap-9 sm:mt-11 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Option A: Kinetic Architectural Pillars */}
          <div className="min-w-0 lg:col-span-5">
            <div className="reveal relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
              <div
                className="absolute -left-2.5 -top-2.5 h-full w-full border border-champagne/25 sm:-left-5 sm:-top-5 xl:-left-6 xl:-top-6"
                aria-hidden
              />
              <div className="io relative flex flex-col justify-between overflow-hidden border border-line bg-charcoal/95 p-5 sm:aspect-[4/5] sm:p-7 lg:p-6 xl:p-8">
                {/* subtle coordinate background grid */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(232,214,189,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,214,189,0.12) 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                  }}
                />

                {/* top subtle architectural header */}
                <div className="relative z-10 flex items-center justify-between border-b border-line pb-4">
                  <span className="text-[0.6rem] uppercase tracking-[0.26em] text-warm sm:text-[0.62rem] sm:tracking-[0.32em]">
                    Core Architecture
                  </span>
                  <span className="font-serif text-sm italic text-champagne">
                    {current.no} / 03
                  </span>
                </div>

                {/* 3 kinetic pillars + datum alignment rails (horizontal strata on narrow mobile, vertical pillars on sm+) */}
                <div className="relative z-10 my-6 flex flex-col gap-3 sm:my-auto sm:h-[62%] sm:flex-row sm:items-end sm:justify-center sm:gap-5 sm:px-1 lg:gap-3 lg:px-0 xl:gap-4 xl:px-2 2xl:gap-7 2xl:px-4">
                  {/* horizontal datum tie lines */}
                  {[28, 56, 82].map((pct, idx) => (
                    <div
                      key={pct}
                      aria-hidden
                      className="draw-x pointer-events-none absolute left-0 right-0 hidden h-px bg-champagne/15 sm:block"
                      style={{ bottom: `${pct}%`, ...d(0.2 + idx * 0.14) }}
                    />
                  ))}

                  {PILLARS.map((pillar, idx) => {
                    const isSelected = activePillar === idx;
                    return (
                      <button
                        key={pillar.no}
                        type="button"
                        onMouseEnter={() => setActivePillar(idx)}
                        onFocus={() => setActivePillar(idx)}
                        onClick={() => setActivePillar(idx)}
                        aria-pressed={isSelected}
                        className={cn(
                          "group relative flex min-h-[56px] flex-row items-center justify-between overflow-hidden border px-4 py-3 text-left transition-all duration-700 ease-[var(--ease-lux)] sm:min-h-0 sm:flex-col sm:items-stretch sm:justify-between sm:p-3 lg:p-2.5 xl:p-3 2xl:p-4",
                          pillar.widthClass,
                          pillar.heightClass,
                          isSelected
                            ? "border-champagne/65 bg-gradient-to-t from-champagne/[0.12] via-black/75 to-black/85"
                            : "border-line bg-black/70 hover:border-champagne/40",
                        )}
                      >
                        {/* vertical precision spine + traveling champagne pulse (desktop/tablet vertical columns) */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 overflow-hidden bg-champagne/10 sm:block"
                        >
                          <span
                            className="block h-16 w-full bg-gradient-to-b from-transparent via-champagne to-transparent"
                            style={{
                              animation: `pillar-beam 4.6s cubic-bezier(0.45,0,0.55,1) ${pillar.beamDelay} infinite`,
                            }}
                          />
                        </span>

                        {/* alignment node */}
                        <span className="relative z-10 flex items-center gap-3 sm:w-full sm:justify-between sm:gap-0">
                          <span
                            className={cn(
                              "font-serif text-sm italic transition-colors duration-500",
                              isSelected ? "text-champagne" : "text-warm/70",
                            )}
                          >
                            {pillar.no}
                          </span>
                          <span
                            className={cn(
                              "hidden h-1.5 w-1.5 rounded-full transition-all duration-500 sm:inline-block",
                              isSelected ? "scale-125 bg-champagne" : "bg-champagne/30",
                            )}
                          />
                        </span>

                        <span
                          className={cn(
                            "relative z-10 font-display text-xl tracking-tight transition-colors duration-500 sm:text-[1.1rem] lg:text-[0.95rem] xl:text-[1.05rem] 2xl:text-xl",
                            isSelected ? "text-ivory" : "text-ivory/65",
                          )}
                        >
                          {pillar.title}
                        </span>

                        <span
                          aria-hidden
                          className={cn(
                            "relative z-10 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-500 sm:hidden",
                            isSelected ? "scale-125 bg-champagne" : "bg-champagne/30",
                          )}
                        />

                        {/* uniform horizontal architectural elevation gauge on narrow mobile */}
                        <span
                          aria-hidden
                          className={cn(
                            "pointer-events-none absolute bottom-0 left-0 h-[2px] transition-all duration-700 ease-[var(--ease-lux)] sm:hidden",
                            isSelected ? "bg-champagne/80" : "bg-champagne/25",
                          )}
                          style={{ width: pillar.elevPct }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* active pillar explanation + VALERYN mark */}
                <div className="relative z-10 flex items-end justify-between gap-4 border-t border-line pt-4">
                  <div className="min-w-0">
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-champagne sm:text-[0.62rem] sm:tracking-[0.32em] xl:tracking-[0.35em]">
                      Structure &bull; Clarity &bull; Consistency
                    </p>
                    <p className="mt-2 min-h-[2.4rem] text-xs leading-relaxed text-muted">
                      {current.caption}
                    </p>
                  </div>
                  <Mark className="h-8 w-8 shrink-0 text-champagne/80" />
                </div>
              </div>
            </div>
          </div>

          {/* Crisp scannable positioning + control chain + partner needs */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6 lg:col-start-7">
            <div className="reveal" style={d(0.1)}>
              <p className="font-display text-[1.45rem] leading-[1.35] text-ivory sm:text-[1.75rem] xl:text-[2rem]">
                An <em className="text-champagne">extended offshore delivery partner</em> for U.S. CPA firms.
                We execute inside your systems — <span className="text-ivory/80">your clients remain yours.</span>
              </p>
            </div>

            {/* 3-step firm-stays-in-control chain */}
            <div className="reveal mt-7 border-t border-line pt-6 sm:mt-8 sm:pt-7" style={d(0.16)}>
              <p className="eyebrow mb-4 text-gold">One Team · Your Firm Stays in Control</p>
              <ol className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                {CONTROL_CHAIN.map((step) => (
                  <li key={step.no} className="border border-line/80 bg-charcoal/60 p-4">
                    <span className="font-serif text-xs italic text-gold tabular-nums">{step.no}</span>
                    <p className="mt-1 text-sm font-medium text-ivory">{step.title}</p>
                    <p className="mt-1 text-xs leading-snug text-muted">{step.note}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* 3 compact partner needs */}
            <div className="reveal mt-6 grid gap-4 border-t border-line/80 pt-5 sm:mt-7 sm:grid-cols-3 sm:gap-5" style={d(0.22)}>
              {PARTNER_NEEDS.map((need) => (
                <div key={need.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-champagne">{need.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{need.text}</p>
                </div>
              ))}
            </div>

            <div className="reveal mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5 sm:mt-7" style={d(0.28)}>
              <p className="text-xs leading-relaxed text-muted">
                <span className="font-semibold text-gold">Priority:</span> Not-for-profit &middot;{" "}
                <span className="text-ivory/80">EBP, Real Estate &amp; Privately Held</span>
              </p>
              <a href="#approach" className="link-line shrink-0">
                How we work
                <svg className="arrow" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
                  <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
