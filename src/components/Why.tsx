import founderImg from "../assets/founder.webp";
import whyBg from "../assets/why-facade.webp";
import { Mark } from "./Logo";
import { Arrow, SectionLabel, d } from "./ui";

const POINTS = [
  {
    no: "01",
    title: "CA-Led Audit Knowledge",
    text: "Deep familiarity with engagement cycles, workpaper standards, and small CPA firm pressures.",
  },
  {
    no: "02",
    title: "Internal Quality Checks",
    text: "Workpaper standards, open-item tracking, and review feedback completed before submission.",
  },
  {
    no: "03",
    title: "Confidentiality & Controlled Access",
    text: "Signed NDAs, approved firm systems, and documented IT security procedures.",
  },
  {
    no: "04",
    title: "Working in Your Workflow",
    text: "Embedded inside your approved software, templates, and communication channels.",
  },
];

export default function Why() {
  return (
    <section
      id="insights"
      className="relative isolate overflow-x-clip border-t border-line bg-black py-14 sm:py-20 lg:py-24"
      aria-labelledby="why-title"
    >
      {/* Architectural glass backdrop + directional scrims */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden contain-paint">
        <img
          src={whyBg}
          alt=""
          loading="lazy"
          decoding="async"
          data-parallax="32"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.42] will-change-transform lg:opacity-[0.34]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 24% 48%, rgba(232,214,189,0.08), transparent 72%), linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.74) 48%, rgba(0,0,0,0.92) 92%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 24%, rgba(0,0,0,0.52) 74%, #000000 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="03" className="reveal">
              Why Choose Us
            </SectionLabel>
            <h2
              id="why-title"
              className="font-display mt-5 text-[clamp(2rem,7vw,3.3rem)] text-ivory sm:mt-6 sm:text-[clamp(2.5rem,4.8vw,4.3rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>
                  A <em className="champagne-text">founder-led</em> delivery partner.
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-[0.92rem] leading-relaxed text-muted sm:text-[0.95rem] lg:col-span-4 lg:justify-self-end"
            style={d(0.2)}
          >
            Technical understanding, review discipline, and the flexibility to work the way your firm already works.
          </p>
        </div>

        {/* Boxless editorial layout: open Founder profile (left) + single-hairline ledger list (right) */}
        <div className="io mt-10 grid gap-10 border-t border-line/75 pt-10 sm:mt-12 sm:pt-12 lg:grid-cols-12 lg:items-start lg:gap-0">
          {/* Open Founder Lockup (no card border, sits directly on architectural backdrop) */}
          <article
            id="leadership"
            className="reveal scroll-mt-24 lg:col-span-5 lg:pr-12 xl:pr-14"
            style={d(0.1)}
          >
            <div className="flex items-center gap-5 sm:gap-6">
              <div className="relative h-24 w-24 shrink-0 rounded-full border border-champagne/55 p-1.5 shadow-[0_0_32px_-12px_rgba(232,214,189,0.28)] sm:h-28 sm:w-28 lg:h-32 lg:w-32">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#e9edf2] ring-1 ring-inset ring-black/10">
                  <img
                    src={founderImg}
                    alt="Parth Kubavat, CA — Founder and CEO of VALERYN"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.06] object-cover object-[50%_18%] brightness-[1.02] contrast-[1.05] saturate-[1.06]"
                  />
                  {/* Delicate optical lens edge depth without darkening or muddying the face */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 42%, transparent 62%, rgba(12,11,10,0.20) 100%)",
                    }}
                  />
                </div>
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-champagne/55 bg-black"
                >
                  <Mark className="h-3.5 w-3.5 text-champagne" />
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-gold">
                  Founder &amp; CEO
                </p>
                <h3 className="font-display mt-1.5 text-[1.9rem] leading-[1.08] text-ivory sm:text-[2.3rem]">
                  Parth Kubavat, <em className="text-champagne">CA</em>
                </h3>
              </div>
            </div>

            <p className="mt-6 max-w-md text-[0.95rem] leading-[1.82] text-ivory/78 sm:text-base">
              Approximately eight years across accounting and auditing, including U.S. CPA-firm experience.
              Leading audit teams, reviewing workpapers, and working directly with partners and managers.
            </p>

            <p className="mt-6 max-w-md border-l border-gold/60 pl-4 text-sm leading-relaxed text-champagne">
              Founder oversight of service delivery and internal quality before CPA firm review.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a href="#contact" className="link-line">
                Book a call <Arrow />
              </a>
              <a
                href="https://www.linkedin.com/in/ca-parth-kubavat-67065820a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Parth Kubavat, CA on LinkedIn (opens in a new tab)"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-ivory/75 transition-colors duration-400 hover:text-champagne"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="shrink-0 text-gold"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </article>

          {/* Open hairline ledger — zero boxes */}
          <ol className="divide-y divide-line/80 border-y border-line/80 lg:col-span-7 lg:border-l lg:border-y-0 lg:border-l-line/75 lg:pl-12 xl:pl-14">
            {POINTS.map((p, i) => (
              <li
                key={p.title}
                className="reveal group flex gap-5 py-6 first:pt-6 last:pb-6 sm:gap-7 sm:py-7 lg:first:pt-0 lg:last:pb-0"
                style={d(0.08 * i)}
              >
                <span className="font-serif shrink-0 pt-1 text-base italic text-gold tabular-nums sm:pt-1.5 sm:text-lg">
                  {p.no}
                </span>
                <div className="min-w-0 transition-transform duration-500 ease-[var(--ease-lux)] lg:group-hover:translate-x-1.5">
                  <h3 className="font-display text-[1.55rem] leading-snug text-ivory transition-colors duration-400 sm:text-[1.85rem] lg:group-hover:text-champagne">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-[1.75] text-muted sm:text-[0.95rem]">
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
