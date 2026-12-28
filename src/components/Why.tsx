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
      className="relative isolate overflow-x-clip border-t border-line bg-black py-12 sm:py-16 lg:py-22"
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
          className="h-full w-full scale-[1.10] object-cover object-center opacity-[0.42] will-change-transform lg:opacity-[0.36]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 24% 48%, rgba(232,214,189,0.08), transparent 72%), linear-gradient(90deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.72) 50%, rgba(0,0,0,0.9) 90%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 26%, rgba(0,0,0,0.52) 72%, #000000 100%)",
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

        {/* Unified Founder profile (left) + 2x2 Trust Pillars (right) */}
        <div className="io mt-8 grid gap-5 sm:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Founder card */}
          <article
            id="leadership"
            className="reveal relative flex scroll-mt-24 flex-col justify-between border border-line bg-charcoal/85 p-6 sm:p-7 lg:col-span-5 lg:p-8"
            style={d(0.1)}
          >
            <span className="pointer-events-none absolute -left-px -top-px h-6 w-6 border-l border-t border-champagne/65" aria-hidden />
            <span className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-champagne/65" aria-hidden />

            <div>
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative h-20 w-20 shrink-0 rounded-full border border-champagne/40 p-1 sm:h-24 sm:w-24">
                  <div className="relative h-full w-full overflow-hidden rounded-full border border-line bg-charcoal">
                    <img
                      src={founderImg}
                      alt="Parth Kubavat, CA — Founder and CEO of VALERYN"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top brightness-[0.84] contrast-[1.08] saturate-[0.82]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#1a1714]/25 mix-blend-multiply"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 42%, rgba(17,17,17,0.04) 34%, rgba(12,11,10,0.46) 72%, rgba(0,0,0,0.86) 100%)",
                      }}
                    />
                  </div>
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-champagne/45 bg-black"
                  >
                    <Mark className="h-3 w-3 text-champagne" />
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-gold">
                    Founder &amp; CEO
                  </p>
                  <h3 className="font-display mt-1 text-2xl leading-tight text-ivory sm:text-3xl">
                    Parth Kubavat, <em className="text-champagne">CA</em>
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-[1.75] text-muted sm:text-[0.94rem]">
                Approximately eight years across accounting and auditing, including U.S. CPA-firm experience.
                Leading audit teams, reviewing workpapers, and working directly with partners and managers.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line/80 pt-4">
              <p className="max-w-xs text-xs font-medium leading-relaxed text-champagne">
                Founder oversight of delivery &amp; internal quality before CPA firm review.
              </p>
              <a href="#contact" className="link-line shrink-0">
                Book a call <Arrow />
              </a>
            </div>
          </article>

          {/* 4 Trust Pillars 2x2 grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {POINTS.map((p, i) => (
              <article
                key={p.title}
                className="reveal flex flex-col justify-between border border-line bg-charcoal/70 p-5 transition-colors duration-500 sm:p-6 lg:p-7 lg:hover:border-champagne/40"
                style={d(0.08 * i)}
              >
                <div>
                  <span className="font-serif text-sm italic text-gold tabular-nums">{p.no}</span>
                  <h3 className="font-display mt-3 text-[1.45rem] leading-snug text-ivory sm:text-[1.6rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
