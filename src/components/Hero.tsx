import { useEffect, useRef, useState } from "react";
import heroBg from "../assets/hero-nyc.webp";
import { Mark } from "./Logo";
import { announceInterest } from "./ui";
import { cn } from "../utils/cn";

const Arrow = () => (
  <svg className="arrow" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
    <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export default function Hero() {
  const [ready, setReady] = useState(false);
  const markRef = useRef<HTMLDivElement>(null);
  const moveRafRef = useRef(0);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 150);
    return () => {
      clearTimeout(t);
      if (moveRafRef.current) window.cancelAnimationFrame(moveRafRef.current);
    };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const cx = e.clientX;
    const cy = e.clientY;
    if (moveRafRef.current) return;
    moveRafRef.current = window.requestAnimationFrame(() => {
      moveRafRef.current = 0;
      const el = markRef.current;
      if (!el) return;
      const x = (cx / (window.innerWidth || 1) - 0.5) * 2;
      const y = (cy / (window.innerHeight || 1) - 0.5) * 2;
      el.style.transform = `translate3d(${(x * -14).toFixed(1)}px, ${(y * -10).toFixed(1)}px, 0)`;
    });
  };

  const r = ready ? "in" : "";

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black"
    >
      {/* architectural background + directional gradient scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden contain-paint">
        <img
          src={heroBg}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          data-parallax="36"
          data-scale="1.10"
          className="h-full w-full scale-[1.10] object-cover object-[center_32%] opacity-[0.76] will-change-transform lg:opacity-[0.68]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.34) 100%), linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 28%, rgba(0,0,0,0.58) 74%, #000000 100%)",
          }}
        />
        <div className="absolute inset-0 bg-black/15 lg:hidden" />
      </div>

      {/* ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[8%] -z-10 h-[72vw] w-[72vw] rounded-full opacity-[0.14] lg:h-[90vh] lg:w-[90vh] lg:opacity-[0.16]"
        style={{ background: "radial-gradient(closest-side, #e8d6bd, transparent 70%)" }}
      />

      {/* ambient mark for tablet & mobile */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] top-[14%] -z-10 w-[72vw] max-w-[380px] opacity-[0.06] sm:-right-[16%] sm:top-[12%] sm:max-w-[520px] sm:opacity-[0.08] lg:hidden"
      >
        <Mark animated decorative delay={0.4} className="h-auto w-full text-champagne" />
      </div>

      {/* growth bars — five-step ascent (desktop editorial composition) */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 -z-10 hidden items-end justify-end lg:flex lg:h-[62%] lg:w-[48%] lg:gap-[3.2vw] lg:pr-[6vw]",
          ready && "mark-in",
        )}
      >
        {[26, 42, 58, 78, 100].map((h, i) => (
          <div
            key={i}
            className="bar w-px"
            style={{
              height: `${h}%`,
              "--d": `${0.9 + i * 0.16}s`,
              background: "linear-gradient(to top, rgba(232,214,189,0.55), rgba(232,214,189,0))",
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pb-7 pt-24 sm:px-10 sm:pb-10 sm:pt-32 lg:pt-32 xl:px-14 xl:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className={cn("eyebrow reveal mb-5 flex items-center gap-3 sm:mb-8 sm:gap-4", r)} style={{ "--d": "0.1s" } as React.CSSProperties}>
              <span className="h-px w-8 shrink-0 bg-warm sm:w-10" />
              Offshore Delivery Partner for U.S. CPA Firms
            </p>

            <h1
              className={cn(
                "font-display text-[clamp(2.25rem,8.8vw,3.4rem)] text-ivory sm:text-[clamp(2.9rem,6.8vw,5.4rem)] lg:text-[clamp(2.9rem,6.0vw,5.3rem)] xl:text-[clamp(2.9rem,7.4vw,7.2rem)]",
                r,
              )}
            >
              <span className="mask-line" style={{ "--d": "0.25s" } as React.CSSProperties}>
                <span>Your Practice.</span>
              </span>
              <span className="mask-line" style={{ "--d": "0.4s" } as React.CSSProperties}>
                <span>Our Expertise.</span>
              </span>
              <span className="mask-line" style={{ "--d": "0.55s" } as React.CSSProperties}>
                <span className="champagne-text italic">One Extended Team.</span>
              </span>
            </h1>

            <p
              className={cn("reveal mt-6 max-w-xl text-[0.95rem] leading-[1.75] text-muted sm:mt-9 sm:text-lg sm:leading-[1.85]", r)}
              style={{ "--d": "0.9s" } as React.CSSProperties}
            >
              Audit, accounting, review, and U.S. tax execution support within your firm&rsquo;s existing systems
              and review process &mdash; aligned to your workflow, not a one-size-fits-all staffing model.
            </p>

            <div
              className={cn("reveal mt-7 flex flex-col items-start gap-2.5 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7", r)}
              style={{ "--d": "1.05s" } as React.CSSProperties}
            >
              <a
                href="#contact"
                onClick={() => announceInterest("Dedicated Capacity")}
                className="btn-primary"
              >
                Discuss Your Capacity Needs <Arrow />
              </a>
              <a href="#approach" className="btn-ghost">
                Explore Our Approach
              </a>
            </div>
          </div>

          {/* mark composition */}
          <div className="relative hidden lg:col-span-5 lg:block" aria-hidden={false}>
            <div className="relative mx-auto aspect-square w-full max-w-[560px]">
              <div
                className="absolute inset-[-6%] rounded-full border border-champagne/10 xl:inset-[-8%]"
                style={{ animation: "slow-spin 120s linear infinite" }}
              >
                <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/70" />
              </div>
              <div className="absolute inset-[-15%] rounded-full border border-champagne/[0.06] xl:inset-[-22%]" />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-6 -z-10 rounded-full opacity-[0.18]"
                style={{ background: "radial-gradient(closest-side, #e8d6bd, transparent 72%)" }}
              />
              <div ref={markRef} className="h-full w-full will-change-transform transition-transform duration-[1200ms] ease-out">
                <Mark
                  animated
                  delay={0.5}
                  className="h-full w-full text-champagne"
                  title="VALERYN emblem — a geometric bird in flight within a circle"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom strip */}
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-5 sm:px-10 sm:pb-8 xl:px-14">
        <div
          className={cn("reveal flex flex-col gap-3 border-t border-line/60 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:border-t-0 sm:pt-6", r)}
          style={{ "--d": "1.3s" } as React.CSSProperties}
        >
          <p className="text-[0.6rem] font-medium uppercase tracking-[0.14em] text-champagne min-[375px]:whitespace-nowrap sm:text-[0.66rem] sm:tracking-[0.22em] lg:text-[0.72rem] lg:tracking-[0.34em] xl:tracking-[0.42em]">
            Precision <span className="mx-1 text-warm sm:mx-1.5 lg:mx-2">&bull;</span> Partnership <span className="mx-1 text-warm sm:mx-1.5 lg:mx-2">&bull;</span> Progress
          </p>
          <div className="flex flex-wrap items-center gap-3 text-[0.625rem] uppercase tracking-[0.18em] text-muted min-[375px]:flex-nowrap sm:gap-5 sm:text-[0.65rem] sm:tracking-[0.28em] lg:gap-6 lg:tracking-[0.3em]">
            <span>Align</span>
            <span className="h-px w-4 bg-line sm:w-5 lg:w-6" />
            <span>Execute</span>
            <span className="h-px w-4 bg-line sm:w-5 lg:w-6" />
            <span>Scale</span>
          </div>
          <a href="#about" aria-label="Scroll to introduction" className="hidden min-h-[44px] items-center gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-muted transition-colors hover:text-champagne lg:flex">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-0 bg-champagne" style={{ animation: "scroll-cue 2.8s var(--ease-lux) infinite" }} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
