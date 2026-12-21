import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { MODELS_DATA, type ModelEntry } from "@/data/models";

interface ModelDetailTemplateProps {
  model: ModelEntry;
}

/**
 * Reusable Swiss-grid detail template for all 5 Engagement Model routes.
 */
export function ModelDetailTemplate({ model }: ModelDetailTemplateProps) {
  const others = MODELS_DATA.filter((m) => m.slug !== model.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Engagement Models", href: "/models" },
          { label: model.shortTitle },
        ]}
        eyebrow={model.eyebrow}
        badge={model.badge}
        badgeTone={model.badge ? "sapphire" : "neutral"}
        title={model.title}
        description={model.summary}
        actions={[
          { label: "Request Scoped Proposal", href: "/contact", variant: "primary" },
          { label: "Compare All Models", href: "/models", variant: "secondary" },
        ]}
        meta={[
          { label: "Indicative Band", value: model.budgetBand },
          { label: "Delivery Cadence", value: model.cadence },
          { label: "Contract Frame", value: "MSA + SOW" },
          { label: "IP Ownership", value: "100% Client on Milestone" },
        ]}
      />

      {/* Ideal Fit & Included Scope */}
      <section className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-7 lg:col-span-5">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                01 / IDEAL FOR
              </p>
              <h2 className="mt-3 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
                When to Choose This Model
              </h2>
              <ul className="mt-6 space-y-3.5">
                {model.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-zinc-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E4E4E7] bg-white p-7 lg:col-span-7">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                02 / INCLUDED DELIVERABLES
              </p>
              <h2 className="mt-3 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
                What Is Covered
              </h2>
              <ul className="mt-6 divide-y divide-[#E4E4E7]">
                {model.included.map((item) => (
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
          </div>
        </Container>
      </section>

      {/* Execution Steps & Governance */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="03 / HOW IT WORKS"
            title="Three-Stage Commercial Execution"
          />
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] md:grid-cols-3">
            {model.phases.map((phase) => (
              <div key={phase.step} className="bg-white p-6 sm:p-7">
                <span className="font-heading text-[22px] font-bold text-[#1D4ED8]">
                  {phase.step}
                </span>
                <h3 className="mt-3 font-heading text-[18px] font-bold text-[#09090B]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#E4E4E7] bg-white p-7">
            <div className="flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-[#10B981]" strokeWidth={2} />
              <h3 className="font-heading text-[16px] font-bold text-[#09090B]">
                Contract & IP Governance
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {model.governance.map((item) => (
                <p
                  key={item}
                  className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-4 text-[13px] leading-relaxed text-zinc-700"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Other Models */}
      <section className="border-b border-[#E4E4E7] bg-white py-14">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[#09090B]">
              Other Engagement Paths
            </h2>
            <Link
              href="/models"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              <span>Compare All 5 Models</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5 transition-colors hover:border-zinc-400 hover:bg-white"
              >
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                  {item.budgetBand}
                </span>
                <h3 className="mt-2 font-heading text-[15px] font-bold text-[#09090B] group-hover:text-[#1D4ED8]">
                  {item.shortTitle}
                </h3>
                <p className="mt-1 text-[12px] text-zinc-500">{item.cadence}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow={`ENGAGE • ${model.shortTitle.toUpperCase()}`}
        title={`Initiate a ${model.shortTitle} Engagement.`}
        description="Submit your project brief and preferred timeline for a scoped commercial proposal prepared under Gradorra Private Limited governance."
      />
    </>
  );
}
