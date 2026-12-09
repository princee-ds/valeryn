import partnerImg from "../assets/partner.jpg";
import { Mark } from "./Logo";
import { Arrow, d } from "./ui";

export default function Partnership() {
  return (
    <section
      id="partnership"
      className="grain relative isolate flex min-h-[70svh] items-center overflow-hidden bg-black py-20 sm:min-h-[80vh] sm:pt-28 sm:pb-36 lg:min-h-[85vh] lg:pb-40"
      aria-labelledby="partnership-title"
    >
      {/* feathered mask ensures zero hard clip along top/bottom section seams */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden contain-paint"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 24%, black 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 24%, black 78%, transparent 100%)",
        }}
      >
        <img
          src={partnerImg}
          alt="Upward view of a glass skyscraper facade at dusk with converging geometric lines"
          loading="eager"
          decoding="async"
          data-parallax="34"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover opacity-[0.58] will-change-transform"
        />
        <Mark
          decorative
          className="pointer-events-none absolute left-1/2 top-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 text-champagne opacity-[0.045]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.68) 100%), linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 46%, #000000 100%)",
        }}
        aria-hidden
      />

      <div className="io mx-auto w-full max-w-[1200px] px-5 text-center sm:px-10">
        <p className="eyebrow reveal inline-flex items-center gap-3 sm:gap-4">
          <span className="h-px w-7 shrink-0 bg-warm/70 sm:w-10" />
          Partnership
          <span className="h-px w-7 shrink-0 bg-warm/70 sm:w-10" />
        </p>
        <h2 id="partnership-title" className="font-display mt-7 text-[clamp(2.55rem,11vw,10rem)] leading-[0.95] text-ivory sm:mt-10">
          <span className="mask-line" style={d(0.1)}>
            <span>Your Team,</span>
          </span>
          <span className="mask-line" style={d(0.25)}>
            <span className="champagne-text italic">Extended.</span>
          </span>
        </h2>
        <p className="reveal mx-auto mt-8 max-w-2xl text-base leading-[1.8] text-ivory/75 sm:mt-12 sm:text-lg sm:leading-[1.9]" style={d(0.4)}>
          Strong partnerships are built on clarity, consistency, and shared commitment. VALERYN works as an extension
          of your team to support the work that moves your practice forward.
        </p>
        <div className="reveal mt-9 sm:mt-12" style={d(0.5)}>
          <a href="#contact" className="btn-primary">
            Let&rsquo;s Build Together <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
