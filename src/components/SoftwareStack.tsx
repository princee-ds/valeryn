import { d } from "./ui";

type PlatformItem = {
  name: string;
  href: string;
  logo: string;
  /** Official parent suite logo displayed cleanly above the product name */
  parentSuite?: boolean;
  /** Darken white-alpha PNG logo cleanly on warm-ivory plaques */
  darken?: boolean;
  /** Optional suffix displayed next to the logo mark (e.g. "Professional") */
  suffix?: string;
  /** Subtle per-logo max-height tuning for optical balance */
  maxH?: string;
  logoClass?: string;
};

type PlatformGroup = {
  category: string;
  items: PlatformItem[];
};

const PLATFORMS: PlatformGroup[] = [
  {
    category: "Audit",
    items: [
      {
        name: "Caseware",
        href: "https://www.caseware.com/",
        logo: "/logos/caseware.svg",
        maxH: "max-h-[19px]",
      },
      {
        name: "CCH ProSystem fx Engagement",
        href: "https://www.wolterskluwer.com/en/solutions/cch-prosystem-fx/engagement",
        logo: "/logos/wolters-kluwer.svg",
        parentSuite: true,
        maxH: "max-h-[16px]",
      },
    ],
  },
  {
    category: "Accounting",
    items: [
      {
        name: "QuickBooks",
        href: "https://quickbooks.intuit.com/",
        logo: "/logos/quickbooks.svg",
        maxH: "max-h-[30px]",
      },
      {
        name: "Xero",
        href: "https://www.xero.com/",
        logo: "/logos/xero.svg",
        maxH: "max-h-[32px]",
      },
      {
        name: "Restaurant365",
        href: "https://www.restaurant365.com/",
        logo: "/logos/restaurant365.png",
        maxH: "max-h-[18px]",
      },
      {
        name: "Sage",
        href: "https://www.sage.com/",
        logo: "/logos/sage.svg",
        maxH: "max-h-[26px]",
      },
    ],
  },
  {
    category: "Tax",
    items: [
      {
        name: "CCH Axcess Tax",
        href: "https://www.wolterskluwer.com/en/solutions/cch-axcess/tax",
        logo: "/logos/wolters-kluwer.svg",
        parentSuite: true,
        maxH: "max-h-[16px]",
      },
      {
        name: "UltraTax CS",
        href: "https://tax.thomsonreuters.com/en/products/ultratax-cs",
        logo: "/logos/thomson-reuters.svg",
        parentSuite: true,
        maxH: "max-h-[16px]",
      },
      {
        name: "ProConnect Tax",
        href: "https://proconnect.intuit.com/",
        logo: "/logos/intuit.svg",
        parentSuite: true,
        maxH: "max-h-[13px]",
      },
      {
        name: "Lacerte Tax",
        href: "https://accountants.intuit.com/tax-software/lacerte/",
        logo: "/logos/intuit.svg",
        parentSuite: true,
        maxH: "max-h-[13px]",
      },
      {
        name: "Drake Tax",
        href: "https://www.drakesoftware.com/",
        logo: "/logos/drake.png",
        maxH: "max-h-[17px]",
      },
      {
        name: "ProSeries Tax",
        href: "https://accountants.intuit.com/tax-software/proseries/",
        logo: "/logos/intuit.svg",
        parentSuite: true,
        maxH: "max-h-[13px]",
      },
      {
        name: "MyTAXPrepOffice",
        href: "https://www.mytaxprepoffice.com/",
        logo: "/logos/mytaxprepoffice.png",
        maxH: "max-h-[34px]",
      },
      {
        name: "TaxWise",
        href: "https://www.wolterskluwer.com/en/solutions/taxwise",
        logo: "/logos/wolters-kluwer.svg",
        parentSuite: true,
        maxH: "max-h-[16px]",
      },
      {
        name: "TaxAct Professional",
        href: "https://www.taxact.com/professional",
        logo: "/logos/taxact-white.png",
        darken: true,
        suffix: "Professional",
        maxH: "max-h-[18px]",
      },
    ],
  },
];

export default function SoftwareStack() {
  return (
    <section
      id="software"
      className="relative border-t border-line bg-[#0b0d0c] py-12 sm:py-16 lg:py-20"
      aria-labelledby="software-title"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="io grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
              <span className="h-px w-8 shrink-0 bg-gold/75 sm:w-10" />
              Technology &amp; Platforms
            </p>
            <h2
              id="software-title"
              className="font-display mt-5 text-[clamp(2rem,6.8vw,3.1rem)] text-ivory sm:mt-6 sm:text-[clamp(2.4rem,4.4vw,4rem)]"
            >
              <span className="mask-line" style={d(0.1)}>
                <span>
                  Your software. <em className="champagne-text">Your workflow.</em>
                </span>
              </span>
            </h2>
          </div>
          <p
            className="reveal max-w-md text-[0.92rem] leading-relaxed text-muted sm:text-[0.95rem] lg:col-span-5 lg:justify-self-end"
            style={d(0.2)}
          >
            We work inside your firm&rsquo;s approved platforms and match software familiarity directly to your engagement.
          </p>
        </div>

        <div className="io mt-7 space-y-5 border-t border-line pt-7 sm:mt-9 sm:space-y-6 sm:pt-8">
          {PLATFORMS.map((group, idx) => (
            <div
              key={group.category}
              className="reveal grid gap-3 border-b border-line/70 pb-5 last:border-b-0 last:pb-0 sm:grid-cols-12 sm:items-center sm:gap-5 sm:pb-6"
              style={d(0.06 * idx)}
            >
              <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold sm:col-span-2">
                {group.category}
              </h3>
              <ul className="grid grid-cols-2 gap-2.5 sm:col-span-10 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.name} official website (opens in a new tab)`}
                      className="group relative flex min-h-[76px] w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[2px] border border-champagne/25 bg-[#f6f3ec] px-3 py-2.5 text-center shadow-[0_6px_24px_-16px_rgba(0,0,0,0.8)] transition-all duration-300 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.99] sm:min-h-[82px] sm:px-3.5 lg:hover:-translate-y-0.5 lg:hover:border-gold lg:hover:bg-white lg:hover:shadow-[0_12px_28px_-14px_rgba(217,185,122,0.45)]"
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-1.5 top-1 text-[10px] leading-none text-[#7a756c] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        &#8599;
                      </span>
                      {item.parentSuite ? (
                        <>
                          <img
                            src={item.logo}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className={`w-auto max-w-[82%] object-contain opacity-90 ${item.maxH ?? "max-h-[16px]"}`}
                          />
                          <span className="text-[0.74rem] font-semibold leading-tight tracking-[-0.01em] text-[#141817] sm:text-[0.78rem]">
                            {item.name}
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="flex min-h-[34px] w-full items-center justify-center gap-1.5">
                            <img
                              src={item.logo}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className={`w-auto max-w-full object-contain ${item.maxH ?? "max-h-[28px]"} ${
                                item.darken ? "brightness-0 opacity-90" : ""
                              } ${item.logoClass ?? ""}`}
                            />
                            {item.suffix && (
                              <span className="hidden text-[0.68rem] font-medium tracking-tight text-[#434645] sm:inline">
                                {item.suffix}
                              </span>
                            )}
                          </div>
                          <span className="text-[0.64rem] font-medium tracking-[0.02em] text-[#555755]">
                            {item.name}
                          </span>
                        </>
                      )}
                    </a>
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
