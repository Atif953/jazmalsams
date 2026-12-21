"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  DIRECT_NAV_LINKS,
  MEGA_NAV_COLUMNS,
  SITE_META,
  type MegaNavColumn,
} from "@/config/site";
import { cn } from "@/lib/utils";
import { StatusPulse } from "@/components/ui/StatusPulse";

interface MobileDrawerProps {
  onClose: () => void;
}

/**
 * Full-height mobile navigation drawer optimized for 390px+ viewports.
 * Provides expandable access to all 18 mega-dropdown entries, direct routes, and CTA.
 */
export function MobileDrawer({ onClose }: MobileDrawerProps) {
  const [openSection, setOpenSection] = useState<MegaNavColumn["id"] | null>(
    "services"
  );

  const toggleSection = (id: MegaNavColumn["id"]) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  return (
    <motion.div
      id="jzs-mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-[#09090B] text-white lg:hidden"
    >
      <div className="flex min-h-full flex-col justify-between px-4 pb-8 pt-4">
        <div className="divide-y divide-white/10">
          {/* Expandable Mega-Dropdown Groups */}
          {MEGA_NAV_COLUMNS.map((col) => {
            const isOpen = openSection === col.id;
            return (
              <div key={col.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleSection(col.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between py-3.5 text-left font-heading text-[15px] font-semibold tracking-[-0.01em] text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <span>{col.navLabel}</span>
                    <span className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium tracking-[0.06em] text-zinc-400">
                      {col.items.length}
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-zinc-400 transition-transform",
                      isOpen && "rotate-180 text-[#3B82F6]"
                    )}
                    strokeWidth={1.75}
                  />
                </button>

                {isOpen && (
                  <div className="mb-3 space-y-1 pl-1">
                    {col.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onClose}
                          className="flex items-start gap-3 rounded-md border border-white/5 bg-white/[0.02] px-3 py-2.5 transition-colors active:bg-white/10"
                        >
                          <Icon
                            className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400"
                            strokeWidth={1.6}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[13px] font-medium text-white">
                                {item.index} / {item.title}
                              </span>
                            </div>
                            {item.badges && item.badges.length > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.badges.map((badge) => (
                                  <span
                                    key={badge.label}
                                    className={cn(
                                      "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em]",
                                      badge.tone === "emerald"
                                        ? "border border-[#10B981]/40 bg-[#10B981]/15 text-[#34D399]"
                                        : "border border-[#3B82F6]/40 bg-[#1D4ED8]/25 text-[#93C5FD]"
                                    )}
                                  >
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="mt-0.5 text-[11px] text-zinc-400">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                    <Link
                      href={col.href}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-semibold text-[#60A5FA]"
                    >
                      <span>{col.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}

          {/* Direct Links */}
          {DIRECT_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center justify-between py-4 font-heading text-[15px] font-semibold tracking-[-0.01em] text-white"
            >
              <span>{link.label}</span>
              <ArrowRight className="h-4 w-4 text-zinc-500" strokeWidth={1.75} />
            </Link>
          ))}
        </div>

        {/* Drawer Footer CTA */}
        <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
          <StatusPulse
            label="GLOBAL DELIVERY • 24/7 SLA"
            tone="dark"
            className="w-fit"
          />
          <Link
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          <p className="text-[11px] leading-relaxed text-zinc-500">
            {SITE_META.brand} ({SITE_META.shortMark}) — An operating division of{" "}
            {SITE_META.parentEntity}.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
