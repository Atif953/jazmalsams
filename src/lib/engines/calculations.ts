import type {
  AmcCoverageId,
  AmcResponseId,
  AmcTierId,
  BudgetSlab,
  SupportedTimezoneCode,
} from "@/types/database";

/* ============================================================================
   ENGINE 1 — PROJECT COST & TIMELINE ESTIMATOR
   All outputs are indicative planning estimates, never binding quotations.
   ============================================================================ */

export type PlatformOptionId =
  | "web_saas"
  | "mobile_app"
  | "cloud_devops"
  | "enterprise_ai"
  | "cybersecurity_vapt"
  | "legacy_modernization";

export type ComplexityId = "mvp" | "scale" | "enterprise";
export type EstimatorAmcId = "none" | "standard" | "mission_critical";

export const PLATFORM_OPTIONS: Array<{
  id: PlatformOptionId;
  label: string;
  description: string;
  baseMin: number;
  baseMax: number;
  baseWeeksMin: number;
  baseWeeksMax: number;
}> = [
  {
    id: "web_saas",
    label: "Custom Web / SaaS",
    description: "Portals, dashboards, CRM/ERP, multi-tenant platforms",
    baseMin: 6000,
    baseMax: 12000,
    baseWeeksMin: 4,
    baseWeeksMax: 7,
  },
  {
    id: "mobile_app",
    label: "Mobile App (iOS / Android)",
    description: "Flutter, React Native, or native companion apps",
    baseMin: 8000,
    baseMax: 15000,
    baseWeeksMin: 6,
    baseWeeksMax: 10,
  },
  {
    id: "cloud_devops",
    label: "Cloud & DevOps",
    description: "AWS/Azure/GCP IaC, Kubernetes, CI/CD, observability",
    baseMin: 7000,
    baseMax: 14000,
    baseWeeksMin: 3,
    baseWeeksMax: 6,
  },
  {
    id: "enterprise_ai",
    label: "Enterprise AI & Automation",
    description: "RAG assistants, ETL pipelines, workflow orchestration",
    baseMin: 12000,
    baseMax: 24000,
    baseWeeksMin: 5,
    baseWeeksMax: 9,
  },
  {
    id: "cybersecurity_vapt",
    label: "Cybersecurity & VAPT",
    description: "Authorized testing, code/cloud audits, readiness",
    baseMin: 5000,
    baseMax: 10000,
    baseWeeksMin: 2,
    baseWeeksMax: 4,
  },
  {
    id: "legacy_modernization",
    label: "Legacy Modernization",
    description: "Incremental refactoring, API layer, DB migration",
    baseMin: 12000,
    baseMax: 26000,
    baseWeeksMin: 6,
    baseWeeksMax: 12,
  },
];

export const COMPLEXITY_OPTIONS: Array<{
  id: ComplexityId;
  label: string;
  description: string;
  multiplier: number;
  weekMultiplier: number;
}> = [
  {
    id: "mvp",
    label: "Core MVP / Focused Scope",
    description: "Essential workflows, lean roles, single region",
    multiplier: 1.0,
    weekMultiplier: 1.0,
  },
  {
    id: "scale",
    label: "Growth / Multi-Integration",
    description: "RBAC, payments, third-party APIs, analytics",
    multiplier: 1.9,
    weekMultiplier: 1.5,
  },
  {
    id: "enterprise",
    label: "Enterprise / High-Concurrency",
    description: "Multi-tenant isolation, SSO, audit trails, HA cloud",
    multiplier: 3.1,
    weekMultiplier: 2.1,
  },
];

export const ESTIMATOR_FEATURES: Array<{
  id: string;
  label: string;
  addMin: number;
  addMax: number;
  addWeeks: number;
}> = [
  { id: "sso_rbac", label: "SSO / Granular RBAC", addMin: 1500, addMax: 3000, addWeeks: 1 },
  { id: "payments", label: "Payments & Billing", addMin: 1800, addMax: 3500, addWeeks: 1 },
  { id: "analytics", label: "Analytics & Reporting", addMin: 1500, addMax: 3000, addWeeks: 1 },
  { id: "api_integrations", label: "ERP / CRM Integrations", addMin: 2000, addMax: 4500, addWeeks: 2 },
  { id: "ai_workflows", label: "AI / Automation Module", addMin: 3500, addMax: 8000, addWeeks: 2 },
  { id: "security_audit", label: "Pre-Launch VAPT Review", addMin: 2000, addMax: 4000, addWeeks: 1 },
];

