import { d } from "./ui";

const PLATFORMS = [
  {
    category: "Audit",
    items: ["Caseware", "CCH ProSystem fx Engagement"],
  },
  {
    category: "Accounting",
    items: ["QuickBooks", "Xero", "Restaurant365", "Sage"],
  },
  {
    category: "Tax",
    items: [
      "CCH Axcess Tax",
      "UltraTax CS",
      "ProConnect Tax",
      "Lacerte Tax",
      "Drake Tax",
      "ProSeries Tax",
      "MyTAXPrepOffice",
      "TaxWise",
      "TaxAct Professional",
    ],
  },
];

export default function SoftwareStack() {
  return (
    <section
      id="software"
      className="relative border-t border-line bg-[#0b0d0c] py-10 sm:py-12 lg:py-14"
      aria-labelledby="software-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
              <span className="h-px w-8 shrink-0 bg-gold/75 sm:w-10" />
              Technology &amp; Platforms
            </p>
            <h2
              id="software-title"
              className="font-display mt-5 text-[clamp(2rem,6.8vw,3.1rem)] text-ivory sm:mt-7 sm:text-[clamp(2.4rem,4.4vw,4rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>
                  Your software. <em className="champagne-text">Your workflow.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-[0.95rem] leading-relaxed text-muted sm:text-base lg:col-span-5 lg:justify-self-end"
            style={d(0.22)}
          >
            We work inside your firm&rsquo;s approved platforms and match software familiarity directly to your engagement.
          </p>
        </div>

        <div className="io mt-6 space-y-4 border-t border-line pt-6 sm:mt-8 sm:space-y-5 sm:pt-7">
          {PLATFORMS.map((group, idx) => (
            <div
              key={group.category}
              className="reveal grid gap-2.5 border-b border-line/70 pb-4 last:border-b-0 last:pb-0 sm:grid-cols-12 sm:items-center sm:gap-5 sm:pb-5"
              style={d(0.06 * idx)}
            >
              <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold sm:col-span-2">
                {group.category}
              </h3>
              <ul className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:col-span-10 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4 xl:grid-cols-5">
                {group.items.map((name) => (
                  <li
                    key={name}
                    className="flex min-h-[44px] items-center justify-center break-words border border-line/85 bg-charcoal/65 px-2.5 py-2 text-center text-[0.78rem] font-medium leading-snug text-ivory/88 transition-colors duration-400 sm:min-h-[46px] sm:px-3 sm:text-[0.82rem] lg:hover:border-champagne/45 lg:hover:text-champagne"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Required platform attribution disclaimer from client PDF page 6 */}
        <p className="reveal mt-5 border-t border-line/60 pt-4 text-xs leading-relaxed text-muted/85" style={d(0.2)}>
          Software names identify platforms used for client service delivery and do not imply endorsement, certification, or partnership.
        </p>
      </div>
    </section>
  );
}
