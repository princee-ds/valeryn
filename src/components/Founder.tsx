import founderImg from "../assets/founder.jpg";
import { Arrow, SectionLabel, d } from "./ui";

export default function Founder() {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden bg-paper-strong py-20 text-paper-ink sm:py-28 lg:py-36"
      aria-labelledby="founder-title"
    >
      <div aria-hidden className="pointer-events-none absolute bottom-[-14rem] left-[-10rem] h-[32rem] w-[32rem] rounded-full border border-[#b9a88e]/30" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
          <SectionLabel no="06" tone="light" className="reveal">
            Built by an Auditor
          </SectionLabel>
          <span className="text-[0.65rem] uppercase tracking-[0.24em] text-[#766e62]">Leadership</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <figure className="reveal min-w-0 lg:col-span-4" style={d(0.08)}>
            <div className="relative overflow-hidden border border-[#d4cabb] bg-white p-2 sm:p-3">
              <img
                src={founderImg}
                alt="Parth Kubavat, CA — Founder and CEO of VALERYN"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <span className="pointer-events-none absolute inset-2 border border-white/70 sm:inset-3" aria-hidden />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-[0.62rem] uppercase tracking-[0.2em] text-[#766e62]">
              <span>Founder &amp; CEO</span>
              <span>VALERYN</span>
            </figcaption>
          </figure>

          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow text-[#806b50]">Leadership</p>
            <h2 id="founder-title" className="font-display mt-4 text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] text-[#24211c]">
              Parth Kubavat, <em className="text-[#94744f]">CA</em>
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-[1.85] text-paper-muted sm:mt-8 sm:text-lg">
              Parth brings approximately eight years of audit experience, including U.S. CPA-firm experience, team leadership, and standardized workpaper and process development. VALERYN is built around that practical understanding of engagement execution and review.
            </p>

            <div className="mt-8 grid gap-5 border-t border-[#cfc5b6] pt-6 sm:mt-10 sm:grid-cols-2 sm:gap-8 sm:pt-8">
              <div>
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#806b50]">Audit foundation</span>
                <span className="mt-2 block font-display text-2xl text-[#302c25]">Approximately 8 years</span>
                <span className="mt-1 block text-sm leading-relaxed text-paper-muted">Audit experience, including U.S. CPA-firm work.</span>
              </div>
              <div>
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#806b50]">Operational focus</span>
                <span className="mt-2 block font-display text-2xl text-[#302c25]">Structured delivery</span>
                <span className="mt-1 block text-sm leading-relaxed text-paper-muted">Team leadership and standardized workpaper and process development.</span>
              </div>
            </div>

            <div className="mt-7 sm:mt-9">
              <a href="#contact" className="link-line link-line-paper">Connect With Leadership <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
