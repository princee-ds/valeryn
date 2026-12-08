import { useEffect, useState, type RefObject } from "react";
import Lenis from "lenis";

type ParallaxEntry = {
  el: HTMLElement;
  container: HTMLElement;
  top: number;
  height: number;
  range: number;
  scale: number;
};

let lenisInstance: Lenis | null = null;
const lockSources = new Set<string>();
const scrollCallbacks = new Set<(scrollY: number, progress: number) => void>();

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

/**
 * Combines Lenis weighted inertia smooth scroll (Option A) with cached,
 * zero-reflow scroll-linked background parallax (Option B).
 */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parallaxNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let entries: ParallaxEntry[] = [];
    let viewportHeight = window.innerHeight || 1;
    let currentScroll = window.scrollY;

    const measure = () => {
      viewportHeight = window.innerHeight || 1;
      const scrollY = lenisInstance ? lenisInstance.scroll : window.scrollY;
      entries = parallaxNodes
        .map((el) => {
          const container = (el.closest("section") ?? el.parentElement) as HTMLElement | null;
          if (!container) return null;
          const rect = container.getBoundingClientRect();
          return {
            el,
            container,
            top: rect.top + scrollY,
            height: rect.height,
            range: Number(el.dataset.parallax || 34),
            scale: Number(el.dataset.scale || 1.1),
          };
        })
        .filter((item): item is ParallaxEntry => item !== null);
    };

    const applyParallax = (scrollY: number) => {
      if (reduced || entries.length === 0) return;
      for (const item of entries) {
        const relTop = item.top - scrollY;
        const relBottom = relTop + item.height;
        if (relBottom < -140 || relTop > viewportHeight + 140) continue;
        const centerProgress =
          (relTop + item.height / 2 - viewportHeight / 2) / ((viewportHeight + item.height) / 2);
        const y = -centerProgress * item.range;
        item.el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${item.scale})`;
      }
    };

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -72, force: true },
      respectReducedMotion: true,
    });

    lenisInstance = lenis;
    if (lockSources.size > 0) lenis.stop();

    measure();
    applyParallax(currentScroll);

    const ro = new ResizeObserver(() => {
      measure();
      applyParallax(lenis.scroll);
    });
    ro.observe(document.documentElement);

    const off = lenis.on("scroll", (instance) => {
      currentScroll = instance.scroll;
      applyParallax(currentScroll);
      scrollCallbacks.forEach((cb) => cb(currentScroll, instance.progress));
    });

    const onResize = () => {
      measure();
      applyParallax(lenis.scroll);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      off();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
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

/**
 * Tracks header scrolled boolean with zero React re-renders during scroll,
 * updating the progress hairline bar directly via DOM ref.
 */
export function useScrollState(progressRef?: RefObject<HTMLDivElement | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sync = (scrollY: number, progress?: number) => {
      const nextScrolled = scrollY > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (progressRef?.current) {
        const p =
          progress ??
          (() => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            return h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
          })();
        progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    };

    const onLenis = (y: number, p: number) => sync(y, p);
    const onNative = () => sync(window.scrollY);

    sync(window.scrollY);
    scrollCallbacks.add(onLenis);
    window.addEventListener("scroll", onNative, { passive: true });
    window.addEventListener("resize", onNative, { passive: true });

    return () => {
      scrollCallbacks.delete(onLenis);
      window.removeEventListener("scroll", onNative);
      window.removeEventListener("resize", onNative);
    };
  }, [progressRef]);

  return { scrolled };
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
