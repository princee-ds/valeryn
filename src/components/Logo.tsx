import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

/* Geometric bird mark — rebuilt as vector from the VALERYN identity.
   Coordinates share one viewBox so proportions are never altered. */

type Shard = { pts: string; tx: number; ty: number; d: number };

const SHARDS: Shard[] = [
  // left wing
  { pts: "322,97 692,318 692,360 408,266", tx: -60, ty: -30, d: 0.1 },
  { pts: "360,272 695,380 697,426 495,424", tx: -60, ty: -10, d: 0.18 },
  { pts: "463,445 699,446 700,490 595,540", tx: -50, ty: 0, d: 0.26 },
  { pts: "585,565 703,513 712,643", tx: -40, ty: 10, d: 0.34 },
  // body
  { pts: "712,340 943,683 733,650", tx: 0, ty: 30, d: 0.3 },
  { pts: "730,673 932,700 684,800", tx: 0, ty: 40, d: 0.42 },
  // tail
  { pts: "700,690 665,825 598,903 435,937", tx: -30, ty: 50, d: 0.5 },
  { pts: "748,797 710,900 590,948 672,830", tx: -10, ty: 60, d: 0.58 },
  // right wing
  { pts: "1214,87 1135,335 1062,372 1084,208", tx: 50, ty: -40, d: 0.2 },
  { pts: "1066,195 1045,320 985,410 962,322", tx: 40, ty: -30, d: 0.28 },
  { pts: "944,324 966,418 843,482", tx: 30, ty: -20, d: 0.36 },
  { pts: "1113,372 1010,505 862,528 845,500", tx: 50, ty: -5, d: 0.44 },
  // head
  { pts: "880,550 1040,522 1100,556 1115,600 1086,588 1040,598 968,682", tx: 40, ty: 20, d: 0.52 },
];

const CX = 802;
const CY = 478;
const R = 410;
const rad = (deg: number) => (deg * Math.PI) / 180;
function arc(a1: number, a2: number) {
  const x1 = CX + R * Math.cos(rad(a1));
  const y1 = CY + R * Math.sin(rad(a1));
  const x2 = CX + R * Math.cos(rad(a2));
  const y2 = CY + R * Math.sin(rad(a2));
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
const ARCS = [
  { d: arc(-133, -51.5), delay: 0.0 },
  { d: arc(-24.5, 97.7), delay: 0.25 },
  { d: arc(129, 194), delay: 0.5 },
];

export function Mark({
  className,
  animated = false,
  delay = 0,
  color = "currentColor",
  title = "VALERYN emblem",
  decorative = false,
}: {
  decorative?: boolean;
  className?: string;
  animated?: boolean;
  delay?: number;
  color?: string;
  title?: string;
}) {
  const [on, setOn] = useState(!animated);
  useEffect(() => {
    if (!animated) return;
    const t = setTimeout(() => setOn(true), 120);
    return () => clearTimeout(t);
  }, [animated]);

  return (
    <svg
      viewBox="300 60 940 910"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
      className={cn(on && "mark-in", className)}
      style={color === "currentColor" ? undefined : { color }}
    >
      <g fill="currentColor">
        {SHARDS.map((s, i) => (
          <polygon
            key={i}
            points={s.pts}
            className={animated ? "shard" : undefined}
            style={
              animated
                ? ({
                    "--tx": `${s.tx}px`,
                    "--ty": `${s.ty}px`,
                    "--d": `${delay + s.d}s`,
                  } as React.CSSProperties)
                : undefined
            }
          />
        ))}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth={22}>
        {ARCS.map((a, i) => (
          <path
            key={i}
            d={a.d}
            pathLength={1}
            className={animated ? "ring" : undefined}
            style={animated ? ({ "--d": `${delay + a.delay}s` } as React.CSSProperties) : undefined}
          />
        ))}
      </g>
    </svg>
  );
}

export function Wordmark({
  className,
  strokeWidth = 1.4,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="340 570 860 130"
      role="img"
      aria-label="VALERYN"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="miter"
    >
      <g vectorEffect="non-scaling-stroke">
        <path vectorEffect="non-scaling-stroke" d="M355 590 L400 680 L447 590" />
        <path vectorEffect="non-scaling-stroke" d="M497 678 L543 585 L590 678" />
        <path vectorEffect="non-scaling-stroke" d="M640 590 V678 H700" />
        <path vectorEffect="non-scaling-stroke" d="M805 590 H757 V678 H805 M757 633 H803" />
        <path
          vectorEffect="non-scaling-stroke"
          d="M862 678 V590 H905 Q925 590 925 612 Q925 636 905 637 H862 M893 637 L930 678"
        />
        <path vectorEffect="non-scaling-stroke" d="M980 590 L1021 633 L1060 590 M1021 633 V678" />
        <path vectorEffect="non-scaling-stroke" d="M1113 678 V585 L1183 680 V588" />
      </g>
    </svg>
  );
}

/** Horizontal lockup for navigation / footer. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-champagne sm:gap-3.5", className)}>
      <Mark className={size === "lg" ? "h-10 w-10 sm:h-12 sm:w-12" : "h-8 w-8 sm:h-9 sm:w-9"} />
      <Wordmark
        className={size === "lg" ? "h-6 w-auto sm:h-7" : "h-[17px] w-auto sm:h-5"}
        strokeWidth={size === "lg" ? 1.6 : 1.3}
      />
    </span>
  );
}
