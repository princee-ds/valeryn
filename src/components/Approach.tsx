import { useState } from "react";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const STEPS = [
  { no: "01", title: "Scope", text: "Define service, engagement volume, timing, and responsibilities." },
  { no: "02", title: "Align", text: "Align software, templates, methodology, and review points." },
  { no: "03", title: "Execute", text: "Perform and document assigned work within your firm\u2019s workflow." },
  { no: "04", title: "Review", text: "Route completed work through agreed internal and CPA-firm review." },
  { no: "05", title: "Scale", text: "Refine the workflow and expand capacity as practice demand grows." },
];

export default function Approach() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const progressPct = activeStep === null ? 0 : ((activeStep + 1) / STEPS.length) * 100;

  return (
    <section id="approach" className="relative overflow-hidden bg-charcoal py-14 sm:py-24 lg:py-36 xl:py-44" aria-labelledby="approach-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io">
          <SectionLabel no="05" className="reveal">
            How We Work
          </SectionLabel>
          <h2 id="approach-title" className="font-display mt-6 max-w-5xl text-[clamp(2.1rem,7.5vw,3.4rem)] text-ivory sm:mt-10 sm:text-[clamp(2.6rem,5.8vw,5.6rem)]">
            <span className="mask-line" style={d(0.1)}>
              <span>Aligned to Your Process.</span>
            </span>
            <span className="mask-line" style={d(0.22)}>
              <span>
                Focused on <em className="champagne-text">Your Outcomes.</em>
              </span>
            </span>
          </h2>
        </div>

        {/* timeline */}
        <div
          className="io group/io relative mt-10 sm:mt-16 lg:mt-28"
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

          <ol className="grid md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-3 xl:grid-cols-5 xl:gap-8">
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
                    i === STEPS.length - 1 && "md:col-span-2 lg:col-span-1",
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
                      className={cn(
                        "mt-3.5 text-[0.92rem] leading-[1.75] text-muted sm:mt-6 sm:text-[0.95rem] sm:leading-[1.85]",
                        i === STEPS.length - 1 ? "max-w-[16rem] md:max-w-md xl:max-w-[16rem]" : "max-w-[16rem]",
                      )}
                    >
                      {s.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
