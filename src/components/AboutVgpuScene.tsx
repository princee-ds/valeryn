import { useEffect, useRef, useState } from "react";
import { clock, effect, frame, frameLoop, init, surface, type FrameLoopHandle } from "vgpu";
import valerynCoreShader from "../shaders/valerynCore.wgsl";
import { Mark } from "./Logo";

const DEFAULT_MOUSE_X = 0.54;
const DEFAULT_MOUSE_Y = 0.44;

/**
 * Fallback architectural SVG visual rendered cleanly when WebGPU is unavailable
 * or while the WebGPU pipeline warms up on mount.
 */
function ArchitecturalFallback({ label }: { label: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080706]"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(232,214,189,0.14) 0%, rgba(12,10,9,0.4) 48%, rgba(7,6,5,0.96) 100%)",
        }}
      />

      {/* Orbital brass meridian rings */}
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="champagneStroke" x1="60" y1="80" x2="340" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5e7cf" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#c8ae8a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8f724d" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="pillarFill" x1="200" y1="110" x2="200" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b1815" />
            <stop offset="100%" stopColor="#080706" />
          </linearGradient>
        </defs>

        <g transform="translate(200 245)">
          <ellipse rx="145" ry="52" transform="rotate(-24)" stroke="url(#champagneStroke)" strokeWidth="1" />
          <ellipse rx="118" ry="42" transform="rotate(32)" stroke="url(#champagneStroke)" strokeWidth="0.9" opacity="0.7" />
          <circle r="158" stroke="#c8ae8a" strokeOpacity="0.18" strokeDasharray="3 7" />

          {/* Architectural Obsidian Monoliths */}
          <rect x="-82" y="-36" width="38" height="122" rx="3" fill="url(#pillarFill)" stroke="#c8ae8a" strokeOpacity="0.24" />
          <rect x="-22" y="-76" width="44" height="162" rx="3" fill="url(#pillarFill)" stroke="#e8d6bd" strokeOpacity="0.42" />
          <rect x="44" y="-52" width="38" height="138" rx="3" fill="url(#pillarFill)" stroke="#c8ae8a" strokeOpacity="0.24" />

          {/* Keystone diamond */}
          <polygon points="0,-138 14,-116 0,-94 -14,-116" fill="#e8d6bd" fillOpacity="0.85" />
        </g>
      </svg>

      <span className="sr-only">{label}</span>
    </div>
  );
}

