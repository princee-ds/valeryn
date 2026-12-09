import { SectionLabel, d } from "./ui";

const STEPS = [
  { no: "01", title: "Scope", text: "Define service, engagement volume, timing, and responsibilities." },
  { no: "02", title: "Align", text: "Align software, templates, methodology, and review points." },
  { no: "03", title: "Execute", text: "Perform and document assigned work within your firm\u2019s workflow." },
  { no: "04", title: "Review", text: "Route completed work through agreed internal and CPA-firm review." },
  { no: "05", title: "Scale", text: "Refine the workflow and expand capacity as practice demand grows." },
];

export default function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-charcoal py-20 sm:py-28 lg:py-36 xl:py-44" aria-labelledby="approach-title">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io">
          <SectionLabel no="05" className="reveal">
            How We Work
          </SectionLabel>
          <h2 id="approach-title" className="font-display mt-7 max-w-5xl text-[clamp(2.15rem,7.5vw,3.5rem)] text-ivory sm:mt-10 sm:text-[clamp(2.6rem,5.8vw,5.6rem)]">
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
        <div className="io group/io relative mt-14 sm:mt-20 lg:mt-28">
          {/* horizontal rail (desktop 5-col at xl+) */}
          <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line xl:block" aria-hidden>
            <div className="draw-x h-full w-full bg-champagne/70" style={d(0.2)} />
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
            {STEPS.map((s, i) => (
              <li
                key={s.no}
                className="group relative min-w-0 pb-12 pl-10 last:pb-0 md:border-t md:border-line md:pb-0 md:pl-0 md:pt-10 xl:border-t-0 xl:pt-14"
              >
                {/* node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-champagne bg-charcoal md:-top-[6px] xl:top-0"
                >
                  <span
                    className="h-[5px] w-[5px] scale-0 rounded-full bg-champagne transition-transform duration-1000 ease-[var(--ease-lux)] group-[.in]/io:scale-100"
                    style={{ transitionDelay: `${0.35 + i * 0.28}s` }}
                  />
                </span>

                <div
                  className="translate-y-6 opacity-0 transition-all duration-[1100ms] ease-[var(--ease-lux)] group-[.in]/io:translate-y-0 group-[.in]/io:opacity-100"
                  style={{ transitionDelay: `${0.35 + i * 0.28}s` }}
                >
                  <div className="font-display text-[4.25rem] italic leading-none text-champagne/20 transition-colors duration-700 group-hover:text-champagne sm:text-[5rem] xl:text-[5.5rem] 2xl:text-[6.25rem]">
                    {s.no}
                  </div>
                  <h3 className="font-display mt-3 text-3xl text-ivory sm:mt-4 sm:text-4xl xl:text-[2.35rem] 2xl:text-[2.75rem]">
                    {s.title}
                  </h3>
                  <span className="mt-5 block h-px w-10 bg-warm transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-20 sm:mt-6" />
                  <p className="mt-5 max-w-[16rem] text-[0.95rem] leading-[1.8] text-muted sm:mt-6 sm:leading-[1.85]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
