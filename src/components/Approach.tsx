import { useState } from "react";
import { Arrow, SectionLabel, announceInterest, d } from "./ui";
import { cn } from "../utils/cn";

const STEPS = [
  {
    no: "01",
    title: "Discovery call",
    text: "A Zoom discussion about services, workload, timelines, and your preferred software.",
  },
  {
    no: "02",
    title: "Tailored proposal",
    text: "We suggest the experience level, FTE, hourly, or project model, and corresponding pricing.",
  },
  {
    no: "03",
    title: "Agreement & onboarding",
    text: "We agree scope, sign the contract, set up approved access, and align on review procedures.",
  },
  {
    no: "04",
    title: "Delivery & billing",
    text: "Assigned work, regular updates, review feedback, and monthly invoicing under agreed terms.",
  },
];

export default function Approach() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const progressPct = activeStep === null ? 0 : ((activeStep + 1) / STEPS.length) * 100;

  return (
    <section id="approach" className="relative overflow-hidden border-t border-line bg-charcoal py-12 sm:py-16 lg:py-22" aria-labelledby="approach-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="04" className="reveal">
              How We Work
            </SectionLabel>
            <h2 id="approach-title" className="font-display mt-5 max-w-4xl text-[clamp(2rem,7vw,3.3rem)] text-ivory sm:mt-6 sm:text-[clamp(2.5rem,4.8vw,4.3rem)]">
              <span className="mask-line" style={d(0.1)}>
                <span>
                  Getting started is <em className="champagne-text">simple.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="reveal max-w-sm text-[0.92rem] leading-relaxed text-muted sm:text-[0.95rem] lg:col-span-4 lg:justify-self-end" style={d(0.2)}>
            One discussion, a clearly defined scope, and onboarding built around your firm.
          </p>
        </div>

        {/* timeline */}
        <div
          className="io group/io relative mt-8 sm:mt-12 lg:mt-14"
          onMouseLeave={() => setActiveStep(null)}
        >
          {/* horizontal rail (desktop 5-col at xl+) */}
          <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line xl:block" aria-hidden>
            <div className="draw-x h-full w-full bg-champagne/40" style={d(0.2)} />
            {/* interactive stage progress fill */}
            <div
              className="absolute inset-y-0 left-0 bg-champagne transition-all duration-700 ease-[var(--ease-lux)]"
              style={{ width: `${progressPct}%` }}
            />
            <span
              className="absolute top-[-1px] h-[3px] w-24"
              style={{
                background: "linear-gradient(90deg, transparent, #f5f0e8, transparent)",
                animation: "runner 7s cubic-bezier(.65,0,.35,1) 2.4s infinite",
              }}
            />
          </div>
          {/* vertical rail (mobile) */}
          <div className="absolute bottom-0 left-[5px] top-0 w-px bg-line md:hidden" aria-hidden>
            <div className="draw-y h-full w-full bg-champagne/70" style={d(0.2)} />
          </div>

          <ol className="grid md:grid-cols-2 md:gap-x-10 md:gap-y-12 xl:grid-cols-4 xl:gap-8">
            {STEPS.map((s, i) => {
              const isHighlighted = activeStep !== null && i <= activeStep;
              const isFocused = activeStep === i;
              return (
                <li
                  key={s.no}
                  onMouseEnter={() => setActiveStep(i)}
                  onClick={() => setActiveStep(i)}
                  className={cn(
                    "group relative min-w-0 pb-7 pl-8 last:pb-0 md:border-t md:border-line md:pb-0 md:pl-0 md:pt-9 xl:border-t-0 xl:pt-14",
                  )}
                >
                  {/* node */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-1.5 flex h-[11px] w-[11px] items-center justify-center rounded-full border bg-charcoal transition-colors duration-500 md:-top-[6px] xl:top-0",
                      isHighlighted ? "border-champagne" : "border-champagne/60",
                    )}
                  >
                    <span
                      className={cn(
                        "h-[5px] w-[5px] scale-0 rounded-full bg-champagne transition-transform duration-1000 ease-[var(--ease-lux)] group-[.in]/io:scale-100",
                        isFocused && "scale-125",
                      )}
                      style={{ transitionDelay: `${0.35 + i * 0.28}s` }}
                    />
                  </span>

                  <div
                    className="translate-y-6 opacity-0 transition-all duration-[1100ms] ease-[var(--ease-lux)] group-[.in]/io:translate-y-0 group-[.in]/io:opacity-100"
                    style={{ transitionDelay: `${0.35 + i * 0.28}s` }}
                  >
                    <div
                      className={cn(
                        "font-display tabular-nums text-[3.1rem] italic leading-none transition-colors duration-500 sm:text-[4.5rem] xl:text-[5.5rem] 2xl:text-[6.25rem]",
                        isFocused ? "text-champagne" : isHighlighted ? "text-champagne/55" : "text-champagne/20 group-hover:text-champagne",
                      )}
                    >
                      {s.no}
                    </div>
                    <h3 className="font-display mt-2.5 text-[1.75rem] text-ivory sm:mt-4 sm:text-4xl xl:text-[2.35rem] 2xl:text-[2.75rem]">
                      {s.title}
                    </h3>
                    <span
                      className={cn(
                        "mt-3.5 block h-px bg-warm transition-all duration-700 ease-[var(--ease-lux)] sm:mt-6",
                        isFocused ? "w-20 bg-champagne" : "w-10 group-hover:w-20",
                      )}
                    />
                    <p
                      className="mt-3.5 max-w-[19rem] text-[0.92rem] leading-[1.75] text-muted sm:mt-6 sm:text-[0.95rem] sm:leading-[1.85]"
                    >
                      {s.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* PDF Page 7: focused starting scope CTA banner harmonized to dark champagne theme */}
        <div
          className="reveal mt-10 flex flex-col gap-5 border border-gold/30 bg-gradient-to-r from-[#191611] via-[#151715] to-[#121514] p-5 sm:mt-12 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-7"
          style={d(0.18)}
        >
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow text-gold">Let&rsquo;s Talk About Your Capacity Needs</p>
            <h3 className="font-display mt-2.5 text-[1.75rem] leading-[1.12] text-ivory sm:text-3xl lg:text-[2.35rem]">
              Explore a focused <em className="champagne-text">starting scope.</em>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              Start with one clearly scoped workstream. We align on timing, deliverables, and review before work begins.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
            <a
              href="#contact"
              onClick={() => announceInterest("Dedicated Capacity")}
              className="btn-primary w-full justify-center sm:w-auto"
            >
              Book an Introductory Call <Arrow />
            </a>
            <p className="text-xs text-muted">No client records needed to inquire.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
