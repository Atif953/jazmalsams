import Link from "next/link";
import { ArrowRight, Building2, Clock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ContactEnginesHub } from "@/components/engines/ContactEnginesHub";
import { GLOBAL_TIMEZONES } from "@/data/company";
import { SITE_META } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Start a Project",
  description:
    "Use the interactive Project Cost Estimator, Mutual NDA Draft PDF generator, and Multi-Timezone 15-Minute Discovery Scheduler from JAZMALSAMS (JZS).",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Start a Project" }]}
        eyebrow="START A PROJECT • CONVERSION WORKSPACE"
        badge="MUTUAL NDA READY"
        badgeTone="emerald"
        title="Estimate, Protect & Schedule Your Engagement."
        description="Configure an indicative project budget ($5K–$50K+), download an unsigned Mutual NDA draft PDF, or request a 15-minute discovery session across five timezones."
      />

      {/* Interactive Conversion Engines Hub (Engines 1, 2 & 3) */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-12 sm:py-16">
        <Container>
          <ContactEnginesHub />
        </Container>
      </section>

      {/* Corporate Identity & Timezone Reference */}
      <section className="border-b border-[#E4E4E7] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6">
              <div className="flex items-center gap-2 text-[#1D4ED8]">
                <Building2 className="h-4 w-4" strokeWidth={1.75} />
                <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.1em]">
                  Corporate Headquarters
                </h2>
              </div>
              <p className="mt-3 font-heading text-[16px] font-bold text-[#09090B]">
                {SITE_META.parentEntity}
              </p>
              <address className="mt-2 not-italic text-[13px] leading-relaxed text-zinc-600">
                {SITE_META.address}
              </address>
              <p className="mt-2 text-[11px] text-zinc-500">
                Jurisdiction: {SITE_META.jurisdiction}
              </p>
            </div>

            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6">
              <div className="flex items-center gap-2 text-[#047857]">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.1em]">
                  Legal Execution Notice
                </h2>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-zinc-600">
                Draft NDAs generated here are unsigned copies for review until
                executed by authorized signatories of both parties. Clients retain
                100% IP ownership of custom source code upon milestone completion.
              </p>
              <Link
                href="/legal/nda-policy"
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                <span>Read Mutual NDA Policy</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>

            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6">
              <div className="flex items-center gap-2 text-[#09090B]">
                <Clock className="h-4 w-4" strokeWidth={1.75} />
                <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.1em]">
                  Global Zones Supported
                </h2>
              </div>
              <ul className="mt-3 divide-y divide-[#E4E4E7] text-[12px]">
                {GLOBAL_TIMEZONES.map((tz) => (
                  <li
                    key={tz.code}
                    className="flex items-center justify-between py-1.5 first:pt-0 last:pb-0"
                  >
                    <span className="font-semibold text-[#09090B]">
                      {tz.code}{" "}
                      <span className="font-normal text-zinc-500">({tz.city})</span>
                    </span>
                    <span className="text-[11px] text-zinc-500">{tz.offset}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
