import { cn } from "../utils/cn";

export const Arrow = ({ className }: { className?: string }) => (
  <svg className={cn("arrow", className)} width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
    <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export function SectionLabel({ no, children, className, tone = "dark" }: { no: string; children: React.ReactNode; className?: string; tone?: "dark" | "light" }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 sm:gap-4", tone === "light" && "text-[#76634b]", className)}>
      <span className={cn("font-serif shrink-0 text-base italic tracking-normal normal-case", tone === "light" ? "text-[#94744f]" : "text-champagne")}>{no}</span>
      <span className={cn("h-px w-8 shrink-0 sm:w-10", tone === "light" ? "bg-[#b59a72]" : "bg-warm/70")} />
      {children}
    </p>
  );
}

export const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Tell the contact form which service the visitor was interested in. */
export function announceInterest(topic: string) {
  window.dispatchEvent(new CustomEvent("valeryn:interest", { detail: topic }));
}