export const ESTIMATOR_AMC_OPTIONS: Array<{
  id: EstimatorAmcId;
  label: string;
  description: string;
  monthlyAddonMin: number;
  monthlyAddonMax: number;
}> = [
  {
    id: "none",
    label: "Build Only (No AMC Yet)",
    description: "Standard handover & documentation only",
    monthlyAddonMin: 0,
    monthlyAddonMax: 0,
  },
  {
    id: "standard",
    label: "Standard AMC Care",
    description: "Patching, bug fixes & business-hours triage",
    monthlyAddonMin: 750,
    monthlyAddonMax: 1500,
  },
  {
    id: "mission_critical",
    label: "24/7 Mission-Critical AMC",
    description: "Extended SLA targets, monitoring & SRE care",
    monthlyAddonMin: 1800,
    monthlyAddonMax: 3800,
  },
];

export interface EstimateResult {
  minUsd: number;
  maxUsd: number;
  budgetBand: BudgetSlab;
  weeksMin: number;
  weeksMax: number;
  timelineLabel: string;
  amcMonthlyMin: number;
  amcMonthlyMax: number;
}

export function calculateProjectEstimate(input: {
  platform: PlatformOptionId;
  complexity: ComplexityId;
  featureIds: string[];
  amc: EstimatorAmcId;
}): EstimateResult {
  const platform =
    PLATFORM_OPTIONS.find((p) => p.id === input.platform) ?? PLATFORM_OPTIONS[0];
  const complexity =
    COMPLEXITY_OPTIONS.find((c) => c.id === input.complexity) ?? COMPLEXITY_OPTIONS[0];
  const amcOption =
    ESTIMATOR_AMC_OPTIONS.find((a) => a.id === input.amc) ?? ESTIMATOR_AMC_OPTIONS[0];

  const selectedFeatures = ESTIMATOR_FEATURES.filter((f) =>
    input.featureIds.includes(f.id)
  );

  const featureMin = selectedFeatures.reduce((sum, f) => sum + f.addMin, 0);
  const featureMax = selectedFeatures.reduce((sum, f) => sum + f.addMax, 0);
  const featureWeeks = selectedFeatures.reduce((sum, f) => sum + f.addWeeks, 0);

  const rawMin = platform.baseMin * complexity.multiplier + featureMin;
  const rawMax = platform.baseMax * complexity.multiplier + featureMax;

  // Round to nearest $500 for clean indicative planning ranges
  const minUsd = Math.max(5000, Math.round(rawMin / 500) * 500);
  const maxUsd = Math.max(minUsd + 2000, Math.round(rawMax / 500) * 500);

  let budgetBand: BudgetSlab = "$5K–$15K";
  if (minUsd >= 45000 || maxUsd >= 60000) {
    budgetBand = "$50K+";
  } else if (maxUsd > 16500 || minUsd >= 15000) {
    budgetBand = "$15K–$50K";
  }

  const weeksMin = Math.max(
    2,
    Math.round(platform.baseWeeksMin * complexity.weekMultiplier + featureWeeks * 0.6)
  );
  const weeksMax = Math.max(
    weeksMin + 2,
    Math.round(platform.baseWeeksMax * complexity.weekMultiplier + featureWeeks)
  );

  return {
    minUsd,
    maxUsd,
    budgetBand,
    weeksMin,
    weeksMax,
    timelineLabel: `${weeksMin}–${weeksMax} Weeks`,
    amcMonthlyMin: amcOption.monthlyAddonMin,
    amcMonthlyMax: amcOption.monthlyAddonMax,
  };
}

/* ============================================================================
   ENGINE 3 — MULTI-TIMEZONE SCHEDULER (REFERENCE WINDOWS)
   ============================================================================ */

export const SCHEDULER_TIMEZONES: Array<{
  code: SupportedTimezoneCode;
  city: string;
  iana: string;
  offsetLabel: string;
  referenceSlots: string[];
}> = [
  {
    code: "US EST",
    city: "New York",
    iana: "America/New_York",
    offsetLabel: "EST / EDT",
    referenceSlots: ["09:00", "09:30", "10:15", "11:00", "11:45", "13:00"],
  },
  {
    code: "UK GMT",
    city: "London",
    iana: "Europe/London",
    offsetLabel: "GMT / BST",
    referenceSlots: ["09:30", "10:30", "11:15", "12:00", "14:00", "15:15"],
  },
  {
    code: "EU CET",
    city: "Frankfurt",
    iana: "Europe/Berlin",
    offsetLabel: "CET / CEST",
    referenceSlots: ["10:00", "10:45", "11:30", "13:30", "14:30", "16:00"],
  },
  {
    code: "UAE GST",
    city: "Dubai",
    iana: "Asia/Dubai",
    offsetLabel: "UTC+4",
    referenceSlots: ["10:00", "11:00", "12:00", "14:00", "15:30", "17:00"],
  },
  {
    code: "India IST",
    city: "Greater Noida / NCR",
    iana: "Asia/Kolkata",
    offsetLabel: "UTC+5:30",
    referenceSlots: ["10:00", "11:00", "12:30", "14:30", "16:00", "18:00"],
  },
];

