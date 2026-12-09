import partnerImg from "../assets/partner.jpg";
import { Mark } from "./Logo";
import { Arrow, SectionLabel, d } from "./ui";

const CONTROLS = [
  {
    no: "01",
    title: "Agreed Systems",
    text: "All engagement work is executed directly within your firm\u2019s designated software and document environment.",
  },
  {
    no: "02",
    title: "Access Protocols",
    text: "Credentialed, role-scoped access follows the permissions, workflows, and oversight controls established by your firm.",
  },
  {
    no: "03",
    title: "Confidentiality Requirements",
    text: "Client records and firm workpapers are handled within strict confidentiality boundaries and engagement protocols.",
  },
  {
    no: "04",
    title: "Structured Review Layers",
    text: "Completed work moves through defined internal checks and your firm\u2019s review stages before partner sign-off.",
  },
  {
    no: "05",
    title: "CPA-Firm Ownership",
    text: "Your firm retains full ownership of client relationships, professional judgment, and final engagement sign-off.",
  },
];

export default function Partnership() {
  return (
    <section
      id="control"
      className="grain relative isolate overflow-hidden bg-black py-20 sm:py-28 lg:py-36 xl:py-40"
      aria-labelledby="control-title"
    >
      {/* feathered mask ensures zero hard clip along top/bottom section seams */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden contain-paint"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 80%, transparent 100%)",
        }}
      >
        <img
          src={partnerImg}
          alt="Upward view of a glass skyscraper facade at dusk with converging geometric lines"
          loading="eager"
          decoding="async"
          data-parallax="34"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover opacity-[0.44] will-change-transform"
        />
        <Mark
          decorative
          className="pointer-events-none absolute left-1/2 top-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 text-champagne opacity-[0.04]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.82) 100%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.62) 46%, #000000 100%)",
        }}
        aria-hidden
      />

      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <SectionLabel no="06" className="reveal">
              Control &amp; Confidentiality
            </SectionLabel>
            <h2
              id="control-title"
              className="font-display mt-7 text-[clamp(2.25rem,7.8vw,3.8rem)] leading-[0.98] text-ivory sm:mt-10 sm:text-[clamp(2.8rem,5.8vw,5.4rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>Your Team, <em className="champagne-text italic">Extended.</em></span>
              </span>
              <span className="mask-line" style={d(0.24)}>
                <span>Under Your Control.</span>
              </span>
            </h2>
          </div>

          <div className="reveal min-w-0 lg:col-span-5" style={d(0.35)}>
            <p className="text-base leading-[1.85] text-ivory/80 sm:text-lg">
              Strong delivery partnerships depend on clear boundaries. VALERYN works inside your systems,
              access protocols, and review governance — while your firm keeps every client relationship and
              final sign-off.
            </p>
            <div className="mt-6">
              <a href="#contact" className="link-line">
                Discuss Governance &amp; Workflow
                <Arrow />
              </a>
            </div>
          </div>
        </div>

        <ol className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CONTROLS.map((item, idx) => (
            <li
              key={item.title}
              className="reveal flex min-w-0 flex-col justify-between border border-line bg-black/75 p-6 backdrop-blur-sm"
              style={d(0.08 * idx)}
            >
              <div>
                <span className="font-serif text-base italic text-champagne">{item.no}</span>
                <h3 className="font-display mt-4 text-2xl leading-tight text-ivory">{item.title}</h3>
              </div>
              <p className="mt-4 border-t border-line/70 pt-4 text-sm leading-[1.75] text-muted">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
