import { Mark } from "./Logo";
import { d } from "./ui";

// To replace the PK monogram with Parth Kubavat's portrait photo later:
// 1. Add portrait image to src/assets/founder.jpg and import it above.
// 2. Render <img src={founderImg} alt="Parth Kubavat, CA" className="h-full w-full object-cover" /> inside the circular frame.

export default function Founder() {
  return (
    <section
      id="leadership"
      className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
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
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-14">
        <div className="io mb-12 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow reveal inline-flex items-center gap-4">
            <span className="h-px w-10 bg-warm/70" />
            Built by an Auditor
          </p>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-muted">
            Leadership
          </span>
        </div>

        <div className="reveal relative border border-line bg-charcoal/45 p-7 backdrop-blur-sm sm:p-11 lg:p-14" style={d(0.1)}>
          <span className="pointer-events-none absolute -left-px -top-px h-7 w-7 border-l border-t border-champagne/70" aria-hidden />
          <span className="pointer-events-none absolute -bottom-px -right-px h-7 w-7 border-b border-r border-champagne/70" aria-hidden />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Small round founder portrait / monogram placeholder */}
            <div className="flex flex-col items-start lg:col-span-3 lg:items-center">
              <div className="relative h-36 w-36 rounded-full border border-champagne/40 p-2 sm:h-44 sm:w-44">
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-line bg-black">
                  <span className="font-display text-4xl tracking-wider text-champagne sm:text-5xl">
                    PK
                  </span>
                  <span className="mt-1 text-[0.55rem] uppercase tracking-[0.26em] text-muted">
                    Portrait
                  </span>
                </div>
                <span
                  aria-hidden
                  className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 bg-black"
                >
                  <Mark className="h-4 w-4 text-champagne" />
                </span>
              </div>
            </div>

            {/* Founder bio + placeholder LinkedIn & email */}
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h2 id="founder-title" className="font-display text-3xl text-ivory sm:text-5xl">
                  Parth Kubavat, <em className="text-champagne">CA</em>
                </h2>
                <span className="text-xs uppercase tracking-[0.26em] text-warm">
                  Founder &amp; CEO
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-base leading-[1.85] text-muted sm:text-[1.03rem]">
                With approximately eight years of audit experience, including extensive U.S. CPA-firm
                experience, Parth has led teams and built standardized workpapers and delivery processes.
                VALERYN reflects that same discipline: structured execution that arrives documented and
                ready for review.
              </p>

              <div className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-2 lg:max-w-2xl">
                <div className="flex items-start gap-3.5">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    className="mt-0.5 shrink-0 text-champagne/80"
                    aria-hidden
                  >
                    <rect x="2" y="2" width="20" height="20" rx="2" />
                    <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
                  </svg>
                  <div>
                    <span className="block text-[0.62rem] uppercase tracking-[0.24em] text-warm/80">
                      LinkedIn
                    </span>
                    <span className="mt-1 block text-sm italic text-muted">
                      [ LinkedIn URL to be added ]
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    className="mt-0.5 shrink-0 text-champagne/80"
                    aria-hidden
                  >
                    <rect x="2" y="4" width="20" height="16" rx="1" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <div>
                    <span className="block text-[0.62rem] uppercase tracking-[0.24em] text-warm/80">
                      Direct Email
                    </span>
                    <span className="mt-1 block text-sm italic text-muted">
                      [ Email address to be added ]
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
