import introImg from "../assets/intro.jpg";
import aboutBg from "../assets/about-nyc.jpg";
import { Mark } from "./Logo";
import { SectionLabel, d } from "./ui";

export default function Intro() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-black py-28 sm:py-36 lg:py-48" aria-labelledby="about-title">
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
          {/* image composition */}
          <div className="lg:col-span-5">
            <div className="reveal relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
              <div className="absolute -left-4 -top-4 h-full w-full border border-champagne/25 sm:-left-6 sm:-top-6" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
                <img
                  src={introImg}
                  alt="A dimly lit corridor of tall stone columns with warm light, evoking structure and precision"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[2500ms] ease-[var(--ease-lux)] hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <p className="text-[0.62rem] uppercase tracking-[0.35em] text-champagne">Structure &bull; Clarity &bull; Consistency</p>
                  <Mark className="h-9 w-9 text-champagne/80" />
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
