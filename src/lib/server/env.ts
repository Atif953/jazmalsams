import type { IntegrationStatus } from "@/types/database";

/**
 * Server-only integration readiness check.
 * Returns safe boolean flags ONLY — never leaks API keys, URLs, or credentials to clients.
 */
export function getIntegrationStatus(): IntegrationStatus {
  const hasSupabase = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const hasEmail = Boolean(
    process.env.RESEND_API_KEY ||
      (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
  );

  const hasNdaSigning = Boolean(
    process.env.NDA_SIGNING_PROVIDER && process.env.NDA_SIGNING_PROVIDER_API_KEY
  );

  const hasCalendar = Boolean(
    process.env.CALENDAR_PROVIDER && process.env.CALENDAR_PROVIDER_API_KEY
  );

  const hasMonitoring = Boolean(process.env.AMC_MONITORING_WEBHOOK_URL);

  return {
    databaseConfigured: hasSupabase,
    emailConfigured: hasEmail,
    ndaSigningConfigured: hasNdaSigning,
    calendarConfigured: hasCalendar,
    monitoringConfigured: hasMonitoring,
  };
}
