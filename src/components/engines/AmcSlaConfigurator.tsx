"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Clock, Loader2 } from "lucide-react";
import {
  AMC_COVERAGE_OPTIONS,
  AMC_MAINTENANCE_MODULES,
  AMC_RESPONSE_OPTIONS,
  AMC_TIERS,
  calculateAmcEstimate,
  formatUsd,
} from "@/lib/engines/calculations";
import {
  amcConfigurationSchema,
  type AmcConfigurationInput,
} from "@/lib/validation/engines";
import type {
  AmcCoverageId,
  AmcResponseId,
  AmcTierId,
  ApiActionResponse,
} from "@/types/database";
import { EngineStatusBanner } from "@/components/engines/EngineStatusBanner";
import { cn } from "@/lib/utils";

/**
 * Engine 4: 24/7 AMC & Support SLA Configurator (mounted on /services/maintenance-amc).
 * Submits validated configuration enquiries to POST /api/amc without claiming live monitoring.
 */
export function AmcSlaConfigurator() {
  const [submitting, setSubmitting] = useState(false);
  const [statusState, setStatusState] = useState<{
    tone: "persisted" | "unconfigured" | "error";
    title: string;
    message: string;
    referenceCode?: string;
  } | null>(null);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<AmcConfigurationInput>({
    resolver: zodResolver(amcConfigurationSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      companyName: "",
      applicationSummary: "",
      slaTier: "growth",
      coverageWindow: "extended_16x6",
      responseTarget: "45m",
      maintenanceModules: ["security_patching", "uptime_probes"],
      billingCycle: "annual",
    },
  });

  const slaTier = watch("slaTier") as AmcTierId;
  const coverageWindow = watch("coverageWindow") as AmcCoverageId;
  const responseTarget = watch("responseTarget") as AmcResponseId;
  const rawMaintenanceModules = watch("maintenanceModules");
  const maintenanceModules = useMemo(
    () => rawMaintenanceModules ?? [],
    [rawMaintenanceModules]
  );
  const billingCycle = watch("billingCycle");

  const estimate = useMemo(
    () =>
      calculateAmcEstimate({
        tier: slaTier,
        coverage: coverageWindow,
        responseTarget,
        moduleIds: maintenanceModules,
        billingCycle,
      }),
    [slaTier, coverageWindow, responseTarget, maintenanceModules, billingCycle]
  );

  const toggleModule = (id: string) => {
    const next = maintenanceModules.includes(id)
      ? maintenanceModules.filter((item) => item !== id)
      : [...maintenanceModules, id];
    setValue("maintenanceModules", next);
  };

  const onSubmit = async (values: AmcConfigurationInput) => {
    setSubmitting(true);
    setStatusState(null);
    try {
      const res = await fetch("/api/amc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as ApiActionResponse;
      if (!res.ok) {
        setStatusState({
          tone: "error",
          title: "AMC Enquiry Validation Failed",
          message: json.message || "Please review your AMC configuration details.",
        });
        return;
      }

      setStatusState({
        tone: json.persisted ? "persisted" : "unconfigured",
        title: json.persisted
          ? "AMC Configuration Enquiry Recorded"
          : "Configuration Validated — Backend Unconfigured",
        message: json.message,
        referenceCode: json.referenceCode,
      });
    } catch {
      setStatusState({
        tone: "error",
        title: "Network Error",
        message: "Unable to submit your AMC configuration right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-7 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#047857]">
              ENGINE 04 / AMC &amp; SLA CONFIGURATOR
            </p>
            <h2 className="mt-1 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
              Configure Maintenance &amp; Response SLA
            </h2>
          </div>
          <Clock className="h-5 w-5 text-[#10B981]" strokeWidth={1.75} />
        </div>

        {/* SLA Tier */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            1. Select Base SLA Tier
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {AMC_TIERS.map((tier) => {
              const active = slaTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setValue("slaTier", tier.id)}
                  className={cn(
                    "rounded-lg border p-4 text-left transition-colors",
                    active
                      ? "border-[#09090B] bg-[#09090B] text-white"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] hover:border-zinc-400 hover:bg-white"
                  )}
                >
                  <span className="block font-heading text-[14px] font-bold">
                    {tier.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-[11px]",
                      active ? "text-[#34D399]" : "text-[#047857]"
                    )}
                  >
                    {tier.includedHours} hrs/mo base • {formatUsd(tier.baseMonthlyUsd)}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 block text-[11px] leading-snug",
                      active ? "text-zinc-300" : "text-zinc-500"
                    )}
                  >
                    {tier.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Coverage & Response Target */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
              2. Support Coverage Window
            </p>
            <div className="mt-2.5 space-y-2">
              {AMC_COVERAGE_OPTIONS.map((opt) => {
                const active = coverageWindow === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setValue("coverageWindow", opt.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-[12px] font-medium transition-colors",
                      active
                        ? "border-[#1D4ED8] bg-[#1D4ED8]/[0.05] text-[#09090B]"
                        : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-700 hover:bg-white"
                    )}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[11px] font-semibold text-zinc-500">
                      {opt.deltaUsd > 0 ? `+${formatUsd(opt.deltaUsd)}` : "Base"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
              3. P1 Response Target
            </p>
            <div className="mt-2.5 space-y-2">
              {AMC_RESPONSE_OPTIONS.map((opt) => {
                const active = responseTarget === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setValue("responseTarget", opt.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-[12px] font-medium transition-colors",
                      active
                        ? "border-[#10B981] bg-[#10B981]/[0.07] text-[#09090B]"
                        : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-700 hover:bg-white"
                    )}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[11px] font-semibold text-zinc-500">
                      {opt.deltaUsd > 0 ? `+${formatUsd(opt.deltaUsd)}` : "Base"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Maintenance Requirements */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            4. Maintenance Modules
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {AMC_MAINTENANCE_MODULES.map((mod) => {
              const checked = maintenanceModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleModule(mod.id)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 text-left text-[12px] font-medium transition-colors",
                    checked
                      ? "border-[#1D4ED8]/60 bg-[#1D4ED8]/[0.05] text-[#09090B]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-700 hover:bg-white"
                  )}
                >
                  <span>{mod.label}</span>
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                      checked
                        ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                        : "border-zinc-300 bg-white"
                    )}
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Billing Cycle Toggle */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            5. Contract Term Preference
          </p>
          <div className="mt-2.5 inline-flex rounded-full border border-[#E4E4E7] bg-[#FAFAFA] p-1">
            {(["monthly", "annual"] as const).map((cycle) => (
              <button
                key={cycle}
                type="button"
                onClick={() => setValue("billingCycle", cycle)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors",
                  billingCycle === cycle
                    ? "bg-[#09090B] text-white"
                    : "text-zinc-600 hover:text-[#09090B]"
                )}
              >
                {cycle === "monthly" ? "Monthly Rolling" : "Annual Contract (−12%)"}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Details */}
        <div className="space-y-4 border-t border-[#E4E4E7] pt-6">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            6. Submit AMC Configuration Enquiry
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="amc-name" className="block text-[12px] font-semibold text-[#09090B]">
                Full Name *
              </label>
              <input
                id="amc-name"
                type="text"
                {...register("fullName")}
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-red-600">{errors.fullName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="amc-email" className="block text-[12px] font-semibold text-[#09090B]">
                Work Email *
              </label>
              <input
                id="amc-email"
                type="email"
                {...register("workEmail")}
                placeholder="alex@company.com"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.workEmail && (
                <p className="mt-1 text-[11px] text-red-600">{errors.workEmail.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="amc-company" className="block text-[12px] font-semibold text-[#09090B]">
                Company *
              </label>
              <input
                id="amc-company"
                type="text"
                {...register("companyName")}
                placeholder="Northwind Systems"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.companyName && (
                <p className="mt-1 text-[11px] text-red-600">{errors.companyName.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="amc-summary" className="block text-[12px] font-semibold text-[#09090B]">
              Existing Application &amp; Stack Summary *
            </label>
            <textarea
              id="amc-summary"
              rows={3}
              {...register("applicationSummary")}
              placeholder="Outline frameworks, cloud provider, user load, known pain points, or existing support gaps..."
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.applicationSummary && (
              <p className="mt-1 text-[11px] text-red-600">
                {errors.applicationSummary.message}
              </p>
            )}
          </div>
        </div>

        {statusState && (
          <EngineStatusBanner
            tone={statusState.tone}
            title={statusState.title}
            message={statusState.message}
            referenceCode={statusState.referenceCode}
          />
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Configuration...</span>
            </>
          ) : (
            <>
              <span>Submit AMC Configuration</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </>
          )}
        </button>
      </form>

      {/* Right Summary Panel */}
      <aside className="rounded-xl border border-[#09090B] bg-[#09090B] p-6 text-white lg:sticky lg:top-24 lg:col-span-4">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#34D399]">
          INDICATIVE AMC ESTIMATE
        </p>

        <div className="mt-5 border-b border-white/10 pb-5">
          <span className="text-[11px] uppercase tracking-[0.08em] text-zinc-400">
            Estimated Retainer ({billingCycle})
          </span>
          <p className="mt-1 font-heading text-[34px] font-bold leading-none tracking-[-0.03em] text-white">
            {formatUsd(estimate.effectiveMonthlyUsd)}
            <span className="text-[14px] font-medium text-zinc-400"> / mo</span>
          </p>
          <p className="mt-2 text-[12px] text-zinc-300">
            Annualized total: {formatUsd(estimate.annualUsd)}
            {estimate.annualSavingsUsd > 0 && (
              <span className="ml-1 text-[#34D399]">
                (save {formatUsd(estimate.annualSavingsUsd)}/yr)
              </span>
            )}
          </p>
        </div>

        <dl className="mt-5 space-y-2.5 text-[12px]">
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-400">Base Tier</dt>
            <dd className="font-semibold text-white">
              {AMC_TIERS.find((t) => t.id === slaTier)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-400">Included Hours</dt>
            <dd className="font-semibold text-white">{estimate.includedHours} hrs / mo</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-400">Coverage</dt>
            <dd className="text-right font-medium text-zinc-200">
              {AMC_COVERAGE_OPTIONS.find((c) => c.id === coverageWindow)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-400">P1 Target</dt>
            <dd className="font-semibold text-[#34D399]">
              {AMC_RESPONSE_OPTIONS.find((r) => r.id === responseTarget)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-400">Add-On Modules</dt>
            <dd className="font-medium text-zinc-200">
              {maintenanceModules.length} selected
            </dd>
          </div>
        </dl>

        <p className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 text-[11px] leading-relaxed text-zinc-400">
          Indicative estimate only. Live monitoring, ticketing escalation, and
          SLA enforcement activate solely after onboarding audit and executed AMC
          SOW.
        </p>
      </aside>
    </div>
  );
}
