/**
 * PostgreSQL / Supabase-ready domain types for Phase 3 conversion engines.
 * No live submissions are simulated; backend routes persist records when configured.
 */

export type BudgetSlab = "$5K–$15K" | "$15K–$50K" | "$50K+";

export interface ProjectInquiryRecord {
  id: string;
  full_name: string;
  work_email: string;
  company_name: string;
  project_summary: string;
  selected_platform: string | null;
  selected_complexity: string | null;
  selected_amc_tier: string | null;
  estimated_budget_band: BudgetSlab | null;
  nda_requested: boolean;
  nda_status: "not_requested" | "pending_signature" | "signed";
  created_at: string;
}

export interface DiscoveryBookingRecord {
  id: string;
  inquiry_id: string | null;
  visitor_timezone: string;
  slot_iso: string;
  duration_minutes: 15;
  status: "requested" | "confirmed" | "cancelled";
  created_at: string;
}

export interface AmcConfigurationRecord {
  id: string;
  work_email: string;
  company_name: string;
  support_scope: string;
  response_sla: string;
  billing_cycle: "monthly" | "annual";
  status: "submitted" | "reviewed";
  created_at: string;
}
