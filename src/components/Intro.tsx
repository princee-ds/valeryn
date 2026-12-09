import { useState } from "react";
import aboutBg from "../assets/about-nyc.jpg";
import { Mark } from "./Logo";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const PILLARS = [
  {
    no: "01",
    title: "Structure",
    heightClass: "h-[72%]",
    beamDelay: "0s",
    caption: "Defined scope, standardized indexing, and clean binder architecture.",
  },
  {
    no: "02",
    title: "Clarity",
    heightClass: "h-[88%]",
    beamDelay: "1.4s",
    caption: "Transparent review trails, clear tickmarks, and open-item visibility.",
  },
  {
    no: "03",
    title: "Consistency",
    heightClass: "h-[78%]",
    beamDelay: "2.8s",
    caption: "Uniform execution aligned to your templates, engagement after engagement.",
  },
];

export default function Intro() {
  const [activePillar, setActivePillar] = useState(1);
  const current = PILLARS[activePillar];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-black py-28 sm:py-36 lg:py-48"
      aria-labelledby="about-title"
    >
      {/* atmospheric skyline backdrop + directional gradient scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={aboutBg}
          alt=""
          loading="eager"
          decoding="async"
          data-parallax="32"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.26] will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.46) 48%, #000000 100%), linear-gradient(90deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.58) 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="io">
          <SectionLabel no="01" className="reveal">
            About VALERYN
          </SectionLabel>
          <h2
            id="about-title"
            className="font-display mt-10 max-w-5xl text-[clamp(2.7rem,6.2vw,6rem)] text-ivory"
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

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Option A: Kinetic Architectural Pillars */}
          <div className="lg:col-span-5">
            <div className="reveal relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
              <div
                className="absolute -left-4 -top-4 h-full w-full border border-champagne/25 sm:-left-6 sm:-top-6"
                aria-hidden
              />
              <div className="io relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-line bg-charcoal/85 p-6 backdrop-blur-sm sm:p-8">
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
                  <span className="text-[0.62rem] uppercase tracking-[0.32em] text-warm">
                    Core Architecture
                  </span>
                  <span className="font-serif text-sm italic text-champagne">
                    {current.no} / 03
                  </span>
                </div>

                {/* 3 kinetic pillars + datum alignment rails */}
                <div className="relative z-10 my-auto flex h-[62%] items-end justify-center gap-5 px-2 sm:gap-7 sm:px-4">
                  {/* horizontal datum tie lines */}
                  {[28, 56, 82].map((pct, idx) => (
                    <div
                      key={pct}
                      aria-hidden
                      className="draw-x pointer-events-none absolute left-0 right-0 h-px bg-champagne/15"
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
                          "group relative flex w-1/3 flex-col justify-between overflow-hidden border p-3.5 text-left transition-all duration-700 ease-[var(--ease-lux)] sm:p-4",
                          pillar.heightClass,
                          isSelected
                            ? "border-champagne/65 bg-gradient-to-t from-champagne/[0.12] via-black/75 to-black/85"
                            : "border-line bg-black/70 hover:border-champagne/40",
                        )}
                      >
                        {/* vertical precision spine + traveling champagne pulse */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 overflow-hidden bg-champagne/10"
                        >
                          <span
                            className="block h-16 w-full bg-gradient-to-b from-transparent via-champagne to-transparent"
                            style={{
                              animation: `pillar-beam 4.6s cubic-bezier(0.45,0,0.55,1) ${pillar.beamDelay} infinite`,
                            }}
                          />
                        </span>

                        {/* alignment node */}
                        <span className="relative z-10 flex items-center justify-between">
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
                              "h-1.5 w-1.5 rounded-full transition-all duration-500",
                              isSelected ? "scale-125 bg-champagne" : "bg-champagne/30",
                            )}
                          />
                        </span>

                        <span
                          className={cn(
                            "relative z-10 font-display text-lg tracking-tight transition-colors duration-500 sm:text-xl",
                            isSelected ? "text-ivory" : "text-ivory/65",
                          )}
                        >
                          {pillar.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* active pillar explanation + VALERYN mark */}
                <div className="relative z-10 flex items-end justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.35em] text-champagne">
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
          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7 lg:pb-6">
            <div className="reveal" style={d(0.1)}>
              <p className="font-display text-2xl leading-[1.35] text-ivory sm:text-[2rem]">
                VALERYN works alongside CPA firms as an{" "}
                <em className="text-champagne">extended delivery partner</em>, bringing experienced professionals and
                structured execution to defined areas of work.
              </p>
            </div>
            <div className="reveal mt-10 flex gap-8 border-t border-line pt-10" style={d(0.2)}>
              <span className="mt-2 hidden h-px w-14 shrink-0 bg-warm sm:block" aria-hidden />
              <p className="max-w-lg text-base leading-[1.9] text-muted sm:text-lg">
                Our approach is built around understanding your workflows, aligning with your expectations, and
                delivering with consistency.
              </p>
            </div>
            <div className="reveal mt-12" style={d(0.3)}>
              <a href="#approach" className="link-line">
                See how we work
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
