import { useRef, useState } from "react";
import { SectionLabel, d } from "./ui";
import { cn } from "../utils/cn";

const EXPERIENCE_AREAS = [
  {
    no: "01",
    title: "Not-for-Profit Organizations",
    focus: "Audit & Form 990 Support",
    detail:
      "Experience supporting nonprofit audit engagements, functional expense schedules, net asset classifications, and Form 990 preparation.",
  },
  {
    no: "02",
    title: "Employee Benefit Plans",
    focus: "Including 401(k) Plan Audits",
    detail:
      "Familiarity with participant testing, contributions, distributions, investment schedules, and benefit plan documentation workflows.",
  },
  {
    no: "03",
    title: "Real Estate Management",
    focus: "Audit Support Across Key Cycles",
    detail:
      "Support across property-level revenue, lease schedules, operating expenses, debt covenants, and supporting workpaper schedules.",
  },
  {
    no: "04",
    title: "Closely Held & Commercial Entities",
    focus: "Privately Held Business Audits",
    detail:
      "Structured execution across core balance sheet and income statement cycles for middle-market and privately held organizations.",
  },
];

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const onTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 280;
    const idx = Math.min(EXPERIENCE_AREAS.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    setActiveSlide((prev) => (prev === idx ? prev : idx));
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
    setActiveSlide(idx);
  };

  return (
    <section
      id="experience"
      className="relative border-t border-line bg-black py-14 sm:py-24 lg:py-32 xl:py-36"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="03" className="reveal">
              Engagement Experience
            </SectionLabel>
            <h2
              id="experience-title"
              className="font-display mt-6 text-[clamp(2.1rem,7.6vw,3.5rem)] text-ivory sm:mt-10 sm:text-[clamp(2.6rem,5.4vw,5.2rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>Documented Practice</span>
              </span>
              <span className="mask-line" style={d(0.22)}>
                <span>
                  <em className="champagne-text">Experience.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-[0.95rem] leading-relaxed text-muted sm:text-base lg:col-span-4 lg:justify-self-end"
            style={d(0.3)}
          >
            Core engagement categories supported by our team within CPA-firm review structures.
          </p>
        </div>

        {/* Horizontal snap-scroll deck on <640px mobile; 2x2 tablet grid on sm+; 4-col on xl+ */}
        <div
          ref={trackRef}
          onScroll={onTrackScroll}
          className="io group/deck no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 xl:gap-7"
        >
          {EXPERIENCE_AREAS.map((area, i) => (
            <article
              key={area.title}
              className="flex w-[84vw] max-w-[320px] shrink-0 snap-start translate-y-6 flex-col justify-between border border-line bg-charcoal/70 p-5 opacity-0 transition-all duration-[900ms] ease-[var(--ease-lux)] group-[.in]/deck:translate-y-0 group-[.in]/deck:opacity-100 sm:w-auto sm:max-w-none sm:bg-charcoal/65 sm:p-6 lg:p-7 lg:hover:border-champagne/45"
              style={{ transitionDelay: `${0.08 * i}s` }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-3.5 sm:pb-4">
                  <span className="font-serif tabular-nums text-lg italic text-champagne">{area.no}</span>
                  <span className="text-[0.6rem] uppercase tracking-[0.22em] text-warm sm:text-[0.62rem]">
                    Practice Area
                  </span>
                </div>
                <h3 className="font-display mt-5 text-[1.45rem] leading-[1.15] text-ivory sm:mt-6 sm:text-[1.75rem]">
                  {area.title}
                </h3>
                <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-champagne/90 sm:mt-2.5 sm:text-xs sm:tracking-[0.2em]">
                  {area.focus}
                </p>
              </div>
              <p className="mt-4 border-t border-line/70 pt-4 text-[0.86rem] leading-[1.72] text-muted sm:mt-5 sm:pt-5 sm:text-sm sm:leading-[1.8]">
                {area.detail}
              </p>
            </article>
          ))}
        </div>

        {/* Mobile carousel pagination */}
        <div className="mt-4 flex items-center justify-between gap-3 sm:hidden">
          <div className="-ml-2.5 flex items-center">
            {EXPERIENCE_AREAS.map((area, i) => (
              <button
                key={area.no}
                type="button"
                aria-label={`View practice area ${area.no}: ${area.title}`}
                onClick={() => scrollToSlide(i)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-[2px] transition-all duration-500 ease-[var(--ease-lux)]",
                    activeSlide === i ? "w-7 bg-champagne" : "w-3.5 bg-champagne/30",
                  )}
                />
              </button>
            ))}
          </div>
          <span className="font-serif shrink-0 tabular-nums text-xs uppercase tracking-[0.2em] text-muted">
            0{activeSlide + 1} / 0{EXPERIENCE_AREAS.length} &middot; Swipe
          </span>
        </div>
      </div>
    </section>
  );
}
