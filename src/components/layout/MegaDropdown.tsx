"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MEGA_NAV_COLUMNS, type MegaNavColumn } from "@/config/site";
import { cn } from "@/lib/utils";

interface MegaDropdownProps {
  activeId: MegaNavColumn["id"];
  onSelectCategory: (id: MegaNavColumn["id"]) => void;
  onNavigate: () => void;
}

/**
 * Full-width crisp white 18-subpage Mega-Dropdown panel matching FIG 4.0.
 * Strictly bordered by 1px Titanium Hairlines (#E4E4E7) with zero heavy drop shadows.
 */
export function MegaDropdown({
  activeId,
  onSelectCategory,
  onNavigate,
}: MegaDropdownProps) {
  return (
    <motion.div
      id="jzs-mega-dropdown"
      role="region"
      aria-label="Site architecture navigation"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-0 right-0 top-full z-50 border-b border-[#E4E4E7] bg-white text-[#09090B] shadow-[0_12px_32px_rgba(9,9,11,0.06)]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAFA] px-6 py-2.5 lg:px-10 xl:px-12">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            <span>JAZMALSAMS (JZS) — Phase 1 Mega-Dropdown Architecture</span>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-zinc-500">
            18 Sub-Pages • 7 Services • 6 Sectors • 5 Models
          </span>
        </div>

        {/* 3-Column Swiss Grid */}
        <div className="grid grid-cols-3 divide-x divide-[#E4E4E7]">
          {MEGA_NAV_COLUMNS.map((col) => {
            const isHighlighted = col.id === activeId;
            return (
              <div
                key={col.id}
                onMouseEnter={() => onSelectCategory(col.id)}
                className={cn(
                  "flex flex-col transition-colors",
                  isHighlighted ? "bg-white" : "bg-[#FAFAFA]/40"
                )}
              >
                {/* Top Sapphire Accent Bar for Focused Category */}
                <div
                  className={cn(
                    "h-[2px] w-full transition-colors",
                    isHighlighted ? "bg-[#1D4ED8]" : "bg-transparent"
                  )}
                />

                {/* Column Header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#E4E4E7] px-5 py-3.5 xl:px-6">
                  <span
                    className={cn(
                      "font-heading text-[11px] font-bold tracking-[0.06em] uppercase",
                      isHighlighted ? "text-[#1D4ED8]" : "text-[#09090B]"
                    )}
                  >
                    {col.heading}
                  </span>
                  <span className="rounded border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-zinc-600 whitespace-nowrap">
                    {col.badge}
                  </span>
                </div>

                {/* Column Links */}
                <ul className="flex flex-1 flex-col gap-0.5 p-3 xl:p-4">
                  {col.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          className="group flex items-start gap-3 rounded-md border border-transparent px-2.5 py-2 transition-colors hover:border-[#E4E4E7] hover:bg-[#FAFAFA] focus-visible:border-[#1D4ED8] focus-visible:outline-none"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#E4E4E7] bg-white text-zinc-700 transition-colors group-hover:border-[#1D4ED8]/40 group-hover:text-[#1D4ED8]">
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-heading text-[12px] font-semibold leading-snug text-[#09090B] group-hover:text-[#1D4ED8]">
                                {item.index} / {item.title}
                              </span>
                            </div>
                            {item.badges && item.badges.length > 0 && (
                              <div className="mt-1 flex flex-wrap items-center gap-1">
                                {item.badges.map((badge) => (
                                  <span
                                    key={badge.label}
                                    className={cn(
                                      "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em]",
                                      badge.tone === "emerald"
                                        ? "border border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]"
                                        : badge.tone === "sapphire"
                                          ? "border border-[#1D4ED8]/30 bg-[#1D4ED8]/10 text-[#1D4ED8]"
                                          : "border border-[#E4E4E7] bg-zinc-100 text-zinc-700"
                                    )}
                                  >
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Column Bottom Action */}
                <div className="border-t border-[#E4E4E7] px-5 py-3 xl:px-6">
                  <Link
                    href={col.href}
                    onClick={onNavigate}
                    className="group inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#09090B] transition-colors hover:text-[#1D4ED8]"
                  >
                    <span>{col.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
