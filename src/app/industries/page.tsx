import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { INDUSTRIES_DATA } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industry Verticals",
  description:
    "Domain-specific software architecture blueprints across FinTech, Healthcare, EdTech, Retail & E-Commerce, Logistics, and Enterprise SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow="02 / INDUSTRY VERTICALS"
        title="Domain-Specific Engineering Blueprints for Six Core Sectors."
        description="Architecture patterns shaped around high concurrency, regulatory privacy expectations, transactional integrity, and reliable field operations."
        align="center"
      />

      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <Link
                key={industry.slug}
                href={industry.href}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                      {industry.eyebrow}
                    </span>
                  </div>
                  <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] group-hover:border-[#1D4ED8]/40 group-hover:text-[#1D4ED8]">
                    <CategoryIcon name={industry.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-heading text-[21px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {industry.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-600">
                    {industry.summary}
                  </p>
                  <p className="mt-4 rounded border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-[11px] font-medium text-zinc-600">
                    {industry.complianceFocus}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-[12px] font-semibold text-[#09090B] group-hover:text-[#1D4ED8]">
                  <span>{industry.blueprintModules.length} Reference Modules</span>
                  <span className="inline-flex items-center gap-1">
                    Explore
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
