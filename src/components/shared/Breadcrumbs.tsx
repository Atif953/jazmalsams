import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_META } from "@/config/site";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Accessible Swiss-grid breadcrumb navigation trail with BreadcrumbList JSON-LD.
 */
export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: BreadcrumbsProps) {
  const breadcrumbJsonLd =
    items.length > 1
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.label,
            ...(item.href
              ? {
                  item: `${SITE_META.url}${item.href === "/" ? "" : item.href}`,
                }
              : {}),
          })),
        }
      : null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-[11px] font-medium tracking-[0.04em]",
        tone === "dark" ? "text-zinc-400" : "text-zinc-500",
        className
      )}
    >
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight
                className={cn(
                  "h-3 w-3 shrink-0",
                  tone === "dark" ? "text-zinc-600" : "text-zinc-400"
                )}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  tone === "dark"
                    ? "hover:text-white"
                    : "hover:text-[#09090B]"
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className={cn(
                  tone === "dark" ? "text-zinc-200" : "text-[#09090B]"
                )}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
