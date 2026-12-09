import { useEffect, useRef, useState } from "react";
import whyBg from "../assets/why-facade.jpg";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const POINTS = [
  {
    title: "Experienced Professionals",
    text: "Seasoned practitioners who understand the standards, rhythm and expectations of CPA firm work.",
  },
  {
    title: "Structured Delivery",
    text: "Defined responsibilities, clear checkpoints and documented handoffs on every piece of work.",
  },
  {
    title: "Scalable Capacity",
    text: "Support that grows and flexes with your workload — without disrupting the team you already have.",
  },
  {
    title: "Consistent Execution",
    text: "The same standard of quality and attention to detail, engagement after engagement.",
  },
  {
    title: "Collaborative Partnership",
    text: "Open communication and shared accountability — working as one team with yours.",
  },
  {
    title: "Workflow Alignment",
    text: "We adapt to your processes and expectations, rather than asking you to adapt to ours.",
  },
];

export default function Why() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="insights" className="relative isolate overflow-x-clip bg-black py-28 sm:py-36 lg:py-44" aria-labelledby="why-title">
      {/* crazy dark blended architectural glass backdrop + directional scrims */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={whyBg}
          alt=""
          loading="eager"
          decoding="async"
          data-parallax="36"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.42] will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 24% 48%, rgba(232,214,189,0.10), transparent 72%), linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.58) 46%, rgba(0,0,0,0.88) 88%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.42) 26%, rgba(0,0,0,0.48) 72%, #000000 100%)",
          }}
        />
      </div>

      {/* giant faint arc */}
      <svg
        aria-hidden
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -left-[28%] top-1/2 h-[120vh] w-[120vh] -translate-y-1/2 text-champagne opacity-[0.07] lg:-left-[14%]"
        style={{ animation: "slow-spin 180s linear infinite" }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="400" cy="400" r="390" strokeDasharray="620 400" />
          <circle cx="400" cy="400" r="300" strokeDasharray="300 500" />
          <circle cx="400" cy="400" r="210" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="io">
                <SectionLabel no="03" className="reveal">
                  Why VALERYN
                </SectionLabel>
                <h2 id="why-title" className="font-display mt-10 text-[clamp(2.6rem,5vw,5rem)] text-ivory">
                  <span className="mask-line" style={d(0.1)}>
                    <span>More Than Support.</span>
                  </span>
                  <span className="mask-line" style={d(0.22)}>
                    <span>
                      An <em className="champagne-text">Extension</em>
                    </span>
                  </span>
                  <span className="mask-line" style={d(0.34)}>
                    <span>of Your Team.</span>
                  </span>
                </h2>
              </div>

              <div className="mt-14 hidden items-end gap-8 lg:flex">
                <div className="font-display relative h-[9rem] w-[8rem] overflow-hidden text-[9rem] italic leading-none text-champagne" aria-hidden>
                  {POINTS.map((_, i) => (
                    <span
                      key={i}
                      className="absolute inset-0 transition-all duration-1000 ease-[var(--ease-lux)]"
                      style={{
                        opacity: active === i ? 1 : 0,
                        transform: `translateY(${active === i ? 0 : active > i ? -40 : 40}%)`,
                      }}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
                <div className="mb-3 flex flex-col gap-3" aria-hidden>
                  <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted">of six</span>
                  <div className="flex gap-1.5">
                    {POINTS.map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-px transition-all duration-700 ease-[var(--ease-lux)]",
                          active === i ? "w-10 bg-champagne" : "w-4 bg-champagne/30",
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7 lg:col-start-6">
            {POINTS.map((p, i) => (
              <li
                key={p.title}
                data-i={i}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                onMouseEnter={() => setActive(i)}
                className="reveal group relative border-t border-line py-9 last:border-b sm:py-12"
                style={d(0.05)}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-[-1px] h-px bg-champagne transition-all duration-1000 ease-[var(--ease-lux)]",
                    active === i ? "w-full" : "w-0",
                  )}
                />
                <div className="flex gap-6 sm:gap-10">
                  <span className="font-serif pt-3 text-sm italic text-warm sm:pt-4">0{i + 1}</span>
                  <div className="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:translate-x-2">
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.9rem,3.6vw,3.4rem)] transition-colors duration-700",
                        active === i ? "text-champagne" : "text-ivory/60",
                      )}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-4 max-w-lg text-[0.95rem] leading-[1.8] transition-all duration-700",
                        active === i ? "text-muted opacity-100" : "text-muted/60 opacity-70",
                      )}
                    >
                      {p.text}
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
