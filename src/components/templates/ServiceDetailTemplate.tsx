import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { SERVICES_DATA, type ServiceEntry } from "@/data/services";

interface ServiceDetailTemplateProps {
  service: ServiceEntry;
  extraSection?: React.ReactNode;
}

/**
 * Reusable Swiss-grid detail page template for all 7 Service routes.
 */
export function ServiceDetailTemplate({
  service,
  extraSection,
}: ServiceDetailTemplateProps) {
  const related = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        eyebrow={service.eyebrow}
        badge={service.liveBadge}
        badgeTone={service.liveBadge ? "emerald" : "neutral"}
        title={service.title}
        description={service.tagline}
        actions={[
          { label: "Start a Project", href: "/contact", variant: "primary" },
          { label: "View Engagement Models", href: "/models", variant: "secondary" },
        ]}
        meta={[
          { label: "Typical Timeline", value: service.typicalTimeline },
          { label: "Engagement Band", value: service.startingBand },
          { label: "Delivery Model", value: service.engagementFit },
          { label: "Confidentiality", value: "Mutual NDA Ready" },
        ]}
      />

      {/* Overview & Capabilities */}
      <section className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="01 / ARCHITECTURAL APPROACH"
                title="Built for Longevity, Security & Operational Clarity."
                description={service.overview}
              />
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-2 lg:col-span-7">
              {service.capabilities.map((cap, idx) => (
                <div key={cap.title} className="bg-[#FAFAFA] p-6">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                    0{idx + 1} / CAPABILITY
                  </span>
                  <h3 className="mt-3 font-heading text-[17px] font-bold tracking-[-0.02em] text-[#09090B]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Optional Specialized Section (e.g., Phase 3 AMC SLA Configurator hook) */}
      {extraSection}

      {/* Deliverables & Technology Stack */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E4E4E7] bg-white p-7 lg:col-span-7">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                02 / CONCRETE DELIVERABLES
              </p>
              <h2 className="mt-3 font-heading text-[24px] font-bold tracking-[-0.02em] text-[#09090B]">
                What Your Team Receives
              </h2>
              <ul className="mt-6 divide-y divide-[#E4E4E7]">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3.5 text-[14px] text-zinc-700 first:pt-0 last:pb-0"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E4E4E7] bg-white p-7 lg:col-span-5">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                03 / TECHNOLOGY MATRIX
              </p>
              <h2 className="mt-3 font-heading text-[24px] font-bold tracking-[-0.02em] text-[#09090B]">
                Core Engineering Stack
              </h2>
              <dl className="mt-6 divide-y divide-[#E4E4E7]">
                {service.architectureStack.map((row) => (
                  <div key={row.layer} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                      {row.layer}
                    </dt>
                    <dd className="mt-1 text-[14px] text-zinc-700">{row.tools}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="04 / FREQUENTLY ASKED QUESTIONS"
            title="Key Engagement Clarifications"
          />
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-6"
              >
                <h3 className="font-heading text-[16px] font-bold text-[#09090B]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Services */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-14">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[#09090B]">
              Adjacent Technical Capabilities
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              <span>All 7 Services</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-lg border border-[#E4E4E7] bg-white p-5 transition-colors hover:border-zinc-400"
              >
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                  {item.eyebrow}
                </span>
                <h3 className="mt-2 font-heading text-[16px] font-bold text-[#09090B] group-hover:text-[#1D4ED8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-zinc-600">
                  {item.tagline}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow={`START • ${service.shortTitle.toUpperCase()}`}
        title={`Scope Your ${service.shortTitle} Engagement.`}
        description="Share your technical goals with our architects under Mutual NDA protection and receive a transparent budget band and delivery roadmap."
      />
    </>
  );
}
