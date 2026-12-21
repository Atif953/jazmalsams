import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/shared/Breadcrumbs";
import { cn } from "@/lib/utils";

interface PageHeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface PageHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  badgeTone?: "emerald" | "sapphire" | "neutral";
  align?: "left" | "center";
  tone?: "light" | "dark";
  actions?: PageHeroAction[];
  meta?: Array<{ label: string; value: string }>;
}

/**
 * Consistent Swiss-grid page header used across core, service, industry, model, and legal routes.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  badge,
  badgeTone = "neutral",
  align = "left",
  tone = "light",
  actions,
  meta,
}: PageHeroProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <section
      className={cn(
        "border-b",
        isDark
          ? "border-white/10 bg-[#09090B] text-white"
          : "bg-swiss-grid border-[#E4E4E7] text-[#09090B]"
      )}
    >
      <Container className="py-14 sm:py-20 lg:py-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className={cn("mb-8", isCenter && "flex justify-center")}>
            <Breadcrumbs items={breadcrumbs} tone={tone} />
          </div>
        )}

        <div className={cn(isCenter ? "mx-auto max-w-4xl text-center" : "max-w-4xl")}>
          <div
            className={cn(
              "inline-flex flex-wrap items-center gap-2",
              isCenter && "justify-center"
            )}
          >
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.12em]",
                isDark
                  ? "border-white/15 bg-white/[0.04] text-zinc-300"
                  : "border-[#E4E4E7] bg-white text-zinc-600"
              )}
            >
              {eyebrow}
            </span>
            {badge && (
              <span
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]",
                  badgeTone === "emerald"
                    ? isDark
                      ? "border-[#10B981]/40 bg-[#10B981]/15 text-[#34D399]"
                      : "border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]"
                    : badgeTone === "sapphire"
                      ? isDark
                        ? "border-[#3B82F6]/40 bg-[#1D4ED8]/25 text-[#93C5FD]"
                        : "border-[#1D4ED8]/30 bg-[#1D4ED8]/10 text-[#1D4ED8]"
                      : isDark
                        ? "border-white/15 bg-white/5 text-zinc-300"
                        : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-600"
                )}
              >
                {badge}
              </span>
            )}
          </div>

          <h1
            className={cn(
              "mt-6 font-heading text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[46px] lg:text-[56px]",
              isDark ? "text-white" : "text-[#09090B]"
            )}
          >
            {title}
          </h1>

          <p
            className={cn(
              "mt-5 text-[15px] leading-relaxed sm:text-[17px]",
              isCenter ? "mx-auto max-w-2xl" : "max-w-2xl",
              isDark ? "text-zinc-400" : "text-zinc-600"
            )}
          >
            {description}
          </p>

          {actions && actions.length > 0 && (
            <div
              className={cn(
                "mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",
                isCenter && "justify-center"
              )}
            >
              {actions.map((action) => {
                const isPrimary = action.variant !== "secondary";
                return (
                  <Link
                    key={action.href + action.label}
                    href={action.href}
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                      isPrimary
                        ? isDark
                          ? "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                          : "bg-[#09090B] text-white hover:bg-zinc-800"
                        : isDark
                          ? "border border-white/15 bg-white/[0.04] text-white hover:bg-white/10"
                          : "border border-[#E4E4E7] bg-white text-[#09090B] hover:border-zinc-400 hover:bg-[#FAFAFA]"
                    )}
                  >
                    <span>{action.label}</span>
                    {isPrimary && <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {meta && meta.length > 0 && (
          <div
            className={cn(
              "mt-12 grid grid-cols-1 divide-y overflow-hidden rounded-lg border sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0",
              isDark
                ? "divide-white/10 border-white/10 bg-white/[0.03]"
                : "divide-[#E4E4E7] border-[#E4E4E7] bg-white"
            )}
          >
            {meta.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "flex flex-col gap-1.5 p-5 sm:border-r sm:last:border-r-0",
                  isDark ? "border-white/10" : "border-[#E4E4E7]"
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-[0.1em]",
                    isDark ? "text-zinc-500" : "text-zinc-500"
                  )}
                >
                  {item.label}
                </span>
                <span
                  className={cn(
                    "font-heading text-[14px] font-semibold",
                    isDark ? "text-white" : "text-[#09090B]"
                  )}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
