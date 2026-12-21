import { cn } from "@/lib/utils";

interface StatusPulseProps {
  label: string;
  compactLabel?: string;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Verified Emerald (#10B981) indicator badge used for 24/7 SLA and compliance status.
 * Uses CSS-only ping animation for zero runtime overhead and zero CLS.
 */
export function StatusPulse({
  label,
  compactLabel,
  tone = "dark",
  className,
}: StatusPulseProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] whitespace-nowrap select-none",
        tone === "dark"
          ? "border-white/15 bg-white/[0.04] text-zinc-200"
          : "border-[#E4E4E7] bg-white text-zinc-700",
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
      </span>
      {compactLabel ? (
        <>
          <span className="xl:hidden">{compactLabel}</span>
          <span className="hidden xl:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </span>
  );
}
