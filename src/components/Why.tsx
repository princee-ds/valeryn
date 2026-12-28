import { useEffect, useRef, useState } from "react";
import whyBg from "../assets/why-facade.webp";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const POINTS = [
  {
    title: "CA-Led Audit Knowledge",
    text: "A founder who understands engagement cycles, workpaper standards, and the day-to-day pressures of small and mid-sized CPA practices.",
  },
  {
    title: "Internal Quality Checks",
    text: "Defined workpaper standards, open-item tracking, and internal review feedback completed before submission to your firm.",
  },
  {
    title: "Confidentiality & Controlled Access",
    text: "Employee confidentiality agreements, approved systems, and documented IT security procedures keeping client information protected.",
  },
  {
    title: "Working in Your Workflow",
    text: "Professionals operate inside your firm\u2019s approved software, templates, and communication channels rather than an outside process.",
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
      { rootMargin: "-32% 0px -36% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="insights" className="relative isolate overflow-x-clip bg-black py-14 sm:py-24 lg:py-36 xl:py-44" aria-labelledby="why-title">
      {/* crazy dark blended architectural glass backdrop + directional scrims */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={whyBg}
          alt=""
          loading="lazy"
          decoding="async"
          data-parallax="36"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.48] will-change-transform lg:opacity-[0.42]"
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
        className="pointer-events-none absolute -left-[36%] top-1/2 h-[75vw] w-[75vw] -translate-y-1/2 text-champagne opacity-[0.06] will-change-transform sm:-left-[28%] sm:h-[95vh] sm:w-[95vh] lg:-left-[14%] lg:h-[120vh] lg:w-[120vh] lg:opacity-[0.07]"
        style={{ animation: "slow-spin 180s linear infinite" }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="400" cy="400" r="390" strokeDasharray="620 400" />
          <circle cx="400" cy="400" r="300" strokeDasharray="300 500" />
          <circle cx="400" cy="400" r="210" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="grid gap-9 sm:gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="io">
                <SectionLabel no="04" className="reveal">
                  Why Choose Us
                </SectionLabel>
                <h2 id="why-title" className="font-display mt-6 text-[clamp(2.1rem,7.4vw,3.4rem)] text-ivory sm:mt-10 sm:text-[clamp(2.6rem,5vw,5rem)]">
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

              {/* compact progress indicator on mobile & tablet */}
              <div className="mt-5 flex items-center gap-4 sm:mt-7 lg:hidden" aria-hidden>
                <span className="font-serif tabular-nums text-lg italic text-champagne">0{active + 1}</span>
                <span className="text-[0.62rem] uppercase tracking-[0.28em] text-muted">of 0{POINTS.length}</span>
                <div className="flex gap-1.5">
                  {POINTS.map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-px transition-all duration-700 ease-[var(--ease-lux)]",
                        active === i ? "w-7 bg-champagne" : "w-3 bg-champagne/30",
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-14 hidden items-end gap-8 lg:flex">
                <div className="font-display tabular-nums relative h-[9rem] w-[8rem] overflow-hidden text-[9rem] italic leading-none text-champagne" aria-hidden>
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
                  <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted">of four</span>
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

          <ol className="min-w-0 lg:col-span-7 lg:col-start-6">
            {POINTS.map((p, i) => (
              <li
                key={p.title}
                data-i={i}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="reveal group relative border-t border-line py-5 last:border-b sm:py-9 lg:py-12"
                style={d(0.05)}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-[-1px] h-px bg-champagne transition-all duration-1000 ease-[var(--ease-lux)]",
                    active === i ? "w-full" : "w-0",
                  )}
                />
                <div className="flex gap-5 sm:gap-10">
                  <span className="font-serif tabular-nums shrink-0 pt-2 text-sm italic text-warm sm:pt-4">0{i + 1}</span>
                  <div className="min-w-0 transition-transform duration-700 ease-[var(--ease-lux)] lg:group-hover:translate-x-2">
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.65rem,5.4vw,2.35rem)] transition-colors duration-700 sm:text-[clamp(1.9rem,3.6vw,3.4rem)]",
                        active === i ? "text-champagne" : "text-ivory/75 lg:text-ivory/60",
                      )}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 max-w-lg text-[0.94rem] leading-[1.78] transition-all duration-700 sm:mt-4 sm:text-[0.95rem] sm:leading-[1.8]",
                        active === i ? "text-muted opacity-100" : "text-muted/80 opacity-85 lg:text-muted/60 lg:opacity-70",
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
