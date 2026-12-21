"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, FileCheck2, Loader2, ShieldCheck } from "lucide-react";
import {
  ndaRequestSchema,
  type NdaRequestInput,
} from "@/lib/validation/engines";
import type { ApiActionResponse, NdaSignatureStatus } from "@/types/database";
import { SITE_META } from "@/config/site";
import { EngineStatusBanner } from "@/components/engines/EngineStatusBanner";
import { cn } from "@/lib/utils";

interface NdaResponseData {
  referenceCode: string;
  filename: string;
  sha256: string;
  signatureStatus: NdaSignatureStatus;
  countersigned: boolean;
  emailDispatched: boolean;
}

const SIGNATURE_STEPS = [
  { key: "draft", label: "Draft PDF Prepared" },
  { key: "client", label: "Authorized Client Signature" },
  { key: "company", label: "Gradorra Private Ltd Countersignature" },
  { key: "executed", label: "Executed & Binding" },
] as const;

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Engine 2: Mutual NDA Workflow.
 * Generates a real downloadable DRAFT PDF and tracks signature status truthfully
 * without fabricating countersignatures, legal execution, or email dispatch.
 */
export function MutualNdaWorkflow() {
  const [submitting, setSubmitting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [lastPayload, setLastPayload] = useState<NdaRequestInput | null>(null);
  const [ndaRecord, setNdaRecord] = useState<NdaResponseData | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    tone: "persisted" | "unconfigured" | "error";
    title: string;
    message: string;
    referenceCode?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NdaRequestInput>({
    resolver: zodResolver(ndaRequestSchema),
    defaultValues: {
      companyName: "",
      companyJurisdiction: "",
      companyAddress: "",
      representativeName: "",
      representativeTitle: "",
      representativeEmail: "",
      projectTitle: "",
      projectScope: "",
      effectiveDate: todayIso(),
      termMonths: 24,
      clientConsent: false,
    },
  });

  const onSubmit = async (values: NdaRequestInput) => {
    setSubmitting(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/nda", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as ApiActionResponse<NdaResponseData>;
      if (!res.ok || !json.data) {
        setStatusBanner({
          tone: "error",
          title: "NDA Draft Preparation Failed",
          message: json.message || "Please verify all required NDA fields.",
        });
        return;
      }

      setLastPayload(values);
      setNdaRecord(json.data);
      setStatusBanner({
        tone: json.persisted ? "persisted" : "unconfigured",
        title: json.persisted
          ? "NDA Draft Recorded — Pending Authorized Signatures"
          : "Draft PDF Ready — Not Yet Executed or Emailed",
        message: json.message,
        referenceCode: json.data.referenceCode,
      });
    } catch {
      setStatusBanner({
        tone: "error",
        title: "Network Error",
        message: "Unable to prepare the Mutual NDA draft right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!lastPayload) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/nda/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lastPayload,
          referenceCode: ndaRecord?.referenceCode,
        }),
      });
      if (!res.ok) {
        setStatusBanner({
          tone: "error",
          title: "PDF Download Failed",
          message: "Unable to stream the draft PDF. Please regenerate.",
        });
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = ndaRecord?.filename || "JZS-Mutual-NDA-DRAFT.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setStatusBanner({
        tone: "error",
        title: "Download Error",
        message: "Could not download the draft PDF file.",
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#047857]">
              ENGINE 02 / MUTUAL NDA WORKFLOW
            </p>
            <h2 className="mt-1 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
              Prepare Bilateral Mutual NDA Draft
            </h2>
          </div>
          <ShieldCheck className="h-5 w-5 text-[#10B981]" strokeWidth={1.75} />
        </div>

        {/* Entity Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nda-company" className="block text-[12px] font-semibold text-[#09090B]">
              Legal Entity Name *
            </label>
            <input
              id="nda-company"
              type="text"
              {...register("companyName")}
              placeholder="Northwind Holdings Inc."
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.companyName && (
              <p className="mt-1 text-[12px] text-red-600">{errors.companyName.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="nda-jurisdiction" className="block text-[12px] font-semibold text-[#09090B]">
              Jurisdiction of Incorporation *
            </label>
            <input
              id="nda-jurisdiction"
              type="text"
              {...register("companyJurisdiction")}
              placeholder="Delaware, USA / England & Wales / India"
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.companyJurisdiction && (
              <p className="mt-1 text-[12px] text-red-600">
                {errors.companyJurisdiction.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="nda-address" className="block text-[12px] font-semibold text-[#09090B]">
            Registered Business Address *
          </label>
          <input
            id="nda-address"
            type="text"
            {...register("companyAddress")}
            placeholder="Street, City, State/Province, Postal Code, Country"
            className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
          />
          {errors.companyAddress && (
            <p className="mt-1 text-[12px] text-red-600">{errors.companyAddress.message}</p>
          )}
        </div>

        {/* Representative Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="nda-rep-name" className="block text-[12px] font-semibold text-[#09090B]">
              Authorized Representative *
            </label>
            <input
              id="nda-rep-name"
              type="text"
              {...register("representativeName")}
              placeholder="Jordan Patel"
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.representativeName && (
              <p className="mt-1 text-[12px] text-red-600">
                {errors.representativeName.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="nda-rep-title" className="block text-[12px] font-semibold text-[#09090B]">
              Title / Role *
            </label>
            <input
              id="nda-rep-title"
              type="text"
              {...register("representativeTitle")}
              placeholder="CTO / Director"
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.representativeTitle && (
              <p className="mt-1 text-[12px] text-red-600">
                {errors.representativeTitle.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="nda-rep-email" className="block text-[12px] font-semibold text-[#09090B]">
              Corporate Email *
            </label>
            <input
              id="nda-rep-email"
              type="email"
              {...register("representativeEmail")}
              placeholder="jordan@company.com"
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.representativeEmail && (
              <p className="mt-1 text-[12px] text-red-600">
                {errors.representativeEmail.message}
              </p>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="nda-project" className="block text-[12px] font-semibold text-[#09090B]">
              Project Reference Title *
            </label>
            <input
              id="nda-project"
              type="text"
              {...register("projectTitle")}
              placeholder="Enterprise Platform Architecture Review"
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.projectTitle && (
              <p className="mt-1 text-[12px] text-red-600">{errors.projectTitle.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="nda-date" className="block text-[12px] font-semibold text-[#09090B]">
              Effective Date *
            </label>
            <input
              id="nda-date"
              type="date"
              {...register("effectiveDate")}
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.effectiveDate && (
              <p className="mt-1 text-[12px] text-red-600">{errors.effectiveDate.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="nda-scope" className="block text-[12px] font-semibold text-[#09090B]">
            Confidential Scope Summary *
          </label>
          <textarea
            id="nda-scope"
            rows={3}
            {...register("projectScope")}
            placeholder="Describe the systems, technical documents, or commercial information to be covered under mutual confidentiality..."
            className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
          />
          {errors.projectScope && (
            <p className="mt-1 text-[12px] text-red-600">{errors.projectScope.message}</p>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-4">
          <input
            type="checkbox"
            {...register("clientConsent")}
            className="mt-1 h-4 w-4 accent-[#1D4ED8]"
          />
          <span className="text-[12px] leading-relaxed text-zinc-700">
            I confirm these details are accurate to prepare an{" "}
            <strong className="font-semibold text-[#09090B]">unsigned draft</strong>{" "}
            Mutual NDA between the listed entity and {SITE_META.parentEntity}. I
            understand this draft is not legally countersigned or binding until
            executed by authorized signatories of both parties.
          </span>
        </label>
        {errors.clientConsent && (
          <p className="text-[12px] text-red-600">{errors.clientConsent.message}</p>
        )}

        {statusBanner && (
          <EngineStatusBanner
            tone={statusBanner.tone}
            title={statusBanner.title}
            message={statusBanner.message}
            referenceCode={statusBanner.referenceCode}
          />
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Preparing Draft...</span>
              </>
            ) : (
              <>
                <FileCheck2 className="h-4 w-4" strokeWidth={2} />
                <span>Prepare Mutual NDA Draft</span>
              </>
            )}
          </button>

          {ndaRecord && lastPayload && (
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1D4ED8] bg-[#1D4ED8] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" strokeWidth={2} />
              )}
              <span>Download Draft PDF</span>
            </button>
          )}
        </div>
      </form>

      {/* Right Signature Status Tracker */}
      <aside className="rounded-xl border border-[#E4E4E7] bg-white p-6 lg:sticky lg:top-24 lg:col-span-4">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
          SIGNATURE WORKFLOW STATUS
        </p>
        <h3 className="mt-1 font-heading text-[18px] font-bold text-[#09090B]">
          Authorized Execution Tracker
        </h3>

        <ol className="mt-5 space-y-3">
          {SIGNATURE_STEPS.map((step, idx) => {
            const isDraftReady = Boolean(ndaRecord) && idx === 0;
            const isPendingStep = Boolean(ndaRecord) && idx > 0;
            return (
              <li
                key={step.key}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-[12px]",
                  isDraftReady
                    ? "border-[#10B981]/40 bg-[#10B981]/[0.07] text-[#065F46]"
                    : "border-[#E4E4E7] bg-[#FAFAFA] text-zinc-600"
                )}
              >
                <span className="font-medium">
                  0{idx + 1}. {step.label}
                </span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em]",
                    isDraftReady
                      ? "bg-[#10B981]/20 text-[#065F46]"
                      : isPendingStep
                        ? "bg-amber-100 text-amber-800"
                        : "bg-zinc-200/70 text-zinc-500"
                  )}
                >
                  {isDraftReady ? "Ready" : isPendingStep ? "Pending" : "Idle"}
                </span>
              </li>
            );
          })}
        </ol>

        {ndaRecord && (
          <dl className="mt-5 space-y-2 border-t border-[#E4E4E7] pt-4 text-[11px]">
            <div>
              <dt className="font-semibold text-zinc-500">Reference Code</dt>
              <dd className="font-mono text-[#09090B]">{ndaRecord.referenceCode}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-500">SHA-256 Digest</dt>
              <dd className="break-all font-mono text-[10px] text-zinc-600">
                {ndaRecord.sha256}
              </dd>
            </div>
            <div className="flex justify-between pt-1">
              <dt className="font-semibold text-zinc-500">Countersigned</dt>
              <dd className="font-bold text-amber-700">No (Pending)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-semibold text-zinc-500">Email Sent</dt>
              <dd className="font-bold text-zinc-700">No (Unconfigured)</dd>
            </div>
          </dl>
        )}

        <p className="mt-5 border-t border-[#E4E4E7] pt-4 text-[11px] leading-relaxed text-zinc-500">
          Governing law: India, exclusive jurisdiction of {SITE_META.jurisdiction}.
          Authorized e-signature routing activates once `NDA_SIGNING_PROVIDER`
          credentials are configured on the server.
        </p>
      </aside>
    </div>
  );
}
