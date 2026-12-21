import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StatusPulse } from "@/components/ui/StatusPulse";

const PROOF_TILES = [
  {
    label: "SLA GUARANTEE",
    value: "24/7 • < 15m Response",
    href: "/services/maintenance-amc",
    hasPulse: true,
  },
  {
    label: "ENGAGEMENT BUDGET",
    value: "$5,000 – $50,000+ Fixed / Retainer",
    href: "/models",
    hasPulse: false,
  },
  {
    label: "GLOBAL COMPLIANCE",
    value: "Mutual NDA • Gradorra Private Ltd",
    href: "/legal/nda-policy",
    hasPulse: false,
  },
  {
    label: "ENGINEERING VELOCITY",
    value: "Phase 1 Ready • Blueprint in 24h",
    href: "/process",
    hasPulse: false,
  },
] as const;

const PHASE_ANCHORS = [
  { index: "01", label: "CORE SERVICES", href: "/services" },
  { index: "02", label: "INDUSTRY VERTICALS", href: "/industries" },
  { index: "03", label: "ENGAGEMENT MODELS", href: "/models" },
  { index: "04", label: "GLOBAL DELIVERY PROCESS", href: "/process" },
] as const;

/**
 * Phase 1 Foundation Home Canvas matching FIG 1.0 (Center-Stage Hero).
 * Full homepage sections (services grid, industries, models, process, governance)
 * will be completed in Phase 2.
 */
export default function HomePage() {
  return (
    <section className="bg-swiss-grid relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-[#E4E4E7]">
      <Container className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24 lg:py-28">
        {/* Eyebrow Pill */}
        <StatusPulse
          label="JAZMALSAMS • A DIVISION OF GRADORRA PRIVATE LIMITED"
          compactLabel="JAZMALSAMS • GRADORRA PRIVATE LTD"
          tone="light"
          className="mb-8 px-3.5 py-1.5 text-[10px] tracking-[0.1em]"
        />

        {/* Monumental Center-Stage Headline */}
        <h1 className="mx-auto max-w-4xl font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#09090B] sm:text-[52px] lg:text-[64px]">
          Engineering Mission-Critical Software for Global Enterprises.
        </h1>

        {/* Supporting Copy */}
        <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:text-[17px]">
          Architectural software engineering, scalable cloud infrastructure, and
          24/7 AMC managed support. Engineered with Swiss precision for
          high-stakes mission-critical operations.
        </p>

        {/* 4-Column Proof Strip */}
        <div className="mt-10 grid w-full max-w-5xl grid-cols-1 divide-y divide-[#E4E4E7] overflow-hidden rounded-lg border border-[#E4E4E7] bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {PROOF_TILES.map((tile) => (
            <Link
              key={tile.label}
              href={tile.href}
              className="group flex flex-col justify-between gap-2 p-4 text-left transition-colors hover:bg-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-500">
                  {tile.label}
                </span>
                <ArrowRight
                  className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]"
                  strokeWidth={2}
                />
              </div>
              <span className="flex items-center gap-2 font-heading text-[13px] font-semibold tracking-[-0.01em] text-[#09090B]">
                {tile.hasPulse && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                    aria-hidden="true"
                  />
                )}
                <span>{tile.value}</span>
              </span>
            </Link>
          ))}
        </div>

        {/* Dual High-Contrast CTAs */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#09090B] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:w-auto"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          <Link
            href="/services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#09090B] transition-colors hover:border-zinc-400 hover:bg-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:w-auto"
          >
            <span>Explore Capabilities</span>
          </Link>
        </div>
      </Container>

      {/* Bottom Swiss Anchor Strip */}
      <div className="border-t border-[#E4E4E7] bg-white/80 backdrop-blur-xs">
        <Container className="px-0 sm:px-0 lg:px-0 xl:px-0">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E7] lg:grid-cols-4 lg:divide-y-0">
            {PHASE_ANCHORS.map((anchor) => (
              <Link
                key={anchor.index}
                href={anchor.href}
                className="group flex items-center justify-between gap-2 px-4 py-4 text-[11px] font-semibold tracking-[0.08em] text-zinc-600 transition-colors hover:bg-[#FAFAFA] hover:text-[#09090B] sm:px-6"
              >
                <span className="truncate">
                  <span className="text-zinc-400">{anchor.index} /</span>{" "}
                  {anchor.label}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]"
                  strokeWidth={1.75}
                />
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
