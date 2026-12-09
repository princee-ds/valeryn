import { SectionLabel, d } from "./ui";

const EXPERIENCE_AREAS = [
  {
    no: "01",
    title: "Not-for-Profit Organizations",
    focus: "Audit and Form 990 support",
    detail: "Audit and Form 990 support.",
  },
  {
    no: "02",
    title: "Employee Benefit Plans",
    focus: "Including 401(k) plan audits",
    detail: "Including 401(k) plan audits.",
  },
  {
    no: "03",
    title: "Real Estate Management",
    focus: "Audit support across key cycles",
    detail: "Audit support across key cycles.",
  },
  {
    no: "04",
    title: "Closely Held & Commercial Entities",
    focus: "Privately held business audits",
    detail: "Privately held business audits.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-line bg-[#171614] py-20 text-[#f5f0e8] sm:py-28 lg:py-32 xl:py-36"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <SectionLabel no="03" className="reveal">
              Engagement Experience
            </SectionLabel>
            <h2 id="experience-title" className="font-display mt-7 text-[clamp(2.35rem,7.5vw,3.9rem)] text-[#f5f0e8] sm:mt-10 sm:text-[clamp(3rem,5.8vw,5.4rem)]">
              Experience Across <em className="text-[#c8ae8a]">Practice Areas.</em>
            </h2>
          </div>
          <p className="reveal max-w-md text-base leading-[1.8] text-[#b9b2a7] lg:col-span-4 lg:justify-self-end" style={d(0.2)}>
            Engagement categories described in VALERYN's capability document.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-[#e8d6bd]/15 bg-[#e8d6bd]/15 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {EXPERIENCE_AREAS.map((area, index) => (
            <article key={area.title} className="reveal min-w-0 bg-[#171614] p-6 sm:p-7 lg:p-8" style={d(index * 0.08)}>
              <div className="flex items-center justify-between border-b border-[#e8d6bd]/20 pb-4">
                <span className="font-serif text-lg italic text-[#c8ae8a]">{area.no}</span>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-[#a69b89]">Practice area</span>
              </div>
              <h3 className="font-display mt-6 text-2xl leading-[1.15] text-[#f5f0e8] sm:text-[1.8rem]">{area.title}</h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#c8ae8a]">{area.focus}</p>
              <p className="mt-6 border-t border-[#e8d6bd]/15 pt-5 text-sm leading-[1.8] text-[#b9b2a7]">{area.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
