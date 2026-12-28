import { cn } from "../utils/cn";

export const Arrow = ({ className }: { className?: string }) => (
  <svg className={cn("arrow", className)} width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
    <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export function SectionLabel({ no, children, className }: { no: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 sm:gap-4", className)}>
      <span className="font-serif shrink-0 text-base italic tracking-normal text-champagne normal-case">{no}</span>
      <span className="h-px w-8 shrink-0 bg-warm/70 sm:w-10" />
      {children}
    </p>
  );
}

export const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Tell the contact form which service the visitor was interested in. */
export function announceInterest(topic: string) {
  window.dispatchEvent(new CustomEvent("valeryn:interest", { detail: topic }));
}

/** Tell the contact form which software platform the visitor clicked. */
export function announcePlatformInterest(topic: string, platform: string) {
  window.dispatchEvent(new CustomEvent("valeryn:interest", { detail: topic }));
  window.dispatchEvent(new CustomEvent("valeryn:platform", { detail: { topic, platform } }));
}
