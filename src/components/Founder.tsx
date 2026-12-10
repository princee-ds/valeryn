import founderImg from "../assets/founder.webp";
import { Mark } from "./Logo";
import { Arrow, d } from "./ui";

export default function Founder() {
  return (
    <section
      id="leadership"
      className="relative isolate overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-24"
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
        <div className="io mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
          <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
            <span className="h-px w-8 shrink-0 bg-warm/70 sm:w-10" />
            Built by an Auditor
          </p>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-muted">
            Leadership
          </span>
        </div>

        <div className="reveal relative border border-line bg-charcoal/45 p-6 backdrop-blur-sm sm:p-10 lg:p-14" style={d(0.1)}>
          <span className="pointer-events-none absolute -left-px -top-px h-7 w-7 border-l border-t border-champagne/70" aria-hidden />
          <span className="pointer-events-none absolute -bottom-px -right-px h-7 w-7 border-b border-r border-champagne/70" aria-hidden />

          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Founder portrait */}
            <div className="flex flex-col items-start lg:col-span-3 lg:items-center">
              <div className="relative h-32 w-32 rounded-full border border-champagne/40 p-2 sm:h-40 sm:w-40 lg:h-44 lg:w-44">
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
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-champagne/40 bg-black sm:h-9 sm:w-9"
                >
                  <Mark className="h-4 w-4 text-champagne" />
                </span>
              </div>
            </div>

            {/* Founder bio & verified practice background */}
            <div className="min-w-0 lg:col-span-9">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h2 id="founder-title" className="font-display text-[2rem] text-ivory sm:text-5xl">
                  Parth Kubavat, <em className="text-champagne">CA</em>
                </h2>
                <span className="text-xs uppercase tracking-[0.26em] text-warm">
                  Founder &amp; CEO
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-base leading-[1.8] text-muted sm:mt-5 sm:text-[1.03rem] sm:leading-[1.85]">
                With approximately eight years of audit experience, including extensive U.S. CPA-firm
                experience, Parth has led engagement teams and built standardized workpapers and
                delivery processes. VALERYN reflects that same discipline: structured execution that
                arrives documented and ready for review.
              </p>

              <div className="mt-7 grid gap-5 border-t border-line pt-6 sm:mt-8 sm:grid-cols-2 sm:gap-6 sm:pt-7 lg:max-w-3xl">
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
                    Team leadership, standardized workpapers &amp; delivery processes
                  </span>
                </div>
              </div>

              <div className="mt-6">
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
