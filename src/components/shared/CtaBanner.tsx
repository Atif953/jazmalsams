import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * High-contrast Obsidian conversion block inspired by FIG 6.0.
 */
export function CtaBanner({
  eyebrow = "GLOBAL ENGAGEMENT",
  title = "Partner with an Enduring Technology Institution.",
  description = "Scope a fixed-price MVP, assemble a dedicated offshore engineering team, or establish a 24/7 AMC retainer under Mutual NDA protection with Gradorra Private Limited.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Engagement Models",
  secondaryHref = "/models",
}: CtaBannerProps) {
  return (
    <section className="bg-[#FAFAFA] py-16 sm:py-20">
      <Container>
        <div className="overflow-hidden rounded-xl border border-[#09090B] bg-[#09090B] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <p className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
            {eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[38px]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-zinc-400 sm:text-[15px]">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:w-auto"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:w-auto"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
