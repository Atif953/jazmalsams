/**
 * PostgreSQL / Supabase domain types for Phase 3 conversion engines.
 * Kept strictly aligned with supabase/migrations/20261221_phase3_conversion_engines.sql.
 */

export type BudgetSlab = "$5K–$15K" | "$15K–$50K" | "$50K+";

export type SupportedTimezoneCode =
  | "US EST"
  | "UK GMT"
  | "UAE GST"
  | "EU CET"
  | "India IST";

export type NdaSignatureStatus =
  | "draft_prepared"
  | "pending_authorized_signing"
  | "awaiting_client_signature"
  | "awaiting_company_signature"
  | "executed"
  | "voided";

export type BookingStatus =
  | "pending_calendar_confirmation"
  | "confirmed"
  | "reschedule_requested"
  | "cancelled";

export type AmcTierId = "essential" | "growth" | "mission_critical";
export type AmcCoverageId = "business_hours" | "extended_16x6" | "follow_the_sun_24x7";
export type AmcResponseId = "2h" | "45m" | "15m";

export interface IntegrationStatus {
  databaseConfigured: boolean;
  emailConfigured: boolean;
  ndaSigningConfigured: boolean;
  calendarConfigured: boolean;
  monitoringConfigured: boolean;
}

export interface ApiActionResponse<T = undefined> {
  ok: boolean;
  referenceCode?: string;
  persisted: boolean;
  status: "persisted" | "unconfigured" | "validation_error" | "error";
  message: string;
  integrations?: Partial<IntegrationStatus>;
  data?: T;
  fieldErrors?: Record<string, string[] | undefined>;
}
