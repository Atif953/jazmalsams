import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck, Globe2, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StatusPulse } from "@/components/ui/StatusPulse";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { RevealSection } from "@/components/shared/RevealSection";
import { CORE_SERVICE_CARDS } from "@/data/services";
import { INDUSTRIES_DATA } from "@/data/industries";
import { MODELS_DATA } from "@/data/models";
import {
  DELIVERY_PROCESS_STEPS,
  GLOBAL_TIMEZONES,
  TEN_PILLARS,
} from "@/data/company";
import { SITE_META } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Enterprise Software, Cloud & 24/7 AMC Engineering",
  description:
    "Architectural software engineering, scalable cloud infrastructure, enterprise AI automation, cybersecurity audits, and 24/7 AMC managed support by JAZMALSAMS (JZS), a division of Gradorra Private Limited.",
  path: "/",
});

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

const HERO_ANCHORS = [
  { index: "01", label: "CORE SERVICES", href: "#services" },
  { index: "02", label: "INDUSTRY VERTICALS", href: "#industries" },
  { index: "03", label: "ENGAGEMENT MODELS", href: "#models" },
  { index: "04", label: "GLOBAL DELIVERY PROCESS", href: "#process" },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 00 / CENTER-STAGE HERO (FIG 1.0) */}
      <section className="bg-swiss-grid relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-[#E4E4E7]">
        <Container className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24 lg:py-28">
          <StatusPulse
            label="JAZMALSAMS • A DIVISION OF GRADORRA PRIVATE LIMITED"
            compactLabel="JAZMALSAMS • GRADORRA PRIVATE LTD"
            tone="light"
            className="mb-8 px-3.5 py-1.5 text-[10px] tracking-[0.1em]"
          />

          <h1 className="mx-auto max-w-4xl font-heading text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#09090B] sm:text-[52px] lg:text-[64px]">
            Engineering Mission-Critical Software for Global Enterprises.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:text-[17px]">
            Architectural software engineering, scalable cloud infrastructure,
            and 24/7 AMC managed support. Engineered with Swiss precision for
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
                    className="h-3 w-3 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]"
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
        <div className="border-t border-[#E4E4E7] bg-white/85 backdrop-blur-xs">
          <Container className="px-0 sm:px-0 lg:px-0 xl:px-0">
            <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E7] lg:grid-cols-4 lg:divide-y-0">
              {HERO_ANCHORS.map((anchor) => (
                <a
                  key={anchor.index}
                  href={anchor.href}
                  className="group flex items-center justify-between gap-2 px-4 py-4 text-[10px] font-semibold tracking-[0.08em] text-zinc-600 transition-colors hover:bg-[#FAFAFA] hover:text-[#09090B] sm:px-6 sm:text-[11px]"
                >
                  <span className="truncate">
                    <span className="text-zinc-400">{anchor.index} /</span>{" "}
                    {anchor.label}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]"
                    strokeWidth={1.75}
                  />
                </a>
              ))}
            </div>
          </Container>
        </div>
      </section>

      {/* 01 / CORE SERVICES OVERVIEW (FIG 2.0 3x2 SWISS GRID) */}
      <section id="services" className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#FAFAFA] py-20 sm:py-24">
        <Container>
          <RevealSection>
            <SectionHeader
              eyebrow="01 / CORE SERVICES & CAPABILITIES"
              title="Full-Lifecycle Enterprise Software & Cloud Engineering."
              description="End-to-end architecture, custom platforms, AI automation, security auditing, and 24/7 managed support built for global scale."
              align="center"
            />
          </RevealSection>

          <RevealSection delay={0.06} className="mt-12">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] md:grid-cols-2 lg:grid-cols-3">
              {CORE_SERVICE_CARDS.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "font-heading text-[10px] font-bold uppercase tracking-[0.12em]",
                          service.liveBadge ? "text-[#047857]" : "text-zinc-500"
                        )}
                      >
                        {service.eyebrow}
                      </span>
                      {service.liveBadge && (
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                      )}
                    </div>

                    <div className="mt-6 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] transition-colors group-hover:border-[#1D4ED8]/40 group-hover:text-[#1D4ED8]">
                      <CategoryIcon name={service.icon} className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 font-heading text-[20px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-[12px] font-semibold text-[#09090B]">
                    <span className="text-zinc-500">{service.startingBand}</span>
                    <span className="inline-flex items-center gap-1 group-hover:text-[#1D4ED8]">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </RevealSection>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-lg border border-[#E4E4E7] bg-white px-6 py-4 text-[13px] sm:flex-row">
            <p className="text-zinc-600">
              Need to refactor an aging monolith or migrate legacy databases?{" "}
              <Link href="/services/modernization" className="font-semibold text-[#09090B] underline decoration-[#E4E4E7] underline-offset-4 hover:text-[#1D4ED8]">
                Legacy Modernization
              </Link>
            </p>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              <span>View All 7 Capabilities</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Container>
      </section>

      {/* 02 / INDUSTRIES OVERVIEW */}
      <section id="industries" className="scroll-mt-16 border-b border-[#E4E4E7] bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="02 / INDUSTRY VERTICALS"
              title="Domain Blueprints Built for High-Stakes Operations."
              description="Specialized software architectures across six core sectors, prioritizing compliance alignment, data integrity, and operational reliability."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#09090B] transition-colors hover:text-[#1D4ED8]"
            >
              <span>Explore All 6 Sectors</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          <RevealSection className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <Link
                key={industry.slug}
                href={industry.href}
                className="group flex flex-col justify-between rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-6 transition-colors hover:border-zinc-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                      {industry.index} / SECTOR
                    </span>
                    <CategoryIcon
                      name={industry.icon}
                      className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-[#1D4ED8]"
                    />
                  </div>
                  <h3 className="mt-5 font-heading text-[19px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                    {industry.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-[12px] font-semibold text-[#09090B] group-hover:text-[#1D4ED8]">
                  <span>View Architecture Blueprint</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </div>
              </Link>
            ))}
          </RevealSection>
        </Container>
      </section>

      {/* 03 / ENGAGEMENT & BUDGET MODELS */}
      <section id="models" className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#FAFAFA] py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="03 / ENGAGEMENT & BUDGET ARCHITECTURE"
            title="Transparent Commercial Paths from Startup MVP to Enterprise ODC."
            description="Structured to serve seed-stage founders, global agencies, and enterprise engineering leaders under clear MSAs, SOWs, and Mutual NDAs."
            align="center"
          />

          {/* 3 Transparent Budget Slabs */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 divide-y divide-[#E4E4E7] overflow-hidden rounded-lg border border-[#E4E4E7] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {SITE_META.budgetSlabs.map((slab, idx) => (
              <div key={slab.label} className="p-6 text-center">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Tier 0{idx + 1}
                </span>
                <p className="mt-2 font-heading text-[26px] font-bold tracking-[-0.03em] text-[#09090B]">
                  {slab.label}
                </p>
                <p className="mt-1 text-[13px] font-medium text-zinc-600">
                  {slab.scope}
                </p>
              </div>
            ))}
          </div>

          {/* 5 Commercial Paths */}
          <RevealSection className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {MODELS_DATA.map((model) => (
              <Link
                key={model.slug}
                href={model.href}
                className="group flex flex-col justify-between rounded-lg border border-[#E4E4E7] bg-white p-5 transition-colors hover:border-[#1D4ED8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                      {model.index} / MODEL
                    </span>
                    <CategoryIcon name={model.icon} className="h-4 w-4 text-zinc-500 group-hover:text-[#1D4ED8]" />
                  </div>
                  <h3 className="mt-4 font-heading text-[16px] font-bold leading-snug tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {model.shortTitle}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-zinc-600">
                    {model.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#E4E4E7] pt-3">
                  <p className="font-heading text-[12px] font-semibold text-[#09090B]">
                    {model.budgetBand}
                  </p>
                  <p className="text-[11px] text-zinc-500">{model.cadence}</p>
                </div>
              </Link>
            ))}
          </RevealSection>

          <div className="mt-8 text-center">
            <Link
              href="/models"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              <span>Compare All 5 Engagement Models</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Container>
      </section>

      {/* 04 / GLOBAL DELIVERY PROCESS */}
      <section id="process" className="scroll-mt-16 border-b border-[#E4E4E7] bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="04 / GLOBAL DELIVERY PROCESS"
              title="Four-Stage Disciplined Execution Across Five Timezones."
              description="From Mutual NDA protection and 24–72h architectural scoping through weekly staging releases and long-term AMC stewardship."
            />
            <Link
              href="/process"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#09090B] hover:text-[#1D4ED8]"
            >
              <span>View Full Process Specification</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] md:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PROCESS_STEPS.map((stage) => (
              <div key={stage.step} className="flex flex-col justify-between bg-[#FAFAFA] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[24px] font-bold tracking-[-0.03em] text-[#09090B]">
                      {stage.step}
                    </span>
                    <span className="rounded-full border border-[#E4E4E7] bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-zinc-600">
                      {stage.duration}
                    </span>
                  </div>
                  <p className="mt-4 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                    {stage.phase}
                  </p>
                  <h3 className="mt-2 font-heading text-[18px] font-bold tracking-[-0.02em] text-[#09090B]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-600">
                    {stage.description}
                  </p>
                </div>
                <ul className="mt-5 space-y-1.5 border-t border-[#E4E4E7] pt-4">
                  {stage.outputs.map((output) => (
                    <li key={output} className="flex items-center gap-2 text-[12px] text-zinc-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" strokeWidth={2} />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Timezone Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {GLOBAL_TIMEZONES.map((tz) => (
              <div
                key={tz.code}
                className="rounded-lg border border-[#E4E4E7] bg-white px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-[12px] font-bold text-[#09090B]">
                    {tz.code}
                  </span>
                  <span className="text-[10px] text-zinc-500">{tz.offset}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-zinc-600">{tz.city}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 05 / GOVERNANCE, SECURITY & TEN PILLARS PREVIEW */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="05 / GOVERNANCE & INSTITUTIONAL TRUST"
                title="Backed by Gradorra Private Limited. Built on Ten Pillars."
                description="Every engagement operates under clear legal agreements, strict confidentiality walls, and full intellectual property assignment to the client."
              />

              <div className="mt-8 space-y-3">
                {[
                  {
                    icon: Lock,
                    title: "Mutual NDA & 100% Client IP",
                    text: "Bilateral confidentiality protection with custom source-code ownership transferred upon milestone completion.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Security & Privacy Alignment",
                    text: "Architecture structured around DPDP Act 2023, EU GDPR, TLS 1.3 / AES-256 encryption, and ISO 27001 / SOC 2 readiness.",
                  },
                  {
                    icon: Globe2,
                    title: "Single Accountable Entity",
                    text: `Contracted cleanly with ${SITE_META.parentEntity}, Greater Noida / NCR, India.`,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-lg border border-[#E4E4E7] bg-white p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FAFAFA] text-[#1D4ED8]">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-heading text-[14px] font-bold text-[#09090B]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-zinc-600">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap gap-4 text-[13px] font-semibold">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF]"
                >
                  <span>Explore Ten Pillars & Governance</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <Link
                  href="/legal/nda-policy"
                  className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-[#09090B]"
                >
                  <span>Mutual NDA Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>

            {/* Compact J-A-Z-M-A-L-S-A-M-S Matrix Preview */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-5">
                {TEN_PILLARS.map((pillar) => (
                  <Link
                    key={pillar.index}
                    href="/about#ten-pillars"
                    className="group flex flex-col justify-between bg-white p-4 transition-colors hover:bg-[#FAFAFA]"
                  >
                    <span className="font-heading text-[32px] font-bold leading-none text-[#1D4ED8] transition-transform group-hover:translate-x-0.5">
                      {pillar.letter}
                    </span>
                    <div className="mt-5">
                      <p className="text-[10px] font-semibold text-zinc-400">
                        {pillar.index} —
                      </p>
                      <p className="mt-0.5 font-heading text-[12px] font-bold leading-snug text-[#09090B]">
                        {pillar.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-right text-[11px] font-medium text-zinc-500">
                J-A-Z-M-A-L-S-A-M-S • Operational Framework of {SITE_META.brand} ({SITE_META.shortMark})
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 06 / FINAL CONVERSION CTA */}
      <CtaBanner />
    </>
  );
}