export function detectBestTimezone(browserIana?: string): SupportedTimezoneCode {
  if (!browserIana) return "US EST";
  const tz = browserIana.toLowerCase();
  if (tz.includes("kolkata") || tz.includes("calcutta") || tz.includes("india")) {
    return "India IST";
  }
  if (tz.includes("dubai") || tz.includes("muscat") || tz.includes("gulf")) {
    return "UAE GST";
  }
  if (tz.includes("london") || tz.includes("dublin")) {
    return "UK GMT";
  }
  if (
    tz.includes("berlin") ||
    tz.includes("paris") ||
    tz.includes("amsterdam") ||
    tz.includes("madrid") ||
    tz.includes("zurich") ||
    tz.includes("rome")
  ) {
    return "EU CET";
  }
  return "US EST";
}

/* ============================================================================
   ENGINE 4 — 24/7 AMC & SUPPORT SLA CONFIGURATOR
   All outputs are indicative planning estimates, not active SLAs.
   ============================================================================ */

export const AMC_TIERS: Array<{
  id: AmcTierId;
  label: string;
  baseMonthlyUsd: number;
  summary: string;
  includedHours: number;
}> = [
  {
    id: "essential",
    label: "Essential Care",
    baseMonthlyUsd: 750,
    summary: "Core web or mobile stability, monthly patching, routine ticket queue.",
    includedHours: 10,
  },
  {
    id: "growth",
    label: "Growth Reliability",
    baseMonthlyUsd: 1600,
    summary: "Active SaaS & e-commerce operations, bi-weekly patches, priority bug fixes.",
    includedHours: 24,
  },
  {
    id: "mission_critical",
    label: "Mission-Critical 24/7",
    baseMonthlyUsd: 3200,
    summary: "High-uptime platforms requiring follow-the-sun SRE triage and fast escalation.",
    includedHours: 48,
  },
];

export const AMC_COVERAGE_OPTIONS: Array<{
  id: AmcCoverageId;
  label: string;
  deltaUsd: number;
}> = [
  { id: "business_hours", label: "Business Hours (8x5 IST / Overlap)", deltaUsd: 0 },
  { id: "extended_16x6", label: "Extended Coverage (16x6)", deltaUsd: 450 },
  { id: "follow_the_sun_24x7", label: "24/7 Follow-the-Sun", deltaUsd: 950 },
];

export const AMC_RESPONSE_OPTIONS: Array<{
  id: AmcResponseId;
  label: string;
  deltaUsd: number;
}> = [
  { id: "2h", label: "2 Hour P1 Target", deltaUsd: 0 },
  { id: "45m", label: "45 Min P1 Target", deltaUsd: 350 },
  { id: "15m", label: "< 15 Min P1 Triage Target", deltaUsd: 800 },
];

export const AMC_MAINTENANCE_MODULES: Array<{
  id: string;
  label: string;
  monthlyUsd: number;
}> = [
  { id: "security_patching", label: "Scheduled Security & Dependency Patching", monthlyUsd: 250 },
  { id: "uptime_probes", label: "Synthetic Uptime & Alert Routing Setup", monthlyUsd: 200 },
  { id: "backup_drills", label: "Backup & Restore Verification Drills", monthlyUsd: 300 },
  { id: "db_tuning", label: "Monthly Database Performance Review", monthlyUsd: 350 },
  { id: "mobile_os", label: "iOS / Android OS Upgrade Compatibility", monthlyUsd: 300 },
];

export function calculateAmcEstimate(input: {
  tier: AmcTierId;
  coverage: AmcCoverageId;
  responseTarget: AmcResponseId;
  moduleIds: string[];
  billingCycle: "monthly" | "annual";
}) {
  const tier = AMC_TIERS.find((t) => t.id === input.tier) ?? AMC_TIERS[0];
  const coverage =
    AMC_COVERAGE_OPTIONS.find((c) => c.id === input.coverage) ?? AMC_COVERAGE_OPTIONS[0];
  const response =
    AMC_RESPONSE_OPTIONS.find((r) => r.id === input.responseTarget) ?? AMC_RESPONSE_OPTIONS[0];
  const modulesUsd = AMC_MAINTENANCE_MODULES.filter((m) =>
    input.moduleIds.includes(m.id)
  ).reduce((sum, m) => sum + m.monthlyUsd, 0);

  const listMonthlyUsd = tier.baseMonthlyUsd + coverage.deltaUsd + response.deltaUsd + modulesUsd;
  // 12% indicative commitment discount when scoped annually
  const effectiveMonthlyUsd =
    input.billingCycle === "annual"
      ? Math.round((listMonthlyUsd * 0.88) / 10) * 10
      : listMonthlyUsd;
  const annualUsd = effectiveMonthlyUsd * 12;

  return {
    listMonthlyUsd,
    effectiveMonthlyUsd,
    annualUsd,
    includedHours: tier.includedHours,
    annualSavingsUsd:
      input.billingCycle === "annual" ? (listMonthlyUsd - effectiveMonthlyUsd) * 12 : 0,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
