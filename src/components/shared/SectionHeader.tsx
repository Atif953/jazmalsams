import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Reusable indexed Swiss-grid section header.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <p
        className={cn(
          "font-heading text-[11px] font-bold uppercase tracking-[0.12em]",
          tone === "dark" ? "text-[#60A5FA]" : "text-zinc-500"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[36px] lg:text-[42px]",
          tone === "dark" ? "text-white" : "text-[#09090B]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[15px] leading-relaxed sm:text-[16px]",
            tone === "dark" ? "text-zinc-400" : "text-zinc-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
