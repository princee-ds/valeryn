import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { setScrollLocked, useActiveSection, useFocusTrap, useScrollState } from "../hooks";
import { cn } from "../utils/cn";

export const NAV_ITEMS = [
  { label: "Who we are", href: "#about", id: "about" },
  { label: "What we do", href: "#services", id: "services" },
  { label: "Why choose us", href: "#insights", id: "insights" },
  { label: "How we work", href: "#approach", id: "approach" },
];

const SECTION_IDS = [
  "home",
  "about",
  "services",
  "tiers",
  "experience",
  "insights",
  "software",
  "approach",
  "leadership",
  "partnership",
  "contact",
];

const SECTION_TO_NAV: Record<string, string> = {
  home: "",
  about: "about",
  services: "services",
  tiers: "services",
  experience: "services",
  insights: "insights",
  software: "insights",
  leadership: "insights",
  approach: "approach",
  partnership: "approach",
  contact: "contact",
};

export default function Nav() {
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { scrolled } = useScrollState(progressRef);
  const activeSection = useActiveSection(SECTION_IDS);
  const active = SECTION_TO_NAV[activeSection] ?? "";
  const isContactActive = active === "contact";
  const [open, setOpen] = useState(false);
  const closeMenu = useCallback(() => setOpen(false), []);

  useFocusTrap(open, headerRef, closeMenu);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    setScrollLocked("mobile-nav", open);
    return () => {
      document.body.style.overflow = "";
      setScrollLocked("mobile-nav", false);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* GPU-isolated backdrop bar so scrolling past 24px fades smoothly without backdrop-blur pop */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 border-b border-line bg-black/82 backdrop-blur-md transition-opacity duration-700 ease-[var(--ease-lux)] will-change-[opacity]",
          scrolled || open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        className={cn(
          "mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 transition-[height] duration-700 ease-[var(--ease-lux)] sm:px-10 xl:px-14",
          scrolled ? "h-[64px] sm:h-[68px]" : "h-[72px] sm:h-[88px]",
        )}
      >
        <a
          href="#home"
          aria-label="VALERYN — home"
          className="relative z-50 inline-flex min-h-[44px] shrink-0 items-center"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-10 2xl:gap-12">
          {NAV_ITEMS.map((n) => (
            <a key={n.id} href={n.href} className="nav-link" data-active={active === n.id}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            href="#contact"
            aria-current={isContactActive ? "true" : undefined}
            className={cn(
              "hidden whitespace-nowrap border px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] transition-all duration-500 sm:inline-flex sm:min-h-[44px] sm:items-center xl:px-5 xl:py-2.5 xl:text-[0.68rem] xl:tracking-[0.22em]",
              isContactActive
                ? "border-gold bg-gold/20 text-ivory hover:bg-champagne hover:text-black"
                : "border-champagne/55 bg-champagne/[0.08] text-champagne hover:border-champagne hover:bg-champagne hover:text-black",
            )}
          >
            Book a call
          </a>
          <button
            type="button"
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-7">
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-champagne transition-all duration-500",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-champagne transition-all duration-500",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* scroll progress hairline */}
      <div
        ref={progressRef}
        className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-champagne/70 will-change-transform"
        style={{ transform: "scaleX(0)" }}
        aria-hidden
      />

      {/* mobile menu */}
      <div
        id="mobile-menu"
        role={open ? "dialog" : undefined}
        aria-modal={open ? "true" : undefined}
        aria-label={open ? "Mobile navigation" : undefined}
        className={cn(
          "fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between overflow-y-auto overscroll-contain bg-black px-5 pb-8 pt-20 transition-all duration-700 ease-[var(--ease-lux)] sm:px-10 sm:pb-10 sm:pt-28 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV_ITEMS.map((n, i) => (
            <a
              key={n.id}
              href={n.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="font-display flex min-h-[52px] items-baseline gap-4 border-b border-line py-3.5 text-[clamp(1.65rem,7.2vw,2.5rem)] text-ivory transition-all duration-700 hover:text-champagne sm:gap-5 sm:py-4 sm:text-5xl"
              style={{
                transform: open ? "none" : "translateY(20px)",
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${0.1 + i * 0.06}s` : "0s",
              }}
            >
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-warm">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-4 border-t border-line/70 pt-6 sm:gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.62rem] uppercase tracking-[0.22em] text-muted">
            <span>Dedicated CPA Delivery</span>
            <span className="text-warm">Audit &middot; Review &middot; Tax</span>
          </div>
          <a href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="btn-primary justify-center">
            Book a call
          </a>
          <p className="eyebrow text-center">Precision &bull; Partnership &bull; Progress</p>
        </div>
      </div>
    </header>
  );
}
