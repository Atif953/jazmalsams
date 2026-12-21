import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { INDUSTRIES_DATA, type IndustryEntry } from "@/data/industries";

interface IndustryDetailTemplateProps {
  industry: IndustryEntry;
}

/**
 * Reusable Swiss-grid blueprint page template for all 6 Industry Vertical routes.
 */
export function IndustryDetailTemplate({ industry }: IndustryDetailTemplateProps) {
  const peers = INDUSTRIES_DATA.filter((item) => item.slug !== industry.slug).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.shortTitle },
        ]}
        eyebrow={industry.eyebrow}
        title={industry.title}
        description={industry.summary}
        actions={[
          { label: "Discuss Architecture", href: "/contact", variant: "primary" },
          { label: "Explore All Sectors", href: "/industries", variant: "secondary" },
        ]}
        meta={[
          { label: "Sector Focus", value: industry.shortTitle },
          { label: "Governance Posture", value: "Mutual NDA Ready" },
          { label: "Core Blueprint", value: `${industry.blueprintModules.length} Reference Modules` },
          { label: "Compliance Lens", value: "Control-Aligned Design" },
        ]}
      />

      {/* Sector Overview & Challenges */}
      <section className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="01 / DOMAIN ARCHITECTURE"
                title="Engineered Around Sector-Specific Failure Modes."
                description={industry.overview}
              />
              <div className="mt-6 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                  COMPLIANCE & GOVERNANCE FOCUS
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-700">
                  {industry.complianceFocus}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {industry.challenges.map((challenge, idx) => (
                <div
                  key={challenge.title}
                  className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6"
                >
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                    0{idx + 1} / ENGINEERING CHALLENGE
                  </span>
                  <h3 className="mt-2 font-heading text-[18px] font-bold tracking-[-0.02em] text-[#09090B]">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                    {challenge.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Reference Modules & Recommended Capabilities */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E4E4E7] bg-white p-7 lg:col-span-7">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                02 / REFERENCE BLUEPRINT
              </p>
              <h2 className="mt-3 font-heading text-[24px] font-bold tracking-[-0.02em] text-[#09090B]">
                Core Platform Modules
              </h2>
              <ul className="mt-6 divide-y divide-[#E4E4E7]">
                {industry.blueprintModules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-start gap-3 py-3.5 text-[14px] text-zinc-700 first:pt-0 last:pb-0"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      strokeWidth={2}
                    />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-7">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  03 / COMMON STACK
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {industry.stackHighlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-[12px] font-medium text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-7">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  04 / RECOMMENDED SERVICES
                </p>
                <ul className="mt-4 divide-y divide-[#E4E4E7]">
                  {industry.recommendedServices.map((svc) => (
                    <li key={svc.href} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        href={svc.href}
                        className="group flex items-center justify-between text-[14px] font-semibold text-[#09090B] hover:text-[#1D4ED8]"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]"
                          strokeWidth={2}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Other Sectors */}
      <section className="border-b border-[#E4E4E7] bg-white py-14">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[#09090B]">
              Other Industry Verticals
            </h2>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              <span>All 6 Sectors</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {peers.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5 transition-colors hover:border-zinc-400 hover:bg-white"
              >
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                  {item.index} / SECTOR
                </span>
                <h3 className="mt-2 font-heading text-[16px] font-bold text-[#09090B] group-hover:text-[#1D4ED8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-zinc-600">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow={`SECTOR • ${industry.shortTitle.toUpperCase()}`}
        title={`Build Resilient ${industry.shortTitle} Software.`}
        description="Book a confidential architecture review under Mutual NDA protection to map modules, compliance controls, and delivery phases."
      />
    </>
  );
}
