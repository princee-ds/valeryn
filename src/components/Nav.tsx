import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { setScrollLocked, useActiveSection, useScrollState } from "../hooks";
import { cn } from "../utils/cn";

export const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Our Approach", href: "#approach", id: "approach" },
  { label: "Insights", href: "#insights", id: "insights" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const SECTION_IDS = ["home", "about", "services", "insights", "approach", "partnership", "contact"];

export default function Nav() {
  const progressRef = useRef<HTMLDivElement>(null);
  const { scrolled } = useScrollState(progressRef);
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    setScrollLocked("mobile-nav", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setScrollLocked("mobile-nav", false);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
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
          "mx-auto flex max-w-[1500px] items-center justify-between px-6 sm:px-10 lg:px-14 transition-[height] duration-700 ease-[var(--ease-lux)]",
          scrolled ? "h-[68px]" : "h-[88px]",
        )}
      >
        <a href="#home" aria-label="VALERYN — home" className="relative z-50 shrink-0">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 xl:gap-11 lg:flex">
          {NAV_ITEMS.map((n) => (
            <a key={n.id} href={n.href} className="nav-link" data-active={active === n.id}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden border border-champagne/50 px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-champagne transition-all duration-500 hover:bg-champagne hover:text-black sm:inline-block"
          >
            Let&rsquo;s Talk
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
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-black px-6 pb-10 pt-28 transition-all duration-700 ease-[var(--ease-lux)] sm:px-10 lg:hidden",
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
              className="font-display flex items-baseline gap-5 border-b border-line py-4 text-4xl text-ivory transition-all duration-700 hover:text-champagne sm:text-5xl"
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
        <div className="flex flex-col gap-6">
          <a href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="btn-primary justify-center">
            Let&rsquo;s Talk
          </a>
          <p className="eyebrow text-center">Precision &bull; Partnership &bull; Progress</p>
        </div>
      </div>
    </header>
  );
}
