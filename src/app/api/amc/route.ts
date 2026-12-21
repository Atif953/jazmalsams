import { NextResponse } from "next/server";
import { amcConfigurationSchema } from "@/lib/validation/engines";
import { calculateAmcEstimate } from "@/lib/engines/calculations";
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
  if (!checkRateLimit(`amc:${getClientKey(request)}`)) {
    return rateLimitedResponse();
  }

  const parsedJson = await readSafeJson(request);
  if (!parsedJson.ok) return parsedJson.response;

  const result = amcConfigurationSchema.safeParse(parsedJson.data);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: "validation_error",
        message: "Please complete all required AMC configuration fields.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = result.data;
  const estimate = calculateAmcEstimate({
    tier: input.slaTier,
    coverage: input.coverageWindow,
    responseTarget: input.responseTarget,
    moduleIds: input.maintenanceModules,
    billingCycle: input.billingCycle,
  });

  const referenceCode = generateReferenceCode("AMC");
  const integrations = getIntegrationStatus();
  const supabase = getSupabaseServerClient();

  const payload = {
    referenceCode,
    estimate,
    slaActive: false,
    monitoringActive: false,
  };

  if (!supabase || !integrations.databaseConfigured) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted: false,
        status: "unconfigured",
        message:
          "AMC configuration validated with an indicative estimate, but database persistence and monitoring integrations are not configured in this environment. No SLA or monitoring service is active.",
        integrations: {
          databaseConfigured: false,
          monitoringConfigured: integrations.monitoringConfigured,
          emailConfigured: integrations.emailConfigured,
        },
        data: payload,
      },
      { status: 202 }
    );
  }

  const { error } = await supabase.from("amc_configurations").insert({
    reference_code: referenceCode,
    full_name: input.fullName,
    work_email: input.workEmail,
    company_name: input.companyName,
    application_summary: input.applicationSummary,
    sla_tier: input.slaTier,
    coverage_window: input.coverageWindow,
    response_target: input.responseTarget,
    maintenance_modules: input.maintenanceModules,
    billing_cycle: input.billingCycle,
    estimated_monthly_usd: estimate.effectiveMonthlyUsd,
    estimated_annual_usd: estimate.annualUsd,
    sla_status: "inquiry_submitted",
    monitoring_active: false,
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        referenceCode,
        persisted: false,
        status: "error",
        message: "Unable to save your AMC configuration enquiry right now.",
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
        "AMC configuration enquiry saved to database. Actual SLA enforcement and uptime monitoring begin only after onboarding audit and executed SOW.",
      integrations: {
        databaseConfigured: true,
        monitoringConfigured: integrations.monitoringConfigured,
        emailConfigured: integrations.emailConfigured,
      },
      data: payload,
    },
    { status: 201 }
  );
}
