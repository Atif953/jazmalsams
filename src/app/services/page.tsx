import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { CORE_SERVICE_CARDS, getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Core Services & Capabilities",
  description:
    "Explore all seven enterprise software engineering capabilities from JAZMALSAMS (JZS): Web & SaaS, Mobile Apps, Cloud & DevOps, Enterprise AI, Cybersecurity & VAPT, Legacy Modernization, and 24/7 AMC Support.",
  path: "/services",
});

export default function ServicesPage() {
  const modernization = getServiceBySlug("modernization");

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="01 / CORE SERVICES & CAPABILITIES"
        title="Full-Lifecycle Enterprise Software & Cloud Engineering."
        description="End-to-end architecture, custom platforms, AI automation, security auditing, legacy modernization, and 24/7 managed support built for global scale."
        align="center"
      />

      {/* 3x2 Precision Swiss Grid matching FIG 2.0 */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#E4E4E7] md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICE_CARDS.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-heading text-[10px] font-bold uppercase tracking-[0.12em]",
                        service.liveBadge ? "text-[#047857]" : "text-zinc-500"
                      )}
                    >
                      {service.eyebrow}
                    </span>
                    {service.liveBadge && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#10B981]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] transition-colors group-hover:border-[#1D4ED8]/40 group-hover:text-[#1D4ED8]">
                    <CategoryIcon name={service.icon} className="h-5 w-5" />
                  </div>

                  <h2 className="mt-5 font-heading text-[21px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-[12px] font-semibold">
                  <span className="text-zinc-500">{service.typicalTimeline}</span>
                  <span className="inline-flex items-center gap-1 text-[#09090B] group-hover:text-[#1D4ED8]">
                    View Capability
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 7th Service Capability Strip — Legacy Modernization */}
          {modernization && (
            <Link
              href={modernization.href}
              className="group mt-6 flex flex-col justify-between gap-6 rounded-xl border border-[#E4E4E7] bg-white p-7 transition-colors hover:border-zinc-400 md:flex-row md:items-center sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] group-hover:text-[#1D4ED8]">
                  <CategoryIcon name={modernization.icon} className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                    {modernization.eyebrow}
                  </span>
                  <h2 className="mt-1 font-heading text-[21px] font-bold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1D4ED8]">
                    {modernization.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-zinc-600">
                    {modernization.description}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#1D4ED8]">
                <span>Explore Modernization</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </span>
            </Link>
          )}

          {/* Consultation Strip matching FIG 2.0 bottom bar */}
          <div className="mt-8 text-center text-[13px] text-zinc-600">
            Need a tailored technical architecture?{" "}
            <Link
              href="/contact"
              className="ml-1 inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
            >
              Contact Engineering
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
