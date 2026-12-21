"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Calculator, Check, Loader2 } from "lucide-react";
import {
  calculateProjectEstimate,
  COMPLEXITY_OPTIONS,
  ESTIMATOR_AMC_OPTIONS,
  ESTIMATOR_FEATURES,
  formatUsd,
  PLATFORM_OPTIONS,
  type ComplexityId,
  type EstimatorAmcId,
  type PlatformOptionId,
} from "@/lib/engines/calculations";
import {
  projectEnquirySchema,
  type ProjectEnquiryInput,
} from "@/lib/validation/engines";
import type { ApiActionResponse } from "@/types/database";
import { EngineStatusBanner } from "@/components/engines/EngineStatusBanner";
import { cn } from "@/lib/utils";

/**
 * Engine 1: Interactive Project Cost & Timeline Estimator.
 * Submits validated enquiries to POST /api/enquiries with truthful persistence states.
 */
export function ProjectEstimator() {
  const [submitting, setSubmitting] = useState(false);
  const [responseState, setResponseState] = useState<{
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
  } = useForm<ProjectEnquiryInput>({
    resolver: zodResolver(projectEnquirySchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      companyName: "",
      phone: "",
      platform: "web_saas",
      complexity: "scale",
      featureIds: ["sso_rbac", "analytics"],
      amc: "none",
      projectSummary: "",
      ndaRequested: true,
      sourceRoute: "/contact#estimator",
    },
  });

  const platform = watch("platform") as PlatformOptionId;
  const complexity = watch("complexity") as ComplexityId;
  const rawFeatureIds = watch("featureIds");
  const featureIds = useMemo(() => rawFeatureIds ?? [], [rawFeatureIds]);
  const amc = watch("amc") as EstimatorAmcId;

  const estimate = useMemo(
    () => calculateProjectEstimate({ platform, complexity, featureIds, amc }),
    [platform, complexity, featureIds, amc]
  );

  const toggleFeature = (id: string) => {
    const next = featureIds.includes(id)
      ? featureIds.filter((item) => item !== id)
      : [...featureIds, id];
    setValue("featureIds", next, { shouldValidate: false });
  };

  const onSubmit = async (values: ProjectEnquiryInput) => {
    setSubmitting(true);
    setResponseState(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as ApiActionResponse;
      if (!res.ok) {
        setResponseState({
          tone: "error",
          title: "Submission Could Not Be Processed",
          message: json.message || "Please verify your details and retry.",
          referenceCode: json.referenceCode,
        });
        return;
      }

      setResponseState({
        tone: json.persisted ? "persisted" : "unconfigured",
        title: json.persisted
          ? "Project Enquiry Saved"
          : "Validated Locally — Backend Storage Unconfigured",
        message: json.message,
        referenceCode: json.referenceCode,
      });
    } catch {
      setResponseState({
        tone: "error",
        title: "Network Error",
        message: "Unable to reach the enquiry endpoint. Please retry.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Configuration + Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-8 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
              ENGINE 01 / COST &amp; TIMELINE ESTIMATOR
            </p>
            <h2 className="mt-1 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
              Configure Your Software Scope
            </h2>
          </div>
          <Calculator className="h-5 w-5 text-zinc-400" strokeWidth={1.75} />
        </div>

        {/* Step 1: Platform */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            1. Select Primary Platform
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PLATFORM_OPTIONS.map((item) => {
              const active = platform === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setValue("platform", item.id)}
                  className={cn(
                    "rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                    active
                      ? "border-[#1D4ED8] bg-[#1D4ED8]/[0.04]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] hover:border-zinc-400 hover:bg-white"
                  )}
                >
                  <span className="flex items-center justify-between gap-2 font-heading text-[14px] font-bold text-[#09090B]">
                    <span>{item.label}</span>
                    {active && <Check className="h-4 w-4 text-[#1D4ED8]" strokeWidth={2.5} />}
                  </span>
                  <span className="mt-1 block text-[12px] text-zinc-500">
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Complexity */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            2. Project Complexity
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {COMPLEXITY_OPTIONS.map((item) => {
              const active = complexity === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setValue("complexity", item.id)}
                  className={cn(
                    "rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]",
                    active
                      ? "border-[#09090B] bg-[#09090B] text-white"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] hover:border-zinc-400 hover:bg-white"
                  )}
                >
                  <span className="block font-heading text-[13px] font-bold">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-[11px]",
                      active ? "text-zinc-300" : "text-zinc-500"
                    )}
                  >
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Features */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            3. Optional Scope Modules
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ESTIMATOR_FEATURES.map((feat) => {
              const checked = featureIds.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleFeature(feat.id)}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors",
                    checked
                      ? "border-[#1D4ED8]/60 bg-[#1D4ED8]/[0.05] text-[#09090B]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-700 hover:bg-white"
                  )}
                >
                  <span>{feat.label}</span>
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

        {/* Step 4: AMC Requirement */}
        <div>
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            4. Post-Launch AMC Support
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ESTIMATOR_AMC_OPTIONS.map((item) => {
              const active = amc === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setValue("amc", item.id)}
                  className={cn(
                    "rounded-lg border p-3.5 text-left transition-colors",
                    active
                      ? "border-[#10B981] bg-[#10B981]/[0.06]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] hover:border-zinc-400 hover:bg-white"
                  )}
                >
                  <span className="block font-heading text-[13px] font-bold text-[#09090B]">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-[11px] text-zinc-500">
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 5: Contact Details */}
        <div className="space-y-4 border-t border-[#E4E4E7] pt-6">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            5. Submit Project Enquiry
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="est-name" className="block text-[12px] font-semibold text-[#09090B]">
                Full Name *
              </label>
              <input
                id="est-name"
                type="text"
                {...register("fullName")}
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.fullName && (
                <p className="mt-1 text-[12px] text-red-600">{errors.fullName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="est-email" className="block text-[12px] font-semibold text-[#09090B]">
                Work Email *
              </label>
              <input
                id="est-email"
                type="email"
                {...register("workEmail")}
                placeholder="alex@company.com"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.workEmail && (
                <p className="mt-1 text-[12px] text-red-600">{errors.workEmail.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="est-company" className="block text-[12px] font-semibold text-[#09090B]">
                Company *
              </label>
              <input
                id="est-company"
                type="text"
                {...register("companyName")}
                placeholder="Northwind Systems"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.companyName && (
                <p className="mt-1 text-[12px] text-red-600">{errors.companyName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="est-phone" className="block text-[12px] font-semibold text-[#09090B]">
                Phone (Optional)
              </label>
              <input
                id="est-phone"
                type="tel"
                {...register("phone")}
                placeholder="+1 / +44 / +971 / +91"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="est-summary" className="block text-[12px] font-semibold text-[#09090B]">
              Project Goals &amp; Context *
            </label>
            <textarea
              id="est-summary"
              rows={3}
              {...register("projectSummary")}
              placeholder="Briefly describe users, core workflows, integrations, or target launch date..."
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.projectSummary && (
              <p className="mt-1 text-[12px] text-red-600">{errors.projectSummary.message}</p>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-zinc-700">
            <input
              type="checkbox"
              {...register("ndaRequested")}
              className="h-4 w-4 accent-[#1D4ED8]"
            />
            <span>Flag Mutual NDA preparation with this enquiry</span>
          </label>
        </div>

        {responseState && (
          <EngineStatusBanner
            tone={responseState.tone}
            title={responseState.title}
            message={responseState.message}
            referenceCode={responseState.referenceCode}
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
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Project Enquiry</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </>
          )}
        </button>
      </form>

      {/* Right Sticky Estimate Summary Panel */}
      <aside className="rounded-xl border border-[#09090B] bg-[#09090B] p-6 text-white lg:sticky lg:top-24 lg:col-span-4">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#60A5FA]">
          INDICATIVE ESTIMATE SUMMARY
        </p>

        <div className="mt-5 border-b border-white/10 pb-5">
          <span className="text-[11px] uppercase tracking-[0.08em] text-zinc-400">
            Approved Budget Band
          </span>
          <p className="mt-1 font-heading text-[36px] font-bold leading-none tracking-[-0.03em] text-white">
            {estimate.budgetBand}
          </p>
          <p className="mt-2 text-[13px] text-zinc-300">
            Range: {formatUsd(estimate.minUsd)} – {formatUsd(estimate.maxUsd)}
          </p>
        </div>

        <dl className="mt-5 space-y-3 text-[13px]">
          <div className="flex justify-between gap-3">
            <dt className="text-zinc-400">Estimated Timeline</dt>
            <dd className="font-heading font-semibold text-white">
              {estimate.timelineLabel}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-zinc-400">Selected Platform</dt>
            <dd className="text-right font-medium text-zinc-200">
              {PLATFORM_OPTIONS.find((p) => p.id === platform)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-zinc-400">Complexity</dt>
            <dd className="text-right font-medium text-zinc-200">
              {COMPLEXITY_OPTIONS.find((c) => c.id === complexity)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-zinc-400">Scope Modules</dt>
            <dd className="font-medium text-zinc-200">{featureIds.length} selected</dd>
          </div>
          {estimate.amcMonthlyMin > 0 && (
            <div className="flex justify-between gap-3 border-t border-white/10 pt-3">
              <dt className="text-zinc-400">Optional AMC</dt>
              <dd className="text-right font-medium text-[#34D399]">
                {formatUsd(estimate.amcMonthlyMin)}–{formatUsd(estimate.amcMonthlyMax)}/mo
              </dd>
            </div>
          )}
        </dl>

        <p className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 text-[11px] leading-relaxed text-zinc-400">
          Indicative planning estimate only — not a binding quotation. Final
          pricing and milestones are confirmed inside an executed Statement of
          Work (SOW) after technical discovery.
        </p>
      </aside>
    </div>
  );
}
