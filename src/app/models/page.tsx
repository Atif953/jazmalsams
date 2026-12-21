import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { MODELS_DATA } from "@/data/models";
import { SITE_META } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Engagement & Budget Models",
  description:
    "Explore five transparent commercial models from JAZMALSAMS (JZS): Fixed-Price MVP ($5K–$15K), Dedicated Team (ODC), 24/7 AMC Retainers, Startup Launchpad, and White-Label Agency Partner.",
  path: "/models",
});

export default function ModelsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Engagement Models" }]}
        eyebrow="03 / ENGAGEMENT & BUDGET MODELS"
        title="Transparent Commercial Paths from $5K MVP to Enterprise ODC."
        description="Clear commercial structures backed by written MSAs, SOWs, Mutual NDA confidentiality, and milestone-based intellectual property handover."
        align="center"
      />

      {/* Inclusive Budget Slabs */}
      <section className="border-b border-[#E4E4E7] bg-white py-12">
        <Container>
          <div className="grid grid-cols-1 divide-y divide-[#E4E4E7] overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {SITE_META.budgetSlabs.map((slab, idx) => (
              <div key={slab.label} className="p-6 text-center">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  Budget Band 0{idx + 1}
                </p>
                <p className="mt-2 font-heading text-[28px] font-bold tracking-[-0.03em] text-[#09090B]">
                  {slab.label}
                </p>
                <p className="mt-1 text-[13px] font-medium text-zinc-600">
                  {slab.scope}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 Commercial Models Grid */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MODELS_DATA.map((model) => (
              <Link
                key={model.slug}
                href={model.href}
                className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-7 transition-colors hover:border-[#1D4ED8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                      {model.eyebrow}
                    </span>
                    {model.badge && (
                      <span className="rounded border border-[#1D4ED8]/30 bg-[#1D4ED8]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] text-[#1D4ED8]">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] group-hover:text-[#1D4ED8]">
                    <CategoryIcon name={model.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-heading text-[20px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {model.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                    {model.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-[12px]">
                  <span className="font-semibold text-[#09090B]">{model.cadence}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                    View Details
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-8 text-center text-[12px] text-zinc-500">
            Need a tailored indicative range? Launch the{" "}
            <Link href="/contact#estimator" className="font-semibold text-[#1D4ED8] hover:underline">
              Interactive Project Cost &amp; Timeline Estimator
            </Link>
            .
          </p>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
