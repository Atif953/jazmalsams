export type ModelIconKey =
  | "dollar-sign"
  | "users"
  | "wrench"
  | "rocket"
  | "handshake";

export interface ModelEntry {
  slug: string;
  href: string;
  index: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  budgetBand: string;
  cadence: string;
  badge?: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  icon: ModelIconKey;
  idealFor: string[];
  included: string[];
  governance: string[];
  phases: Array<{ step: string; title: string; detail: string }>;
}

/**
 * Complete 5 Engagement & Budget Models matching Page 1 slabs, FIG 4.0, and Page 5 sitemap.
 */
export const MODELS_DATA: ModelEntry[] = [
  {
    slug: "fixed-price",
    href: "/models/fixed-price",
    index: "01",
    eyebrow: "01 / SCOPED DELIVERY",
    title: "Fixed-Price MVP ($5K–$15K)",
    shortTitle: "Fixed-Price MVP",
    budgetBand: "$5K–$15K",
    cadence: "4–6 Weeks",
    summary:
      "Rapid scoped build with agreed deliverables, milestone billing, and predictable delivery timelines.",
    metaTitle: "Fixed-Price MVP ($5K–$15K) Engagement Model",
    metaDescription:
      "Scoped fixed-price MVP software builds in the $5K–$15K band with milestone governance, Mutual NDA protection, and clear handover.",
    icon: "dollar-sign",
    idealFor: [
      "Well-defined web applications, SaaS MVPs, or internal operational portals",
      "Founders and department leads requiring upfront budget certainty",
      "Proof-of-production pilots prior to committing larger annual budgets",
    ],
    included: [
      "Written Statement of Work (SOW) mapping screens, APIs, and acceptance criteria",
      "UI/UX wireframes aligned to responsive desktop and mobile standards",
      "Full-stack implementation, automated core tests, and staging review URL",
      "Production deployment handover and full repository ownership upon completion",
    ],
    governance: [
      "Executed Mutual NDA prior to technical discovery",
      "Milestone-based payment schedule tied to demonstrable builds",
      "Structured change-request process preventing silent scope creep",
    ],
    phases: [
      {
        step: "01",
        title: "Scope Lock & Blueprint",
        detail: "Finalize core user stories, data schema, and acceptance checklist.",
      },
      {
        step: "02",
        title: "Iterative Sprint Builds",
        detail: "Weekly staging demos showing working features in a real browser.",
      },
      {
        step: "03",
        title: "QA & Launch Handover",
        detail: "Cross-device testing, deployment runbook, and 100% source transfer.",
      },
    ],
  },
  {
    slug: "dedicated-teams",
    href: "/models/dedicated-teams",
    index: "02",
    eyebrow: "02 / SCALE & CLOUD",
    title: "Dedicated Engineering Team (ODC)",
    shortTitle: "Dedicated Team (ODC)",
    budgetBand: "$15K–$50K+",
    cadence: "Monthly Retainer",
    summary:
      "Scalable offshore development center integrated directly into your product roadmap, Slack/Teams, and Git workflows.",
    metaTitle: "Dedicated Engineering Team (ODC) Model",
    metaDescription:
      "Dedicated offshore engineering squads (full-stack, mobile, cloud, QA) operating as an extension of your internal product team.",
    icon: "users",
    idealFor: [
      "Scaling SaaS and enterprise teams needing continuous feature velocity",
      "Multi-quarter platform builds, modernizations, or parallel product streams",
      "Organizations seeking senior engineering capacity with predictable monthly cost",
    ],
    included: [
      "Dedicated engineers assigned exclusively to your roadmap and repositories",
      "Optional embedded UI/UX, DevOps/SRE, and QA automation capacity",
      "Daily standups, sprint demos, and overlapping hours across US, UK, EU, UAE, and IST",
      "Transparent weekly velocity reporting and repository commit visibility",
    ],
    governance: [
      "Master Services Agreement (MSA) with clear IP assignment clauses",
      "Least-privilege access controls and NDA coverage across all squad members",
      "Flexible team scaling notice terms as roadmap priorities shift",
    ],
    phases: [
      {
        step: "01",
        title: "Role Architecture",
        detail: "Match squad seniority and stack skills to your technical backlog.",
      },
      {
        step: "02",
        title: "Integrated Onboarding",
        detail: "Connect directly to your Git, issue tracker, CI/CD, and ceremonies.",
      },
      {
        step: "03",
        title: "Sustained Delivery",
        detail: "Continuous sprint execution with monthly architectural review.",
      },
    ],
  },
  {
    slug: "amc-retainers",
    href: "/models/amc-retainers",
    index: "03",
    eyebrow: "03 / RECURRING STEWARDSHIP",
    title: "Managed IT & 24/7 AMC Retainer",
    shortTitle: "24/7 AMC Retainers",
    budgetBand: "Custom SLA Tier",
    cadence: "Monthly / Annual",
    badge: "ANNUAL SUPPORT",
    summary:
      "Dedicated annual maintenance contracts with structured SLAs, proactive patching, and ongoing incident response.",
    metaTitle: "Managed IT & 24/7 AMC Retainer Model",
    metaDescription:
      "Predictable monthly and annual software maintenance retainers covering security patches, bug fixes, monitoring, and response SLAs.",
    icon: "wrench",
    idealFor: [
      "Organizations operating live web, mobile, or ERP platforms post-launch",
      "Teams without full-time 24/7 SRE or maintenance engineering coverage",
      "Businesses inheriting applications from previous vendors requiring stability",
    ],
    included: [
      "Defined P1–P4 incident response matrix with up to <15m critical triage tiers",
      "Scheduled framework, runtime, and dependency security patching",
      "Allocated monthly hours for defect resolution and minor enhancements",
      "Uptime monitoring configuration, backup checks, and monthly SLA reports",
    ],
    governance: [
      "Onboarding system audit before SLA start date",
      "Documented escalation tree and root-cause post-mortem reporting",
      "Quarterly review of recurring incidents and technical debt reduction",
    ],
    phases: [
      {
        step: "01",
        title: "Onboarding Audit",
        detail: "Baseline code health, cloud alerts, backups, and access boundaries.",
      },
      {
        step: "02",
        title: "SLA Activation",
        detail: "Configure alerting, ticketing channels, and agreed escalation windows.",
      },
      {
        step: "03",
        title: "Continuous Care",
        detail: "Patching cycles, ticket resolution, and monthly operational reviews.",
      },
    ],
  },
  {
    slug: "startup-mvp",
    href: "/models/startup-mvp",
    index: "04",
    eyebrow: "04 / VENTURE ENGINEERING",
    title: "Startup Launchpad ($5K+)",
    shortTitle: "Startup Launchpad",
    budgetBand: "$5K–$15K+",
    cadence: "4–8 Weeks",
    summary:
      "Seed-stage product engineering, technical architecture guidance, and investor-ready MVP delivery.",
    metaTitle: "Startup Launchpad ($5K+) MVP Engineering",
    metaDescription:
      "Seed-stage MVP development, technical discovery, scalable architecture setup, and launch support starting from the $5K–$15K slab.",
    icon: "rocket",
    idealFor: [
      "Early-stage founders validating product-market fit with real paying users",
      "Non-technical founders seeking pragmatic architecture and vendor independence",
      "Seed teams preparing live product demos for enterprise pilots or fundraising",
    ],
    included: [
      "Rapid product scoping focused strictly on high-signal v1 workflows",
      "Clean, cloud-deployable architecture avoiding dead-end no-code lock-in",
      "Analytics event setup, responsive mobile-first UI, and auth/billing foundations",
      "Post-launch iteration handoff notes or transition to retainer support",
    ],
    governance: [
      "100% founder IP ownership of custom code and cloud infrastructure",
      "Transparent sprint priorities balancing launch speed with maintainability",
      "Confidentiality protected from the very first discovery call",
    ],
    phases: [
      {
        step: "01",
        title: "MVP Focus Workshop",
        detail: "Trim non-essential scope to ship the strongest core workflow quickly.",
      },
      {
        step: "02",
        title: "Build & Validate",
        detail: "Weekly clickable staging builds ready for pilot user feedback.",
      },
      {
        step: "03",
        title: "Launch & Roadmap",
        detail: "Production cutover plus prioritized v1.1 scaling backlog.",
      },
    ],
  },
  {
    slug: "agency-partner",
    href: "/models/agency-partner",
    index: "05",
    eyebrow: "05 / CONFIDENTIAL FULFILLMENT",
    title: "White-Label Agency Partner",
    shortTitle: "White-Label Partner",
    budgetBand: "$5K–$50K+",
    cadence: "Project or Retainer",
    summary:
      "Confidential senior engineering fulfillment for digital agencies, consultancies, and design studios worldwide.",
    metaTitle: "White-Label Agency Partner Engineering",
    metaDescription:
      "Confidential white-label software engineering capacity for global digital agencies, product studios, and IT consultancies.",
    icon: "handshake",
    idealFor: [
      "Design studios needing reliable engineering to execute high-craft Figma specs",
      "Digital agencies handling overflow client builds without permanent payroll risk",
      "IT consultancies requiring specialized cloud, mobile, AI, or VAPT delivery",
    ],
    included: [
      "Strict non-solicitation and white-label confidentiality covenants",
      "Dedicated technical lead communicating under your agreed agency workflow",
      "Pixel-accurate frontend implementation matching design system specifications",
      "Independent QA pass prior to your client staging presentation",
    ],
    governance: [
      "Bilateral Mutual NDA and non-circumvention protection via Gradorra Private Ltd",
      "Direct source delivery to your agency-controlled Git repositories",
      "Flexible fixed-bid estimation support for your client proposals",
    ],
    phases: [
      {
        step: "01",
        title: "Partner NDA & Pricing",
        detail: "Establish confidential terms, rate card, and estimation SLA.",
      },
      {
        step: "02",
        title: "Invisible Delivery",
        detail: "Build strictly to your briefs and brand standards inside your tools.",
      },
      {
        step: "03",
        title: "QA & Client Launch",
        detail: "Support final reviews, launch cutover, and optional ongoing AMC.",
      },
    ],
  },
];

export function getModelBySlug(slug: string): ModelEntry | undefined {
  return MODELS_DATA.find((m) => m.slug === slug);
}