export default function AboutVgpuScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  // Pointer & interaction state stored in refs so frameLoop never triggers React re-renders
  const interactionRef = useRef({
    targetX: DEFAULT_MOUSE_X,
    targetY: DEFAULT_MOUSE_Y,
    targetHover: 0,
    curX: DEFAULT_MOUSE_X,
    curY: DEFAULT_MOUSE_Y,
    curHover: 0,
    simTime: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
      setStatus("fallback");
      return;
    }

    let disposed = false;
    let loop: FrameLoopHandle | undefined;
    let gpu: Awaited<ReturnType<typeof init>> | undefined;
    let unsubResize: (() => void) | undefined;
    let unsubError: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let isInView = true;

    const syncLoop = (
      gpuCtx: Awaited<ReturnType<typeof init>>,
      canvasSurface: ReturnType<typeof surface>,
      fx: ReturnType<typeof effect>
    ) => {
      const shouldRun = !disposed && !prefersReduced && isInView && document.visibilityState === "visible";

      if (!shouldRun) {
        loop?.stop();
        loop = undefined;
        return;
      }

      if (loop) return;

      const tClock = clock(gpuCtx);
      let firstAfterResume = true;

      loop = frameLoop(gpuCtx, (f) => {
        const dt = firstAfterResume ? 0.016 : Math.min(Math.max(tClock.deltaTime, 0.001), 0.05);
        firstAfterResume = false;

        const st = interactionRef.current;
        st.simTime += dt;

        // Oiled luxury damping
        st.curX += (st.targetX - st.curX) * 0.075;
        st.curY += (st.targetY - st.curY) * 0.075;
        st.curHover += (st.targetHover - st.curHover) * 0.065;

        fx.set({
          params: {
            mouse: [st.curX, st.curY],
            texel: canvasSurface.texelSize,
            time: st.simTime,
            hover: st.curHover,
            scroll: 0,
            reduced: 0,
          },
        });
        f.pass(canvasSurface, fx);
      });
    };

    const onVisibilityChange = () => {
      if (gpu && activeSurface && activeFx) {
        syncLoop(gpu, activeSurface, activeFx);
      }
    };

    let activeSurface: ReturnType<typeof surface> | undefined;
    let activeFx: ReturnType<typeof effect> | undefined;

    void (async () => {
      try {
        gpu = await init({
          powerPreference: "high-performance",
          label: "valeryn-about-monolith",
        });

        if (disposed) {
          gpu.dispose();
          return;
        }

        unsubError = gpu.onError(() => {
          if (!disposed) {
            loop?.stop();
            loop = undefined;
            setStatus("fallback");
          }
        });

        const canvasSurface = surface(gpu, canvas, {
          dpr: [1, 1.75],
          clearColor: [0.03, 0.026, 0.022, 1],
          label: "valeryn-about-surface",
        });
        activeSurface = canvasSurface;

        const fx = effect(gpu, valerynCoreShader, {
          label: "valeryn-core-raymarch",
          set: {
            params: {
              mouse: [DEFAULT_MOUSE_X, DEFAULT_MOUSE_Y],
              texel: canvasSurface.texelSize,
              time: 0,
              hover: 0,
              scroll: 0,
              reduced: prefersReduced ? 1 : 0,
            },
          },
        });
        activeFx = fx;

        await fx.compile(canvasSurface);
        if (disposed) {
          gpu.dispose();
          return;
        }

        unsubResize = canvasSurface.onResize(() => {
          fx.set({ params: { texel: canvasSurface.texelSize } });
          if (prefersReduced && gpu) {
            frame(gpu, (f) => {
              const st = interactionRef.current;
              fx.set({
                params: {
                  mouse: [st.curX, st.curY],
                  texel: canvasSurface.texelSize,
                  time: 0,
                  hover: 0,
                  scroll: 0,
                  reduced: 1,
                },
              });
              f.pass(canvasSurface, fx);
            });
          }
        });

        // Paint an immediate crisp opening frame before starting frameLoop
        frame(gpu, (f) => {
          f.pass(canvasSurface, fx);
        });

        setStatus("ready");

        observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            isInView = entry.isIntersecting;
            if (gpu && activeSurface && activeFx) {
              syncLoop(gpu, activeSurface, activeFx);
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(container);
        document.addEventListener("visibilitychange", onVisibilityChange);

        syncLoop(gpu, canvasSurface, fx);
      } catch {
        if (!disposed) {
          setStatus("fallback");
        }
        gpu?.dispose();
        gpu = undefined;
      }
    })();

    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer?.disconnect();
      unsubResize?.();
      unsubError?.();
      loop?.stop();
      loop = undefined;
      activeSurface?.dispose();
      gpu?.dispose();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    interactionRef.current.targetX = x;
    interactionRef.current.targetY = y;
    interactionRef.current.targetHover = 1;
  };

  const handlePointerLeave = () => {
    interactionRef.current.targetX = DEFAULT_MOUSE_X;
    interactionRef.current.targetY = DEFAULT_MOUSE_Y;
    interactionRef.current.targetHover = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative aspect-[4/5] w-full overflow-hidden border border-line bg-[#080706] select-none"
    >
      {/* WebGPU Live 3D Surface */}
      <canvas
        ref={canvasRef}
        className={`block h-full w-full transition-opacity duration-700 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Fallback architectural sculpture (also bridges initial shader compile smoothly) */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          status === "ready" ? "opacity-0" : "opacity-100"
        }`}
      >
        <ArchitecturalFallback label="VALERYN Architectural Monolith" />
      </div>

      {/* Top institutional chrome header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between border-b border-line/60 px-6 pb-4 pt-6 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_8px_rgba(232,214,189,0.55)]"
            aria-hidden="true"
          />
          <span className="text-[0.62rem] uppercase tracking-[0.32em] text-warm">
            Core Architecture
          </span>
        </div>
        <span className="font-serif text-sm italic text-champagne/85">
          {status === "ready" ? "Interactive 3D" : "Architectural"}
        </span>
      </div>

      {/* Bottom edge scrim + signature */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-line/50 px-6 pb-6 pt-12 sm:px-8 sm:pb-7"
        style={{
          background:
            "linear-gradient(to top, rgba(7,6,5,0.94) 0%, rgba(7,6,5,0.55) 55%, rgba(7,6,5,0) 100%)",
        }}
      >
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.35em] text-champagne">
            Structure &bull; Clarity &bull; Consistency
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted transition-colors duration-300 group-hover:text-ivory/80">
            {status === "ready"
              ? "Dragless 3D perspective — move cursor to orbit."
              : "Defined scope, standardized indexing, clean review trails."}
          </p>
        </div>

        <Mark className="h-8 w-8 shrink-0 text-champagne/80 transition-transform duration-500 group-hover:scale-105" />
      </div>
    </div>
  );
}
