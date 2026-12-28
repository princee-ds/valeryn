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

const PARTNER_NEEDS = [
  {
    no: "01",
    title: "Workload pressure",
    text: "Handle peak-season execution without adding unnecessary permanent overhead.",
  },
  {
    no: "02",
    title: "Review bottlenecks",
    text: "Receive organized workpapers, clear open-item logs, and consistent handoffs.",
  },
  {
    no: "03",
    title: "Staffing flexibility",
    text: "Adjust hours or project scope to match deadlines and engagement complexity.",
  },
];

const INTEGRATION_PILLARS = [
  { label: "Methodology", detail: "Performed to your technical approach and audit or tax programs." },
  { label: "Software & Systems", detail: "Executed directly inside your firm’s existing technology stack." },
  { label: "Templates", detail: "Structured to match your standardized binders and schedules." },
  { label: "Instructions", detail: "Guided by your engagement scope, checklists, and conventions." },
  { label: "Review Process", detail: "Documented and routed cleanly for partner and manager review." },
];

export default function Intro() {
  const [activePillar, setActivePillar] = useState(1);
  const current = PILLARS[activePillar];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-black py-14 sm:py-24 lg:py-36 xl:py-48"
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
        {/* PDF Page 1: subtle hairline band introducing firm profiles VALERYN serves */}
        <div className="io mb-12 border-y border-line/80 py-6 sm:mb-16 sm:py-7 lg:mb-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <span className="eyebrow shrink-0 text-gold">Who We Are Built For</span>
            <div className="grid flex-1 gap-5 sm:grid-cols-3 sm:gap-6 lg:gap-8">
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
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="io">
          <SectionLabel no="01" className="reveal">
            About VALERYN
          </SectionLabel>
          <h2
            id="about-title"
            className="font-display mt-7 max-w-5xl text-[clamp(2.15rem,7.8vw,3.6rem)] text-ivory sm:mt-10 sm:text-[clamp(2.7rem,6.2vw,6rem)]"
          >
            <span className="mask-line" style={d(0.1)}>
              <span>Built Around the Way</span>
            </span>
            <span className="mask-line" style={d(0.22)}>
              <span>
                <em className="champagne-text">CPA Firms</em> Work.
              </span>
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:mt-20 lg:grid-cols-12 lg:gap-10 xl:mt-24">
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

          {/* copy */}
          <div className="flex min-w-0 flex-col justify-end lg:col-span-6 lg:col-start-7 lg:pb-6">
            <div className="reveal" style={d(0.1)}>
              <p className="font-display text-[1.45rem] leading-[1.35] text-ivory sm:text-2xl lg:text-[1.75rem] xl:text-[2rem]">
                VALERYN operates as an{" "}
                <em className="text-champagne">extended delivery partner</em> for U.S. CPA firms — executing
                defined audit, accounting, and tax work so partners and managers can focus on review, judgment,
                and client relationships.
              </p>
              <p className="mt-4 border-l-2 border-gold/55 pl-4 text-sm leading-relaxed text-ivory/80">
                <strong className="font-medium text-ivory">Our core role: Execution support.</strong> We prepare
                assigned work; your firm directs the approach, reviews the file, and owns all final decisions.{" "}
                <span className="italic text-champagne">Your clients remain your clients.</span>
              </p>
            </div>
            <div className="reveal mt-7 border-t border-line pt-6 sm:mt-10 sm:pt-8" style={d(0.2)}>
              <p className="eyebrow mb-4">Aligned Inside Your Existing Firm Environment</p>
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 sm:gap-y-4">
                {INTEGRATION_PILLARS.map((item) => (
                  <div key={item.label} className="border-b border-line/70 pb-2.5 last:sm:col-span-2 sm:pb-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="reveal mt-8 sm:mt-10" style={d(0.3)}>
              <a href="#approach" className="link-line">
                See how we work
                <svg className="arrow" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
                  <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* PDF Page 2: Partner Needs + Primary Focus summary */}
        <div className="io mt-12 border-t border-line pt-8 sm:mt-16 sm:pt-10 lg:mt-20">
          <div className="grid gap-5 sm:grid-cols-3 sm:gap-6 lg:gap-8">
            {PARTNER_NEEDS.map((need, idx) => (
              <div
                key={need.no}
                className="reveal border border-line/80 bg-charcoal/55 p-5 transition-colors duration-500 sm:p-6 lg:hover:border-champagne/40"
                style={d(0.08 * idx)}
              >
                <span className="font-serif text-sm italic text-gold tabular-nums">{need.no}</span>
                <h3 className="font-display mt-2 text-xl text-ivory sm:text-2xl">{need.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{need.text}</p>
              </div>
            ))}
          </div>
          <p className="reveal mt-5 border border-line/70 bg-charcoal/40 px-4 py-3.5 text-sm leading-relaxed text-muted sm:px-6" style={d(0.24)}>
            <span className="font-semibold text-gold">Our focus:</span> Audit, review &amp; compilation, U.S. tax
            preparation, and accounting support.{" "}
            <span className="text-ivory/80">
              Not-for-profit expertise is a priority; EBP, real estate, and privately held engagements are
              additional scope areas.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
