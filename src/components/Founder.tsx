import founderImg from "../assets/founder.webp";
import { Mark } from "./Logo";
import { Arrow, d } from "./ui";

export default function Founder() {
  return (
    <section
      id="leadership"
      className="relative isolate overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-32 lg:pb-24"
      style={{
        background: "linear-gradient(180deg, #111111 0%, #070707 38%, #000000 100%)",
      }}
      aria-labelledby="founder-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(closest-side, #e8d6bd, transparent 72%)" }}
      />
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-10 lg:mb-12">
          <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
            <span className="h-px w-8 shrink-0 bg-warm/70 sm:w-10" />
            Built by an Auditor
          </p>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-muted">
            Leadership
          </span>
        </div>

        <div className="reveal relative border border-line bg-charcoal/70 p-5 sm:p-9 md:bg-charcoal/55 md:backdrop-blur-sm lg:bg-charcoal/45 lg:p-14" style={d(0.1)}>
          <span className="pointer-events-none absolute -left-px -top-px h-7 w-7 border-l border-t border-champagne/70" aria-hidden />
          <span className="pointer-events-none absolute -bottom-px -right-px h-7 w-7 border-b border-r border-champagne/70" aria-hidden />

          <div className="grid grid-cols-[5.25rem_1fr] items-center gap-x-4 gap-y-5 sm:grid-cols-[6.5rem_1fr] sm:gap-x-6 md:grid-cols-12 md:items-start md:gap-x-8 md:gap-y-0 lg:items-center lg:gap-12">
            {/* Founder portrait */}
            <div className="col-span-1 flex justify-start md:col-span-3 md:row-span-2 lg:col-span-3 lg:justify-center">
              <div className="relative h-20 w-20 rounded-full border border-champagne/40 p-1.5 sm:h-24 sm:w-24 md:h-36 md:w-36 md:p-2 lg:h-44 lg:w-44">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-line bg-charcoal">
                  <img
                    src={founderImg}
                    alt="Parth Kubavat, CA — Founder and CEO of VALERYN"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top brightness-[0.84] contrast-[1.08] saturate-[0.82]"
                  />
                  {/* Warm obsidian tone wash so white studio backdrop softens into the dark card */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#1a1714]/25 mix-blend-multiply"
                  />
                  {/* Deep radial edge vignette + dark upper/lower atmospheric fade */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 42%, rgba(17,17,17,0.04) 34%, rgba(12,11,10,0.46) 72%, rgba(0,0,0,0.86) 100%), linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(232,214,189,0.04) 50%, rgba(0,0,0,0.42) 100%)",
                    }}
                  />
                </div>
                <span
                  aria-hidden
                  className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-champagne/40 bg-black sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-9 lg:w-9"
                >
                  <Mark className="h-3 w-3 text-champagne md:h-4 md:w-4" />
                </span>
              </div>
            </div>

            {/* Founder header identity */}
            <div className="col-span-1 min-w-0 md:col-span-9 md:self-end lg:self-auto">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 sm:gap-y-2">
                <h2 id="founder-title" className="font-display text-[1.5rem] leading-[1.1] text-ivory min-[375px]:text-[1.75rem] sm:text-4xl lg:text-5xl">
                  Parth Kubavat, <em className="text-champagne">CA</em>
                </h2>
                <span className="text-[0.65rem] uppercase tracking-[0.22em] text-warm sm:text-xs sm:tracking-[0.26em]">
                  Founder &amp; CEO
                </span>
              </div>
            </div>

            {/* Founder bio & verified practice background */}
            <div className="col-span-2 min-w-0 md:col-span-9 md:col-start-4 lg:col-span-9 lg:col-start-4">
              <p className="max-w-3xl text-[0.94rem] leading-[1.78] text-muted md:mt-4 sm:text-[1.03rem] sm:leading-[1.85]">
                With approximately eight years of audit experience, including extensive U.S. CPA-firm
                experience, Parth has led engagement teams and built standardized workpapers and
                delivery processes. VALERYN reflects that same discipline: structured execution that
                arrives documented and ready for review.
              </p>

              <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 sm:pt-7 lg:max-w-3xl">
                <div>
                  <span className="block text-[0.62rem] uppercase tracking-[0.24em] text-warm/80">
                    Audit Foundation
                  </span>
                  <span className="mt-1.5 block text-sm text-ivory/85">
                    Approximately 8 years of audit &amp; U.S. CPA-firm experience
                  </span>
                </div>

                <div>
                  <span className="block text-[0.62rem] uppercase tracking-[0.24em] text-warm/80">
                    Operational Focus
                  </span>
                  <span className="mt-1.5 block text-sm text-ivory/85">
                    Founder oversight of service delivery &amp; internal quality before CPA firm review
                  </span>
                </div>
              </div>

              <div className="mt-5 sm:mt-6">
                <a href="#contact" className="link-line">
                  Connect With Leadership
                  <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
