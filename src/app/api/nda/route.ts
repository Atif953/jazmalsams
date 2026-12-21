import { NextResponse } from "next/server";
import { ndaRequestSchema } from "@/lib/validation/engines";
import { generateMutualNdaDraftPdf } from "@/lib/pdf/nda-pdf";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getIntegrationStatus } from "@/lib/server/env";
import {
  checkRateLimit,
  generateReferenceCode,
  getClientKey,
  rateLimitedResponse,
  readSafeJson,
} from "@/lib/server/http";

export async function POST(request: Request) {
  if (!checkRateLimit(`nda:${getClientKey(request)}`)) {
    return rateLimitedResponse();
  }

  const parsedJson = await readSafeJson(request);
  if (!parsedJson.ok) return parsedJson.response;

  const result = ndaRequestSchema.safeParse(parsedJson.data);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: "validation_error",
        message: "Please complete all required Mutual NDA fields.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = result.data;
  const referenceCode = generateReferenceCode("NDA");
  const draft = generateMutualNdaDraftPdf(input, referenceCode);
  const integrations = getIntegrationStatus();
  const supabase = getSupabaseServerClient();

  const signatureStatus = integrations.ndaSigningConfigured
    ? "pending_authorized_signing"
    : "draft_prepared";

  const payload = {
    referenceCode,
    filename: draft.filename,
    sha256: draft.sha256,
    signatureStatus,
    countersigned: false,
    emailDispatched: false,
  };

  if (!supabase || !integrations.databaseConfigured) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted: false,
        status: "unconfigured",
        message:
          "Mutual NDA draft PDF is ready for download. This document is unsigned and pending authorized execution; database storage, email delivery, and e-signature integrations are not configured in this environment.",
        integrations: {
          databaseConfigured: false,
          emailConfigured: integrations.emailConfigured,
          ndaSigningConfigured: integrations.ndaSigningConfigured,
        },
        data: payload,
      },
      { status: 202 }
    );
  }

  const { error } = await supabase.from("nda_requests").insert({
    reference_code: referenceCode,
    company_name: input.companyName,
    company_jurisdiction: input.companyJurisdiction,
    company_address: input.companyAddress,
    representative_name: input.representativeName,
    representative_title: input.representativeTitle,
    representative_email: input.representativeEmail,
    project_title: input.projectTitle,
    project_scope: input.projectScope,
    effective_date: input.effectiveDate,
    term_months: input.termMonths,
    document_sha256: draft.sha256,
    signature_status: signatureStatus,
    signing_provider: process.env.NDA_SIGNING_PROVIDER || null,
    email_delivery_status: "not_sent",
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        referenceCode,
        persisted: false,
        status: "error",
        message: "Unable to record the Mutual NDA request right now.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      persisted: true,
      status: "persisted",
      message:
        "Mutual NDA draft recorded with status pending authorized signatures. No signature has been applied and no email has been dispatched.",
      integrations: {
        databaseConfigured: true,
        emailConfigured: integrations.emailConfigured,
        ndaSigningConfigured: integrations.ndaSigningConfigured,
      },
      data: payload,
    },
    { status: 201 }
  );
}
