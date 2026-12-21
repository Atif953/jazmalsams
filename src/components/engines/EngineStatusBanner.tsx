import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBannerProps {
  tone: "persisted" | "unconfigured" | "error";
  title: string;
  message: string;
  referenceCode?: string;
  className?: string;
}

/**
 * Shared truthful feedback banner distinguishing real persistence from unconfigured demo states.
 */
export function EngineStatusBanner({
  tone,
  title,
  message,
  referenceCode,
  className,
}: StatusBannerProps) {
  const isPersisted = tone === "persisted";
  const isError = tone === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "rounded-lg border p-4 text-[13px] leading-relaxed",
        isPersisted
          ? "border-[#10B981]/40 bg-[#10B981]/[0.06] text-[#065F46]"
          : isError
            ? "border-red-300 bg-red-50 text-red-900"
            : "border-[#1D4ED8]/30 bg-[#1D4ED8]/[0.04] text-zinc-800",
        className
      )}
    >
      <div className="flex items-start gap-2.5">
        {isPersisted ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={2} />
        ) : isError ? (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" strokeWidth={2} />
        ) : (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" strokeWidth={2} />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-heading text-[13px] font-bold">{title}</p>
            {referenceCode && (
              <span className="rounded border border-current/20 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-semibold">
                {referenceCode}
              </span>
            )}
          </div>
          <p className="mt-1 text-[12px] leading-relaxed opacity-90">{message}</p>
        </div>
      </div>
    </div>
  );
}
