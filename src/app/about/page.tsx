import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { GLOBAL_TIMEZONES, TEN_PILLARS } from "@/data/company";
import { LEGAL_ROUTES, SITE_META } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About & Ten Pillars Governance",
  description:
    "Learn about JAZMALSAMS (JZS), the Ten Pillars (J-A-Z-M-A-L-S-A-M-S) framework, parent entity Gradorra Private Limited, and Founder & Managing Director Faisal Khan.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Obsidian Hero inspired by FIG 6.0 */}
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="INSTITUTIONAL HERITAGE & GOVERNANCE"
        title="Built on Ten Pillars. Engineered for Global Scale."
        description="A global enterprise technology division of Gradorra Private Limited, combining disciplined systems engineering with structured legal and confidentiality governance."
        tone="dark"
        actions={[
          { label: "Review Governance Framework", href: "#governance", variant: "primary" },
          { label: "View Global Process", href: "/process", variant: "secondary" },
        ]}
      />

      {/* 01 / TEN PILLARS FOUNDATION (J-A-Z-M-A-L-S-A-M-S) */}
      <section
        id="ten-pillars"
        className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-24"
      >
        <Container>
          <SectionHeader
            eyebrow="01 / THE TEN PILLARS FOUNDATION"
            title="Our Definitive Architectural & Operational Framework"
            description="Every system delivered by JAZMALSAMS (JZS) is anchored by the ten foundational principles of J-A-Z-M-A-L-S-A-M-S."
          />

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-2 lg:grid-cols-5">
            {TEN_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFAFA]"
              >
                <div>
                  <span className="font-heading text-[44px] font-bold leading-none text-[#1D4ED8]">
                    {pillar.letter}
                  </span>
                  <p className="mt-4 text-[11px] font-semibold text-zinc-400">
                    {pillar.index} —
                  </p>
                  <h3 className="mt-1 font-heading text-[16px] font-bold tracking-[-0.01em] text-[#09090B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[12px] font-semibold text-zinc-700">
                    {pillar.tagline}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E4E4E7] pt-3 text-[12px] leading-relaxed text-zinc-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 02 / PARENT INSTITUTION & GOVERNANCE */}
      <section
        id="governance"
        className="scroll-mt-16 border-b border-[#E4E4E7] bg-white py-16 sm:py-24"
      >
        <Container>
          <SectionHeader
            eyebrow="02 / PARENT INSTITUTION & GOVERNANCE"
            title="Corporate Structure, Leadership & Compliance"
            description="Transparent corporate accountability under a single legal entity overseeing contracts, intellectual property assignment, and confidentiality standards."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Corporate Identity Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5 text-[#1D4ED8]">
                  <Building2 className="h-5 w-5" strokeWidth={1.75} />
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                    Corporate Identity
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
                  {SITE_META.parentEntity} — Parent Holding &amp; Institutional Custodian
                </h3>
                <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-zinc-700">
                  <li>
                    <strong className="font-semibold text-[#09090B]">
                      Registered Corporate HQ:
                    </strong>{" "}
                    {SITE_META.address}
                  </li>
                  <li>
                    <strong className="font-semibold text-[#09090B]">
                      Jurisdiction:
                    </strong>{" "}
                    {SITE_META.jurisdiction}
                  </li>
                  <li>
                    <strong className="font-semibold text-[#09090B]">
                      IP Stewardship:
                    </strong>{" "}
                    100% custom source-code ownership transferred to clients upon
                    milestone completion per executed MSA/SOW.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#09090B]">
                      Compliance Alignment:
                    </strong>{" "}
                    DPDP Act 2023, EU GDPR, TLS 1.3 / AES-256 encryption, and
                    security control readiness aligned to enterprise audit frameworks.
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E4E4E7]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#047857]">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                  Bilateral Mutual NDA Framework
                </span>
              </div>
            </div>

            {/* Leadership & Global Coordination Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5 text-[#1D4ED8]">
                  <UserCheck className="h-5 w-5" strokeWidth={1.75} />
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                    Leadership &amp; Operations
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
                  {SITE_META.founder} — {SITE_META.founderTitle}
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-zinc-700">
                  Directing institutional governance, global enterprise
                  software engineering standards, security hygiene, and delivery
                  frameworks across {SITE_META.parentEntity} and{" "}
                  {SITE_META.brand} ({SITE_META.shortMark}).
                </p>

                <div className="mt-6 border-t border-[#E4E4E7] pt-5">
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                    Timezone-Aligned Client Coverage
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {GLOBAL_TIMEZONES.map((tz) => (
                      <span
                        key={tz.code}
                        className="rounded-full border border-[#E4E4E7] bg-white px-3 py-1 text-[11px] font-medium text-zinc-700"
                      >
                        {tz.code} ({tz.city})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#E4E4E7] pt-4 text-[12px] font-semibold">
                <span className="text-zinc-500">Entity Domain: {SITE_META.parentDomain}</span>
                <span className="text-zinc-500">Portal: {SITE_META.domain}</span>
              </div>
            </div>
          </div>

          {/* Governance & Legal Document Links */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEGAL_ROUTES.map((doc) => (
              <Link
                key={doc.href}
                href={doc.href}
                className="group rounded-lg border border-[#E4E4E7] bg-white p-5 transition-colors hover:border-zinc-400"
              >
                <h4 className="font-heading text-[15px] font-bold text-[#09090B] group-hover:text-[#1D4ED8]">
                  {doc.label}
                </h4>
                <p className="mt-1.5 line-clamp-2 text-[12px] text-zinc-600">
                  {doc.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D4ED8]">
                  Read Policy
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="INSTITUTIONAL PARTNERSHIP"
        title="Partner with an Enduring Technology Institution."
        description="Scope your engineering roadmap, dedicated team, or 24/7 AMC retainer under formal corporate governance and Mutual NDA protection."
        secondaryLabel="View Corporate Notice"
        secondaryHref="/legal/corporate-notice"
      />
    </>
  );
}
