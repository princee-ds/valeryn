import { useEffect, useState } from "react";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;
const lockSources = new Set<string>();
const scrollSubscribers = new Set<(scrollY: number) => void>();

export function setScrollLocked(source: string, locked: boolean) {
  if (locked) {
    lockSources.add(source);
  } else {
    lockSources.delete(source);
  }
  if (!lenisInstance) return;
  if (lockSources.size > 0) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

/** Initializes global Lenis smooth scrolling, anchor navigation, and background parallax. */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    const updateParallax = () => {
      if (reduced || parallaxEls.length === 0) return;
      const vh = window.innerHeight || 1;
      for (const el of parallaxEls) {
        const container = el.closest("section") ?? el.parentElement;
        if (!container) continue;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const centerProgress = (rect.top + rect.height / 2 - vh / 2) / ((vh + rect.height) / 2);
        const range = Number(el.dataset.parallax || 40);
        const scale = Number(el.dataset.scale || 1.12);
        const y = -centerProgress * range;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale})`;
      }
    };

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -72, force: true },
      respectReducedMotion: true,
    });

    lenisInstance = lenis;
    if (lockSources.size > 0) lenis.stop();

    updateParallax();
    const off = lenis.on("scroll", (instance) => {
      scrollSubscribers.forEach((cb) => cb(instance.scroll));
      updateParallax();
    });

    window.addEventListener("resize", updateParallax, { passive: true });

    return () => {
      off();
      window.removeEventListener("resize", updateParallax);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);
}

/** Adds `.in` to any `.reveal, .io, .draw-x, .draw-y` element once it enters the viewport. */
export function useRevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal, .io, .draw-x, .draw-y");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = (scrollY?: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY ?? window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 24);
        setProgress(h > 0 ? Math.min(1, Math.max(0, y / h)) : 0);
      });
    };

    const onNative = () => update();
    const onLenis = (y: number) => update(y);

    update();
    scrollSubscribers.add(onLenis);
    window.addEventListener("scroll", onNative, { passive: true });
    window.addEventListener("resize", onNative);

    return () => {
      scrollSubscribers.delete(onLenis);
      window.removeEventListener("scroll", onNative);
      window.removeEventListener("resize", onNative);
      cancelAnimationFrame(raf);
    };
  }, []);

  return { scrolled, progress };
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}
