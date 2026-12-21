import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/shared/PageHero";
import { LEGAL_ROUTES, SITE_META } from "@/config/site";
import { cn } from "@/lib/utils";

interface LegalSection {
  readonly heading: string;
  readonly body: readonly string[];
}

interface LegalDocumentTemplateProps {
  slug: string;
  eyebrow: string;
  title: string;
  effectiveNote: string;
  mandateSummary: string;
  sections: readonly LegalSection[];
}

/**
 * Clean editorial Swiss-grid legal document template for all 4 /legal/* routes.
 */
export function LegalDocumentTemplate({
  slug,
  eyebrow,
  title,
  effectiveNote,
  mandateSummary,
  sections,
}: LegalDocumentTemplateProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal", href: `/legal/${slug}` },
          { label: title },
        ]}
        eyebrow={eyebrow}
        title={title}
        description={effectiveNote}
      />

      <section className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Sidebar Navigation */}
            <aside className="rounded-xl border border-[#E4E4E7] bg-white p-5 lg:sticky lg:top-24 lg:col-span-4">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                GOVERNANCE &amp; LEGAL REGISTRY
              </p>
              <nav aria-label="Legal documents" className="mt-4 space-y-1">
                {LEGAL_ROUTES.map((route) => {
                  const isActive = route.href === `/legal/${slug}`;
                  return (
                    <Link
                      key={route.href}
                      href={route.href}
                      className={cn(
                        "flex items-center justify-between rounded-md px-3 py-2.5 text-[13px] font-medium transition-colors",
                        isActive
                          ? "bg-[#09090B] text-white"
                          : "text-zinc-700 hover:bg-[#FAFAFA] hover:text-[#09090B]"
                      )}
                    >
                      <span>{route.label}</span>
                      <ArrowRight
                        className={cn(
                          "h-3.5 w-3.5",
                          isActive ? "text-[#60A5FA]" : "text-zinc-400"
                        )}
                        strokeWidth={2}
                      />
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-5 border-t border-[#E4E4E7] pt-4 text-[12px] leading-relaxed text-zinc-500">
                <p className="font-semibold text-[#09090B]">
                  {SITE_META.parentEntity}
                </p>
                <p className="mt-1">{SITE_META.address}</p>
              </div>
            </aside>

            {/* Legal Content Body */}
            <article className="space-y-6 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-10 lg:col-span-8">
              <div className="rounded-lg border border-[#1D4ED8]/20 bg-[#FAFAFA] p-5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                  SUMMARY STATEMENT
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#09090B]">
                  {mandateSummary}
                </p>
              </div>

              <div className="divide-y divide-[#E4E4E7]">
                {sections.map((section) => (
                  <section key={section.heading} className="py-6 first:pt-2 last:pb-0">
                    <h2 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#09090B]">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {section.body.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-[14px] leading-relaxed text-zinc-700"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
