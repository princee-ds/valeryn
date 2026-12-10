import { useEffect, useRef, useState, type RefObject } from "react";
import Lenis from "lenis";

type ParallaxEntry = {
  el: HTMLElement;
  container: HTMLElement;
  top: number;
  height: number;
  range: number;
  scale: number;
  lastY: number;
};

let lenisInstance: Lenis | null = null;
let cachedMaxScroll = 0;
let lastLenisTick = 0;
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
 * Combines Lenis weighted inertia smooth scroll with cached,
 * zero-reflow scroll-linked background parallax and upfront image decode.
 */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchPointer = window.matchMedia("(pointer: coarse)").matches;
    const parallaxMq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const parallaxNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let entries: ParallaxEntry[] = [];
    let viewportHeight = window.innerHeight || 1;
    let currentScroll = window.scrollY;
    let measureRaf = 0;

    // Quietly decode background images on idle so scrolling past Hero never stalls on first texture upload
    const decodeEagerImages = () => {
      document.querySelectorAll<HTMLImageElement>('img[loading="eager"]').forEach((img) => {
        if (!img.complete) return;
        img.decode?.().catch(() => {});
      });
    };
    const idleTimer =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(decodeEagerImages, { timeout: 1200 })
        : window.setTimeout(decodeEagerImages, 200);

    const measure = () => {
      viewportHeight = window.innerHeight || 1;
      cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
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
            lastY: Number.NaN,
          };
        })
        .filter((item): item is ParallaxEntry => item !== null);
    };

    const applyParallax = (scrollY: number) => {
      if (reduced || entries.length === 0) return;
      if (!parallaxMq.matches) {
        for (const item of entries) {
          if (!Number.isNaN(item.lastY)) {
            item.lastY = Number.NaN;
            item.el.style.transform = "";
          }
        }
        return;
      }
      for (const item of entries) {
        const relTop = item.top - scrollY;
        const relBottom = relTop + item.height;
        if (relBottom < -120 || relTop > viewportHeight + 120) continue;
        const centerProgress =
          (relTop + item.height / 2 - viewportHeight / 2) / ((viewportHeight + item.height) / 2);
        const y = Math.round(-centerProgress * item.range * 10) / 10;
        if (y === item.lastY) continue;
        item.lastY = y;
        item.el.style.transform = `translate3d(0, ${y}px, 0) scale(${item.scale})`;
      }
    };

    // Keep native OS touch momentum scrolling on phones/tablets; reserve Lenis for fine desktop pointers
    const lenis =
      !isTouchPointer && !reduced
        ? new Lenis({
            lerp: 0.08,
            wheelMultiplier: 0.95,
            smoothWheel: true,
            autoRaf: true,
            anchors: { offset: window.innerWidth < 640 ? -64 : -72, force: true },
            respectReducedMotion: true,
          })
        : null;

    lenisInstance = lenis;
    if (lenis && lockSources.size > 0) lenis.stop();

    measure();
    applyParallax(currentScroll);

    const scheduleMeasure = () => {
      if (measureRaf) return;
      measureRaf = window.requestAnimationFrame(() => {
        measureRaf = 0;
        measure();
        applyParallax(lenis ? lenis.scroll : window.scrollY);
      });
    };

    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(document.documentElement);

    const off = lenis
      ? lenis.on("scroll", (instance) => {
          lastLenisTick = performance.now();
          currentScroll = instance.scroll;
          applyParallax(currentScroll);
          scrollCallbacks.forEach((cb) => cb(currentScroll, instance.progress));
        })
      : () => {};

    window.addEventListener("resize", scheduleMeasure, { passive: true });

    return () => {
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleTimer);
      } else {
        window.clearTimeout(idleTimer);
      }
      if (measureRaf) window.cancelAnimationFrame(measureRaf);
      off();
      ro.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      lenis?.destroy();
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
      { threshold: 0.02, rootMargin: "0px 0px -3% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/**
 * Tracks header scrolled boolean with zero React re-renders and zero DOM layout reads
 * during scroll, deduplicating Lenis vs native scroll events.
 */
export function useScrollState(progressRef?: RefObject<HTMLDivElement | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastProgress = -1;

    const sync = (scrollY: number, progress?: number) => {
      const nextScrolled = scrollY > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (progressRef?.current) {
        const p =
          progress ??
          (cachedMaxScroll > 0 ? Math.min(1, Math.max(0, scrollY / cachedMaxScroll)) : 0);
        if (Math.abs(p - lastProgress) > 0.0002) {
          lastProgress = p;
          progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
      }
    };

    const onLenis = (y: number, p: number) => sync(y, p);
    const onNative = () => {
      // Skip duplicate native scroll work when Lenis just drove this frame
      if (lenisInstance && performance.now() - lastLenisTick < 32) return;
      sync(window.scrollY);
    };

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

const FOCUSABLE_SELECTOR =
  'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

/**
 * Traps keyboard Tab navigation within `containerRef` while `active` is true,
 * handles Escape, and restores focus to the previously active trigger on close.
 */
export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onEscape?: () => void,
) {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const container = containerRef.current;

    const getFocusable = () => {
      if (!container) return [];
      return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
        const style = window.getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      });
    };

    const focusInit = window.requestAnimationFrame(() => {
      const target = containerRef.current;
      if (!target) return;
      if (target.contains(document.activeElement)) return;
      const items = getFocusable();
      if (items.length > 0) items[0].focus();
      else target.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onEscapeRef.current?.();
        return;
      }
      const target = containerRef.current;
      if (e.key !== "Tab" || !target) return;
      const items = getFocusable();
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !target.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusInit);
      window.removeEventListener("keydown", onKeyDown);
      if (prevFocused && typeof prevFocused.focus === "function") {
        prevFocused.focus();
      }
    };
  }, [active, containerRef]);
}
