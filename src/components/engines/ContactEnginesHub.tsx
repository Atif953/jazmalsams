"use client";

import { useEffect, useState } from "react";
import { Calculator, Calendar, ShieldCheck } from "lucide-react";
import { ProjectEstimator } from "@/components/engines/ProjectEstimator";
import { MutualNdaWorkflow } from "@/components/engines/MutualNdaWorkflow";
import { ArchitectScheduler } from "@/components/engines/ArchitectScheduler";
import type { IntegrationStatus } from "@/types/database";
import { cn } from "@/lib/utils";

type EngineTabId = "estimator" | "nda" | "scheduler";

const TABS: Array<{
  id: EngineTabId;
  label: string;
  sublabel: string;
  icon: typeof Calculator;
}> = [
  {
    id: "estimator",
    label: "Cost & Timeline Estimator",
    sublabel: "$5K–$50K+ Slabs",
    icon: Calculator,
  },
  {
    id: "nda",
    label: "Mutual NDA Draft",
    sublabel: "Downloadable PDF",
    icon: ShieldCheck,
  },
  {
    id: "scheduler",
    label: "15-Min Discovery Call",
    sublabel: "5 Timezones",
    icon: Calendar,
  },
];

/**
 * Tabbed workspace uniting Engines 1, 2 & 3 on /contact with live server readiness indicators.
 */
export function ContactEnginesHub() {
  const [activeTab, setActiveTab] = useState<EngineTabId>("estimator");
  const [status, setStatus] = useState<IntegrationStatus | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "nda" || hash === "scheduler" || hash === "estimator") {
        setActiveTab(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: IntegrationStatus | null) => {
        if (data) setStatus(data);
      })
      .catch(() => {
        setStatus(null);
      });
  }, []);

  const selectTab = (id: EngineTabId) => {
    setActiveTab(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Integration Status Strip (Honest Runtime Readiness) */}
      {status && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-4 py-3 text-[11px]">
          <span className="mr-1 font-heading font-bold uppercase tracking-[0.08em] text-zinc-500">
            Backend Status:
          </span>
          {[
            { label: "Database", active: status.databaseConfigured },
            { label: "Email", active: status.emailConfigured },
            { label: "E-Signature", active: status.ndaSigningConfigured },
            { label: "Calendar", active: status.calendarConfigured },
          ].map((item) => (
            <span
              key={item.label}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-semibold",
                item.active
                  ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]"
                  : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-600"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  item.active ? "bg-[#10B981]" : "bg-zinc-400"
                )}
              />
              {item.label}: {item.active ? "Connected" : "Unconfigured"}
            </span>
          ))}
        </div>
      )}

      {/* Tab Switcher */}
      <div
        role="tablist"
        aria-label="Conversion workflow engines"
        className="grid grid-cols-1 gap-2 rounded-xl border border-[#E4E4E7] bg-white p-1.5 sm:grid-cols-3"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(tab.id)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                active
                  ? "bg-[#09090B] text-white"
                  : "text-zinc-700 hover:bg-[#FAFAFA] hover:text-[#09090B]"
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border",
                  active
                    ? "border-white/15 bg-white/10 text-[#60A5FA]"
                    : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-500"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-heading text-[13px] font-bold">
                  {tab.label}
                </span>
                <span
                  className={cn(
                    "block text-[11px]",
                    active ? "text-zinc-400" : "text-zinc-500"
                  )}
                >
                  {tab.sublabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Engine Panel */}
      <div role="tabpanel">
        {activeTab === "estimator" && <ProjectEstimator />}
        {activeTab === "nda" && <MutualNdaWorkflow />}
        {activeTab === "scheduler" && <ArchitectScheduler />}
      </div>
    </div>
  );
}
