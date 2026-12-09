import { Arrow, SectionLabel, d } from "./ui";

const FIRM_RETAINS = [
  "Client relationships",
  "Professional judgment",
  "Final review and sign-off",
];

const VALERYN_SUPPORTS = [
  "Defined engagement work",
  "Preparation and documentation",
  "Work routed through agreed review structures",
];

const WORKING_ALIGNMENT = [
  { label: "Methodology", detail: "Follow your firm's agreed methodology and engagement instructions." },
  { label: "Software & systems", detail: "Work within the systems and platforms your firm already uses." },
  { label: "Templates", detail: "Use your firm's formats, schedules, and documentation templates." },
  { label: "Review process", detail: "Prepare and route work through agreed review points." },
];

export default function Intro() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-paper py-20 text-paper-ink sm:py-28 lg:py-36 xl:py-44"
      aria-labelledby="about-title"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute right-[-10rem] top-[-12rem] h-[28rem] w-[28rem] rounded-full border border-[#b9a88e]/35" />
        <div className="absolute right-[-5rem] top-[-7rem] h-[18rem] w-[18rem] rounded-full border border-[#b9a88e]/25" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io">
          <SectionLabel no="01" tone="light" className="reveal">
            The VALERYN Model
          </SectionLabel>
          <div className="mt-7 grid gap-7 sm:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2
              id="about-title"
              className="font-display max-w-4xl text-[clamp(2.35rem,7.5vw,3.9rem)] leading-[1.02] text-[#24211c] sm:text-[clamp(3.1rem,6.2vw,5.8rem)] lg:col-span-8"
            >
              Built Around the Way <em className="text-[#94744f]">CPA Firms</em> Work.
            </h2>
            <p className="reveal max-w-xl text-base leading-[1.85] text-paper-muted sm:text-lg lg:col-span-4 lg:justify-self-end" style={d(0.18)}>
              VALERYN provides experienced professionals to support U.S. CPA firms across audit, review, compilation, and tax engagements — working within your firm's methodology, systems, and review process.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-2 lg:gap-6">
          <article className="reveal border border-[#d7cfc2] bg-[#f8f5ef] p-6 sm:p-9 lg:p-10" style={d(0.12)}>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#806b50]">Your CPA firm retains</p>
            <h3 className="font-display mt-4 text-3xl text-[#24211c] sm:text-4xl">The relationship. The judgment. The sign-off.</h3>
            <ul className="mt-8 space-y-0 border-t border-[#d9d0c3]">
              {FIRM_RETAINS.map((item, index) => (
                <li key={item} className="flex items-center gap-4 border-b border-[#d9d0c3] py-4 text-sm text-[#514c43] sm:text-base">
                  <span className="font-serif text-sm italic text-[#94744f]">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="reveal relative overflow-hidden bg-[#191816] p-6 text-[#f5f0e8] sm:p-9 lg:p-10" style={d(0.22)}>
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#e8d6bd]/15" />
            <p className="relative text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#c8ae8a]">VALERYN supports</p>
            <h3 className="relative font-display mt-4 text-3xl text-[#f5f0e8] sm:text-4xl">Defined work. Prepared within your workflow.</h3>
            <ul className="relative mt-8 space-y-0 border-t border-[#e8d6bd]/20">
              {VALERYN_SUPPORTS.map((item, index) => (
                <li key={item} className="flex items-center gap-4 border-b border-[#e8d6bd]/20 py-4 text-sm text-[#d2cbc0] sm:text-base">
                  <span className="font-serif text-sm italic text-[#c8ae8a]">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="reveal mt-12 border-t border-[#cfc5b6] pt-7 sm:mt-16 sm:pt-9" style={d(0.2)}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#806b50]">Aligned inside your existing firm environment</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-muted">The working model is built around your agreed processes — not a separate system your team has to learn.</p>
            </div>
            <a href="#approach" className="link-line link-line-paper mt-2 shrink-0">
              See how we work <Arrow />
            </a>
          </div>
          <dl className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {WORKING_ALIGNMENT.map((item, index) => (
              <div key={item.label} className="border-t border-[#cfc5b6] pt-4">
                <dt className="font-display text-2xl text-[#302b23]">{item.label}</dt>
                <dd className="mt-2 text-sm leading-[1.75] text-paper-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
