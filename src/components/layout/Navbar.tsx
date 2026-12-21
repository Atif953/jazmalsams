"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import {
  DIRECT_NAV_LINKS,
  MEGA_NAV_COLUMNS,
  type MegaNavColumn,
} from "@/config/site";
import { cn } from "@/lib/utils";
import { JzsLogo } from "@/components/brand/JzsLogo";
import { StatusPulse } from "@/components/ui/StatusPulse";
import { MegaDropdown } from "@/components/layout/MegaDropdown";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

/**
 * Sticky Deep Obsidian (#09090B) primary navigation bar matching FIG 1.0, 2.0, 3.0 & 4.0.
 * Desktop (1440px): full lockup, 5 menu items, 24/7 SLA pill, Sapphire Start a Project CTA.
 * Mobile (390px): compact lockup, 24/7 pill, hamburger drawer trigger, compact Start CTA.
 */
export function Navbar() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] =
    useState<MegaNavColumn["id"] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const closeAll = () => {
    clearCloseTimer();
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  // Close menus when route changes
  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape key & outside click handling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      clearCloseTimer();
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isRouteActive = (prefix: string) =>
    prefix === "/" ? pathname === "/" : pathname.startsWith(prefix);

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-50 h-16 w-full border-b border-white/10 bg-[#09090B] text-white"
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 xl:px-12">
        {/* Brand Lockup */}
        <Link
          href="/"
          onClick={closeAll}
          className="flex shrink-0 items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          aria-label="JAZMALSAMS Home"
        >
          {/* Compact lockup on 390px mobile, full approved width on sm+ */}
          <JzsLogo
            variant="full"
            tone="light"
            className="h-[28px] w-[148px] sm:h-[34px] sm:w-[180px] lg:h-[36px] lg:w-[190px]"
          />
        </Link>

        {/* Desktop Center Navigation (5 Core Items) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {MEGA_NAV_COLUMNS.map((col) => {
            const isOpen = activeDropdown === col.id;
            const isCurrent = isRouteActive(col.href);
            return (
              <div
                key={col.id}
                className="relative"
                onMouseEnter={() => {
                  clearCloseTimer();
                  setActiveDropdown(col.id);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls="jzs-mega-dropdown"
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === col.id ? null : col.id
                    )
                  }
                  className={cn(
                    "relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                    isOpen || isCurrent
                      ? "text-white"
                      : "text-zinc-300 hover:text-white"
                  )}
                >
                  <span>{col.navLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-zinc-400 transition-transform duration-150",
                      isOpen && "rotate-180 text-[#60A5FA]"
                    )}
                    strokeWidth={1.75}
                  />
                  {(isOpen || isCurrent) && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#1D4ED8]"
                    />
                  )}
                </button>
              </div>
            );
          })}

          {DIRECT_NAV_LINKS.map((link) => {
            const isCurrent = isRouteActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={scheduleClose}
                className={cn(
                  "relative inline-flex items-center rounded-md px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                  isCurrent ? "text-white" : "text-zinc-300 hover:text-white"
                )}
              >
                <span>{link.label}</span>
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#1D4ED8]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <StatusPulse
            label="GLOBAL DELIVERY • 24/7 SLA"
            compactLabel="GLOBAL DELIVERY • 24/7"
            tone="dark"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>

        {/* Mobile Right Actions (390px zero-overflow layout matching FIG 3.0) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <StatusPulse
            label="24/7"
            tone="dark"
            className="px-2 py-1 text-[10px] tracking-[0.04em]"
          />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="jzs-mobile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
          <Link
            href="/contact"
            onClick={closeAll}
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#1D4ED8] px-2.5 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap"
          >
            <span>Start</span>
            <ArrowRight className="h-3 w-3" strokeWidth={2} />
          </Link>
        </div>
      </div>

      {/* Desktop 18-Subpage Mega-Dropdown */}
      <AnimatePresence>
        {activeDropdown && (
          <div
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className="hidden lg:block"
          >
            <MegaDropdown
              activeId={activeDropdown}
              onSelectCategory={setActiveDropdown}
              onNavigate={() => setActiveDropdown(null)}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}
