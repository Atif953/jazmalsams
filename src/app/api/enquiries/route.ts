import { NextResponse } from "next/server";
import { projectEnquirySchema } from "@/lib/validation/engines";
import { calculateProjectEstimate } from "@/lib/engines/calculations";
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
  if (!checkRateLimit(`enquiries:${getClientKey(request)}`)) {
    return rateLimitedResponse();
  }

  const parsedJson = await readSafeJson(request);
  if (!parsedJson.ok) return parsedJson.response;

  const result = projectEnquirySchema.safeParse(parsedJson.data);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: "validation_error",
        message: "Please correct the highlighted enquiry fields.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = result.data;
  const estimate = calculateProjectEstimate({
    platform: input.platform,
    complexity: input.complexity,
    featureIds: input.featureIds,
    amc: input.amc,
  });

  const referenceCode = generateReferenceCode("ENQ");
  const integrations = getIntegrationStatus();
  const supabase = getSupabaseServerClient();

  if (!supabase || !integrations.databaseConfigured) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted: false,
        status: "unconfigured",
        message:
          "Enquiry validated and prepared with an indicative estimate, but database persistence and email notifications are not yet configured in this environment. No enquiry has been stored or emailed.",
        integrations: {
          databaseConfigured: false,
          emailConfigured: integrations.emailConfigured,
        },
        data: { estimate },
      },
      { status: 202 }
    );
  }

  const { error } = await supabase.from("project_inquiries").insert({
    reference_code: referenceCode,
    full_name: input.fullName,
    work_email: input.workEmail,
    company_name: input.companyName,
    phone: input.phone || null,
    selected_platform: input.platform,
    selected_complexity: input.complexity,
    selected_features: input.featureIds,
    selected_amc_tier: input.amc,
    estimated_budget_band: estimate.budgetBand,
    estimated_min_usd: estimate.minUsd,
    estimated_max_usd: estimate.maxUsd,
    estimated_timeline_label: estimate.timelineLabel,
    project_summary: input.projectSummary,
    nda_requested: input.ndaRequested,
    source_route: input.sourceRoute,
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        referenceCode,
        persisted: false,
        status: "error",
        message:
          "Unable to save your enquiry to the database right now. Please retry later.",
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
      message: integrations.emailConfigured
        ? "Enquiry saved to database. Email dispatch workflow is queued."
        : "Enquiry saved to database. Automated email notification requires email provider credentials.",
      integrations: {
        databaseConfigured: true,
        emailConfigured: integrations.emailConfigured,
      },
      data: { estimate },
    },
    { status: 201 }
  );
}
