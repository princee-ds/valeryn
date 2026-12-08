import { SectionLabel, d } from "./ui";

const STEPS = [
  { no: "01", title: "Understand", text: "Understand the firm\u2019s requirements, workflows, and expectations." },
  { no: "02", title: "Align", text: "Establish responsibilities, delivery expectations, and communication." },
  { no: "03", title: "Execute", text: "Carry out defined work with consistency and attention to detail." },
  { no: "04", title: "Scale", text: "Support evolving workload and capacity requirements." },
];

export default function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-charcoal py-28 sm:py-36 lg:py-44" aria-labelledby="approach-title">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="io">
          <SectionLabel no="04" className="reveal">
            Our Approach
          </SectionLabel>
          <h2 id="approach-title" className="font-display mt-10 max-w-5xl text-[clamp(2.6rem,5.8vw,5.6rem)] text-ivory">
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
        <div className="io group/io relative mt-20 lg:mt-28">
          {/* horizontal rail */}
          <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line md:block" aria-hidden>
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

          <ol className="grid md:grid-cols-4 md:gap-8 lg:gap-12">
            {STEPS.map((s, i) => (
              <li key={s.no} className="group relative pb-14 pl-10 md:pb-0 md:pl-0 md:pt-14">
                {/* node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-champagne bg-charcoal md:top-0"
                >
                  <span
                    className="h-[5px] w-[5px] scale-0 rounded-full bg-champagne transition-transform duration-1000 ease-[var(--ease-lux)] group-[.in]/io:scale-100"
                    style={{ transitionDelay: `${0.5 + i * 0.45}s` }}
                  />
                </span>

                <div
                  className="translate-y-6 opacity-0 transition-all duration-[1200ms] ease-[var(--ease-lux)] group-[.in]/io:translate-y-0 group-[.in]/io:opacity-100"
                  style={{ transitionDelay: `${0.5 + i * 0.45}s` }}
                >
                  <div className="font-display text-[5.5rem] italic leading-none text-champagne/20 transition-colors duration-700 group-hover:text-champagne sm:text-[7rem]">
                    {s.no}
                  </div>
                  <h3 className="font-display mt-4 text-4xl text-ivory sm:text-5xl">{s.title}</h3>
                  <span className="mt-6 block h-px w-10 bg-warm transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-24" />
                  <p className="mt-6 max-w-[17rem] text-[0.95rem] leading-[1.85] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
