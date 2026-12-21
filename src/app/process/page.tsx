import { CheckCircle2, Globe2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { DELIVERY_PROCESS_STEPS, GLOBAL_TIMEZONES } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Global Delivery Process",
  description:
    "Discover JAZMALSAMS (JZS)'s four-step global software delivery lifecycle spanning Mutual NDA scoping, system architecture, iterative sprints, QA, and 24/7 AMC stewardship.",
  path: "/process",
});

const QUALITY_GATES = [
  {
    code: "GATE 01",
    title: "Mutual NDA & Scope Lock",
    detail:
      "Technical discovery proceeds under bilateral confidentiality expectations, documenting acceptance criteria and explicit budget bands.",
  },
  {
    code: "GATE 02",
    title: "Architecture & Threat Review",
    detail:
      "Data schemas, API contracts, auth boundaries, and responsive UI specs are reviewed before major sprint commitments.",
  },
  {
    code: "GATE 03",
    title: "Automated CI Verification",
    detail:
      "Every pull request targets strict TypeScript checks, linting, test automation, and clean build outputs prior to merge.",
  },
  {
    code: "GATE 04",
    title: "Cross-Viewport Release QA",
    detail:
      "Desktop (1440px), tablet (768px), and mobile (390px) checks protect layout stability, accessibility, and production reliability.",
  },
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Global Process" }]}
        eyebrow="04 / GLOBAL DELIVERY PROCESS"
        title="Four Disciplined Stages from Discovery to Long-Term Stewardship."
        description="Predictable engineering execution built around weekly staging visibility, documented quality gates, and timezone-aligned collaboration."
        align="center"
      />

      {/* 4-Step Delivery Lifecycle */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {DELIVERY_PROCESS_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[32px] font-bold leading-none text-[#1D4ED8]">
                      {stage.step}
                    </span>
                    <span className="rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-zinc-600">
                      {stage.duration}
                    </span>
                  </div>
                  <p className="mt-5 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                    {stage.phase}
                  </p>
                  <h2 className="mt-2 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
                    {stage.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-zinc-600">
                    {stage.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[#E4E4E7] pt-5">
                  {stage.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-center gap-2.5 text-[13px] font-medium text-zinc-700"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#10B981]"
                        strokeWidth={2}
                      />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Quality Gates */}
      <section className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="ENGINEERING GOVERNANCE"
            title="Four Mandatory Quality Gates"
            description="Every milestone moves through repeatable technical checks before production promotion."
          />
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_GATES.map((gate) => (
              <div key={gate.code} className="bg-[#FAFAFA] p-6">
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                  {gate.code}
                </span>
                <h3 className="mt-3 font-heading text-[17px] font-bold text-[#09090B]">
                  {gate.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">
                  {gate.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Follow-the-Sun Timezones */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="flex items-center gap-2.5">
            <Globe2 className="h-5 w-5 text-[#1D4ED8]" strokeWidth={1.75} />
            <h2 className="font-heading text-[24px] font-bold tracking-[-0.02em] text-[#09090B]">
              Supported Collaboration Timezones
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-[14px] text-zinc-600">
            Delivery is coordinated from our corporate headquarters in Greater
            Noida / NCR, India, with scheduled overlap windows across five key
            international business zones.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GLOBAL_TIMEZONES.map((tz) => (
              <div
                key={tz.code}
                className="rounded-xl border border-[#E4E4E7] bg-white p-5"
              >
                <span className="font-heading text-[15px] font-bold text-[#09090B]">
                  {tz.code}
                </span>
                <p className="mt-1 text-[13px] font-medium text-zinc-700">{tz.city}</p>
                <p className="mt-0.5 text-[11px] text-zinc-500">{tz.offset}</p>
                <p className="mt-3 border-t border-[#E4E4E7] pt-3 text-[11px] text-zinc-600">
                  {tz.window}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
