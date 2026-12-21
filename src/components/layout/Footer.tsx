import Link from "next/link";
import { FOOTER_COLUMNS, SITE_META } from "@/config/site";
import { JzsLogo } from "@/components/brand/JzsLogo";
import { Container } from "@/components/ui/Container";

/**
 * Production Obsidian (#09090B) footer aligned with FIG 6.0 and Page 7 legal mandate.
 * Links cover all 29 routes across Services, Industries, Engagement Models, and Governance & Legal.
 */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Parent Institution Column */}
          <div className="space-y-5 lg:col-span-4 lg:pr-8">
            <Link
              href="/"
              className="inline-flex rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              aria-label="JAZMALSAMS Home"
            >
              <JzsLogo variant="full" tone="light" className="h-9 w-[190px]" />
            </Link>
            <p className="max-w-sm text-[13px] leading-relaxed text-zinc-400">
              A Global Enterprise Technology Division of{" "}
              <span className="text-zinc-200">{SITE_META.parentEntity}</span>.
              Architectural software engineering, scalable cloud infrastructure,
              enterprise AI automation, and 24/7 AMC managed support.
            </p>
            <address className="not-italic text-[12px] leading-relaxed text-zinc-500">
              {SITE_META.address}
            </address>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-zinc-300">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                  aria-hidden="true"
                />
                <span>24/7 Follow-the-Sun Delivery</span>
              </span>
              <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-zinc-400">
                Mutual NDA Ready
              </span>
            </div>
          </div>

          {/* 4 Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-4">
                <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-zinc-200">
                  {column.title}
                </h2>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-zinc-400 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {SITE_META.copyrightYear} {SITE_META.brand}. All rights
            reserved. Operating division of {SITE_META.parentEntity}.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{SITE_META.domain}</span>
            <span aria-hidden="true" className="text-zinc-700">
              •
            </span>
            <span>{SITE_META.parentDomain}</span>
            <span aria-hidden="true" className="text-zinc-700">
              •
            </span>
            <span>Greater Noida / NCR, India</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
