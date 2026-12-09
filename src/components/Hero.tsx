import { useEffect, useRef, useState } from "react";
import heroBg from "../assets/hero-nyc.jpg";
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
          className="h-full w-full scale-[1.10] object-cover object-[center_32%] opacity-[0.68] will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.34) 100%), linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 28%, rgba(0,0,0,0.58) 74%, #000000 100%)",
          }}
        />
        <div className="absolute inset-0 bg-black/30 lg:hidden" />
      </div>

      {/* ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[8%] -z-10 h-[90vh] w-[90vh] rounded-full opacity-[0.16]"
        style={{ background: "radial-gradient(closest-side, #e8d6bd, transparent 70%)" }}
      />
      {/* structural hairlines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-14">
        <div className="relative h-full">
          {[0, 25, 50, 75, 100].map((p) => (
            <div
              key={p}
              className={cn("draw-y absolute top-0 h-full w-px bg-champagne/[0.07]", r)}
              style={{ left: `${p}%`, "--d": `${0.2 + p / 200}s` } as React.CSSProperties}
            />
          ))}
        </div>
      </div>

      {/* ambient mark for tablet & mobile */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[16%] top-[16%] -z-10 w-[76vw] max-w-[440px] opacity-[0.07] sm:-right-[18%] sm:top-[12%] sm:max-w-[560px] sm:opacity-[0.085] lg:hidden"
      >
        <Mark animated decorative delay={0.4} className="h-auto w-full text-champagne" />
      </div>

      {/* growth bars — five-step ascent */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 -z-10 flex h-[48%] w-full items-end justify-end gap-[3.5vw] pr-[5vw] sm:h-[58%] sm:w-[62%] sm:gap-[3.2vw] sm:pr-[6vw] lg:h-[62%] lg:w-[48%]",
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
              A Delivery Partner Built for CPA Firms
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
              Experienced execution support for U.S. CPA firms across audit, review, compilation, and US tax
              engagements — delivered within your methodology, systems, and review standards.
            </p>

            <div
              className={cn("reveal mt-7 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4", r)}
              style={{ "--d": "1.05s" } as React.CSSProperties}
            >
              <a
                href="#contact"
                onClick={() => announceInterest("Dedicated Capacity")}
                className="btn-primary justify-between sm:justify-start"
              >
                Discuss Your Capacity Needs <Arrow />
              </a>
              <a href="#services" className="btn-ghost justify-center sm:justify-start">
                Explore Our Services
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
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-6 sm:px-10 sm:pb-8 xl:px-14">
        <div
          className={cn("reveal flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pt-6", r)}
          style={{ "--d": "1.3s" } as React.CSSProperties}
        >
          <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-champagne sm:text-[0.72rem] sm:tracking-[0.34em] xl:tracking-[0.42em]">
            Precision <span className="mx-1 text-warm sm:mx-2">&bull;</span> Partnership <span className="mx-1 text-warm sm:mx-2">&bull;</span> Progress
          </p>
          <div className="flex items-center gap-4 text-[0.6rem] uppercase tracking-[0.22em] text-muted sm:gap-6 sm:text-[0.65rem] sm:tracking-[0.3em]">
            <span>Align</span>
            <span className="h-px w-4 bg-line sm:w-6" />
            <span>Execute</span>
            <span className="h-px w-4 bg-line sm:w-6" />
            <span>Scale</span>
          </div>
          <a href="#about" aria-label="Scroll to introduction" className="hidden min-h-[44px] items-center gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-muted transition-colors hover:text-champagne md:flex">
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
