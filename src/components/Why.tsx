import { useEffect, useRef, useState } from "react";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const POINTS = [
  {
    title: "Reviewer-Ready Execution",
    text: "Work is prepared to your agreed format and review expectations.",
  },
  {
    title: "Your Methodology, Not Ours",
    text: "VALERYN aligns to your templates, software, instructions, and workflow.",
  },
  {
    title: "Experienced Execution",
    text: "Support extends beyond basic data entry into core engagement work.",
  },
  {
    title: "Flexible Capacity",
    text: "Start with a defined scope and scale support as your practice demand grows.",
  },
];

export default function Why() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-32% 0px -36% 0px" },
    );
    rows.current.forEach((row) => row && io.observe(row));
    return () => io.disconnect();
  }, []);

  return (
    <section id="insights" className="relative overflow-hidden bg-paper py-20 text-paper-ink sm:py-28 lg:py-36 xl:py-44" aria-labelledby="why-title">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-[-12rem] h-[30rem] w-[30rem] rounded-full border border-[#b9a88e]/30" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="grid gap-12 sm:gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="io">
                <SectionLabel no="04" tone="light" className="reveal">
                  Why VALERYN
                </SectionLabel>
                <h2 id="why-title" className="font-display mt-7 text-[clamp(2.35rem,7.4vw,3.9rem)] text-[#24211c] sm:mt-10 sm:text-[clamp(3rem,5vw,5.1rem)]">
                  A More <em className="text-[#94744f]">Connected</em> Way to Work.
                </h2>
                <p className="mt-6 max-w-md text-base leading-[1.85] text-paper-muted sm:mt-8 sm:text-lg">
                  A delivery partnership shaped around your firm's methods, expectations, and capacity needs.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4" aria-hidden>
                <span className="font-serif text-2xl italic text-[#94744f]">0{active + 1}</span>
                <span className="text-[0.62rem] uppercase tracking-[0.24em] text-[#766e62]">of 04</span>
                <div className="flex gap-1.5">
                  {POINTS.map((point, index) => (
                    <span
                      key={point.title}
                      className={cn(
                        "h-px transition-all duration-700 ease-[var(--ease-lux)]",
                        active === index ? "w-8 bg-[#94744f]" : "w-3 bg-[#c8bba8]",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ol className="min-w-0 lg:col-span-7 lg:col-start-6">
            {POINTS.map((point, index) => (
              <li
                key={point.title}
                data-i={index}
                ref={(element) => {
                  rows.current[index] = element;
                }}
                onMouseEnter={() => setActive(index)}
                className="reveal group relative border-t border-[#cfc5b6] py-7 last:border-b sm:py-10 lg:py-12"
                style={d(0.05 * index)}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-[-1px] h-px bg-[#94744f] transition-all duration-700 ease-[var(--ease-lux)]",
                    active === index ? "w-full" : "w-0",
                  )}
                />
                <div className="flex gap-5 sm:gap-8">
                  <span className="shrink-0 pt-2 font-serif text-sm italic text-[#94744f] sm:pt-3">0{index + 1}</span>
                  <div className="min-w-0 transition-transform duration-500 ease-[var(--ease-lux)] lg:group-hover:translate-x-1">
                    <h3 className={cn(
                      "font-display text-[clamp(1.8rem,5.2vw,2.8rem)] transition-colors duration-500 sm:text-[clamp(2.1rem,3.5vw,3.4rem)]",
                      active === index ? "text-[#94744f]" : "text-[#302c25]",
                    )}>
                      {point.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-[1.8] text-paper-muted sm:mt-4 sm:text-base">
                      {point.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
