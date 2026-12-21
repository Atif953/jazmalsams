export type ServiceIconKey =
  | "app-window"
  | "smartphone"
  | "cloud"
  | "cpu"
  | "shield-check"
  | "refresh-cw"
  | "activity";

export interface ServiceEntry {
  slug: string;
  href: string;
  index: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  icon: ServiceIconKey;
  featuredOnOverview: boolean;
  liveBadge?: string;
  typicalTimeline: string;
  startingBand: string;
  engagementFit: string;
  overview: string;
  capabilities: Array<{ title: string; detail: string }>;
  deliverables: string[];
  architectureStack: Array<{ layer: string; tools: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * Complete 7-service registry matching Page 2 (FIG 2.0), Page 3 (FIG 4.0), and Page 5 sitemap.
 * The 6 overview cards match FIG 2.0; Legacy Modernization is the 7th dedicated route.
 */
export const SERVICES_DATA: ServiceEntry[] = [
  {
    slug: "web-saas",
    href: "/services/web-saas",
    index: "01",
    eyebrow: "01 / WEB & SAAS",
    title: "Custom Software & Web Apps",
    shortTitle: "Custom Web & SaaS",
    tagline: "Multi-tenant SaaS, enterprise portals, CRM, and ERP platforms built for durability.",
    description:
      "High-performance multi-tenant SaaS, enterprise portals, CRM, ERP, and bespoke web platforms engineered with React, Next.js, Node, and Python.",
    metaTitle: "Custom Software & Web SaaS Engineering",
    metaDescription:
      "Architectural web platforms, multi-tenant SaaS, enterprise portals, CRM, and ERP software engineered by JAZMALSAMS (JZS).",
    icon: "app-window",
    featuredOnOverview: true,
    typicalTimeline: "6–16 Weeks",
    startingBand: "$5K–$50K+",
    engagementFit: "Fixed-Price MVP or Dedicated ODC",
    overview:
      "We architect and build web platforms meant to remain maintainable five years after launch. Every engagement begins with domain modeling, clear API contracts, role-based access boundaries, and modular UI systems designed for zero layout shift and predictable performance.",
    capabilities: [
      {
        title: "Multi-Tenant SaaS Architecture",
        detail:
          "Tenant isolation patterns, subscription billing integration, seat management, audit logs, and usage metering engineered for B2B scale.",
      },
      {
        title: "Enterprise Portals, CRM & ERP",
        detail:
          "Operational dashboards, approval workflows, reporting engines, and third-party system integrations tailored to internal teams.",
      },
      {
        title: "API & Integration Engineering",
        detail:
          "Strongly typed REST and GraphQL interfaces, webhook pipelines, idempotent payment flows, and legacy ERP/CRM synchronization.",
      },
      {
        title: "Design Systems & Accessibility",
        detail:
          "Component libraries built with TypeScript, Tailwind CSS, semantic HTML, keyboard navigation, and responsive breakpoint governance.",
      },
    ],
    deliverables: [
      "Technical architecture blueprint & relational schema specification",
      "Modular Next.js / React frontend & typed backend API repository",
      "Automated unit, integration, and critical-path end-to-end test suite",
      "CI/CD deployment pipeline, staging environment, and runbook documentation",
      "Full source-code handover under agreed MSA/SOW milestone terms",
    ],
    architectureStack: [
      { layer: "Frontend", tools: "Next.js, React, TypeScript, Tailwind CSS" },
      { layer: "Backend", tools: "Node.js, Python, FastAPI, NestJS, Go" },
      { layer: "Data", tools: "PostgreSQL, Redis, Elasticsearch, Object Storage" },
      { layer: "Quality", tools: "Playwright, Vitest, OpenAPI, Structured Logging" },
    ],
    faqs: [
      {
        question: "Do we retain full ownership of the custom codebase?",
        answer:
          "Yes. Under our Mutual NDA and Master Services Agreement executed by Gradorra Private Limited, clients retain 100% intellectual property ownership of custom source code upon milestone completion.",
      },
      {
        question: "Can you extend an existing web platform instead of rebuilding?",
        answer:
          "Yes. We routinely run architectural audits first, then deliver incremental features or stabilize core modules alongside your internal engineers.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    href: "/services/mobile-apps",
    index: "02",
    eyebrow: "02 / MOBILE ENGINEERING",
    title: "Mobile App Engineering",
    shortTitle: "Mobile App Engineering",
    tagline: "Native iOS/Android and cross-platform Flutter & React Native applications.",
    description:
      "Native iOS and Android, cross-platform Flutter & React Native development, secure offline sync, and seamless API integrations.",
    metaTitle: "Mobile App Engineering — iOS, Android, Flutter & React Native",
    metaDescription:
      "Production mobile applications engineered for iOS, Android, Flutter, and React Native with offline sync and secure backend APIs.",
    icon: "smartphone",
    featuredOnOverview: true,
    typicalTimeline: "8–16 Weeks",
    startingBand: "$10K–$50K+",
    engagementFit: "Fixed-Price Build or Dedicated Squad",
    overview:
      "Enterprise and consumer mobile products demand predictable frame rates, resilient offline behavior, encrypted local storage, and clean release pipelines. Our mobile engineers deliver single-codebase and native experiences backed by versioned API contracts.",
    capabilities: [
      {
        title: "Cross-Platform Flutter & React Native",
        detail:
          "Shared business logic with platform-idiomatic navigation, gestures, push notifications, and native module bridges where needed.",
      },
      {
        title: "Native iOS & Android Development",
        detail:
          "Swift and Kotlin engineering for hardware-intensive workflows, biometric authentication, background tasks, and strict OS compliance.",
      },
      {
        title: "Offline-First Data Synchronization",
        detail:
          "Encrypted local persistence, optimistic updates, conflict resolution queues, and low-bandwidth recovery for field operations.",
      },
      {
        title: "Release Engineering & Store Readiness",
        detail:
          "Automated Fastlane builds, crash telemetry, staged rollouts, App Store and Google Play guideline alignment, and patch management.",
      },
    ],
    deliverables: [
      "Interactive mobile UX flows and responsive screen specifications",
      "iOS and Android production source code with environment separation",
      "Secure token handling, biometric lock, and certificate pinning options",
      "Automated build, beta distribution, and release checklist documentation",
    ],
    architectureStack: [
      { layer: "Cross-Platform", tools: "Flutter, Dart, React Native, TypeScript" },
      { layer: "Native", tools: "Swift, SwiftUI, Kotlin, Jetpack Compose" },
      { layer: "Sync & Push", tools: "SQLite, GraphQL, FCM, APNs, WebSockets" },
      { layer: "Telemetry", tools: "Sentry, Crashlytics, Fastlane, GitHub Actions" },
    ],
    faqs: [
      {
        question: "Should we choose Flutter, React Native, or native?",
        answer:
          "We recommend based on your team's existing stack, hardware integration needs, and release velocity—cross-platform accelerates MVP and SaaS companion apps, while native excels for specialized device APIs.",
      },
      {
        question: "Do you handle ongoing OS upgrade maintenance?",
        answer:
          "Yes. Our 24/7 AMC retainers cover annual iOS/Android SDK updates, dependency patching, crash resolution, and store submission support.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    href: "/services/cloud-devops",
    index: "03",
    eyebrow: "03 / CLOUD & INFRASTRUCTURE",
    title: "Cloud & DevOps Engineering",
    shortTitle: "Cloud & DevOps",
    tagline: "AWS, Azure, and GCP architecture, Kubernetes, CI/CD, and SRE discipline.",
    description:
      "AWS, Azure, and GCP cloud architecture, container orchestration via Kubernetes, automated CI/CD pipelines, and 24/7 SRE monitoring.",
    metaTitle: "Cloud & DevOps Engineering — AWS, Azure, GCP & Kubernetes",
    metaDescription:
      "Scalable cloud architecture, Terraform IaC, Kubernetes orchestration, CI/CD pipelines, and SRE monitoring by JAZMALSAMS (JZS).",
    icon: "cloud",
    featuredOnOverview: true,
    typicalTimeline: "4–12 Weeks",
    startingBand: "$10K–$50K+",
    engagementFit: "Cloud Migration or Managed SRE",
    overview:
      "Modern reliability is engineered into infrastructure as code rather than managed manually. We design repeatable, observable, and cost-aware cloud foundations across AWS, Microsoft Azure, and Google Cloud Platform.",
    capabilities: [
      {
        title: "Cloud Architecture & FinOps",
        detail:
          "Multi-AZ topologies, private networking, least-privilege IAM, autoscaling policies, and right-sizing recommendations to curb spend.",
      },
      {
        title: "Kubernetes & Container Orchestration",
        detail:
          "Hardened container builds, Helm charts, ingress security, zero-downtime rolling updates, and workload resource quotas.",
      },
      {
        title: "CI/CD & Infrastructure as Code",
        detail:
          "Versioned Terraform or OpenTofu modules paired with automated test, scan, build, and staged promotion pipelines.",
      },
      {
        title: "Observability & Incident Readiness",
        detail:
          "Unified metrics, structured logs, distributed tracing, synthetic uptime probes, backup drills, and documented escalation runbooks.",
      },
    ],
    deliverables: [
      "Cloud topology diagram, networking matrix, and IAM boundary spec",
      "Modular Terraform / OpenTofu repository for reproducible environments",
      "CI/CD pipeline workflows with automated security and lint gates",
      "Monitoring dashboards, alert thresholds, and disaster recovery playbook",
    ],
    architectureStack: [
      { layer: "Cloud", tools: "AWS, Microsoft Azure, Google Cloud Platform" },
      { layer: "Orchestration", tools: "Docker, Kubernetes, EKS, AKS, GKE, Helm" },
      { layer: "IaC & CI/CD", tools: "Terraform, GitHub Actions, GitLab CI, ArgoCD" },
      { layer: "Observability", tools: "Prometheus, Grafana, OpenTelemetry, Loki" },
    ],
    faqs: [
      {
        question: "Can you optimize our existing cloud bill without downtime?",
        answer:
          "Yes. We audit idle compute, storage tiers, network egress, and database sizing first, then implement phased optimizations validated against load metrics.",
      },
      {
        question: "Do our engineers retain root cloud account ownership?",
        answer:
          "Always. We operate strictly through least-privilege federated roles inside your cloud organization.",
      },
    ],
  },
  {
    slug: "enterprise-ai",
    href: "/services/enterprise-ai",
    index: "04",
    eyebrow: "04 / AI & DATA",
    title: "Enterprise AI & Automation",
    shortTitle: "Enterprise AI & Automation",
    tagline: "Grounded LLM workflows, data pipelines, ETL, and operational automation.",
    description:
      "Custom LLM agents, natural language processing, predictive analytics, automated ETL, data pipelines, and workflow automation.",
    metaTitle: "Enterprise AI & Automation Engineering",
    metaDescription:
      "Production LLM workflows, retrieval-augmented generation, ETL pipelines, and process automation engineered with governance and evaluation.",
    icon: "cpu",
    featuredOnOverview: true,
    typicalTimeline: "6–14 Weeks",
    startingBand: "$15K–$50K+",
    engagementFit: "Scoped AI Pilot or Dedicated Team",
    overview:
      "Useful enterprise AI depends more on clean data pipelines, strict access controls, and rigorous evaluation than on model hype. We build private, auditable AI features and automated workflows designed to integrate safely with business systems.",
    capabilities: [
      {
        title: "Retrieval-Augmented Generation (RAG)",
        detail:
          "Permission-aware document ingestion, hybrid vector/keyword search, citation traceability, and source-grounded internal assistants.",
      },
      {
        title: "Workflow Agents & Orchestration",
        detail:
          "Tool-calling automations with human-in-the-loop approvals, retry safeguards, structured JSON outputs, and full execution audit trails.",
      },
      {
        title: "Automated ETL & Data Engineering",
        detail:
          "Reliable ingestion pipelines, schema validation, warehouse modeling, and scheduled batch/streaming transformations.",
      },
      {
        title: "Evaluation, Guardrails & Cost Control",
        detail:
          "Offline accuracy benchmarks, prompt-injection defenses, PII redaction patterns, token budgeting, and model fallback routing.",
      },
    ],
    deliverables: [
      "Use-case feasibility assessment with data boundary and privacy mapping",
      "Production ingestion pipeline, vector/search layer, and orchestration API",
      "Evaluation harness measuring grounding, latency, and error modes",
      "Operational governance guide including fallback and escalation controls",
    ],
    architectureStack: [
      { layer: "AI & NLP", tools: "Python, LangGraph, Structured Outputs, Vector Search" },
      { layer: "Data", tools: "PostgreSQL pgvector, Airflow, dbt, Parquet, Kafka" },
      { layer: "Serving", tools: "FastAPI, Redis, Queue Workers, Containerized APIs" },
      { layer: "Safety", tools: "Eval Suites, Guardrail Filters, Audit Logging" },
    ],
    faqs: [
      {
        question: "How do you protect proprietary data sent to language models?",
        answer:
          "We design tenant-isolated retrieval, enforce encryption in transit and at rest, avoid sending unnecessary PII, and support private or zero-retention API endpoints per client policy.",
      },
      {
        question: "Can we start with a narrow proof-of-production before scaling?",
        answer:
          "Yes. Most engagements begin with a focused 4–6 week scoped workflow measured against clear accuracy and time-saved benchmarks.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    href: "/services/cybersecurity",
    index: "05",
    eyebrow: "05 / SECURITY & COMPLIANCE",
    title: "Cybersecurity & VAPT Audits",
    shortTitle: "Cybersecurity & VAPT",
    tagline: "Vulnerability assessments, penetration testing, and compliance readiness.",
    description:
      "Penetration testing, vulnerability assessments, security architecture auditing, and ISO 27001 & SOC 2 control readiness.",
    metaTitle: "Cybersecurity & VAPT Audits",
    metaDescription:
      "Web, API, mobile, and cloud vulnerability assessments, penetration testing, architecture reviews, and compliance readiness engineering.",
    icon: "shield-check",
    featuredOnOverview: true,
    typicalTimeline: "2–6 Weeks",
    startingBand: "$5K–$25K+",
    engagementFit: "Assessment Sprint or Ongoing Advisory",
    overview:
      "Security defects compound when discovered late. We execute structured vulnerability assessments, manual penetration testing, code and architecture reviews, and engineering remediation plans aligned to recognized industry frameworks.",
    capabilities: [
      {
        title: "Web, API & Mobile VAPT",
        detail:
          "Manual and automated testing covering OWASP Top 10, authentication bypass, broken access control, injection, and business logic flaws.",
      },
      {
        title: "Cloud Configuration Audits",
        detail:
          "Review of IAM privilege escalation paths, exposed storage, network egress rules, secret management, and container posture.",
      },
      {
        title: "Security Architecture Review",
        detail:
          "Threat modeling across trust boundaries, encryption key handling, session lifecycles, logging completeness, and incident readiness.",
      },
      {
        title: "Control Readiness Engineering",
        detail:
          "Technical gap assessments and remediation tracking aligned with ISO 27001, SOC 2, DPDP Act 2023, and GDPR expectations.",
      },
    ],
    deliverables: [
      "Executive risk summary prioritized by exploitability and business impact",
      "Technical findings report with reproducible steps and remediation code guidance",
      "Developer walkthrough session for high- and critical-severity items",
      "Post-fix verification retest letter documenting resolved findings",
    ],
    architectureStack: [
      { layer: "Standards", tools: "OWASP ASVS, OWASP Top 10, NIST Alignment" },
      { layer: "Static & Supply Chain", tools: "SAST, Dependency Audits, Secret Scanning" },
      { layer: "Dynamic", tools: "Authorized DAST, Manual API & Auth Testing" },
      { layer: "Governance", tools: "ISO 27001 / SOC 2 Readiness, DPDP & GDPR" },
    ],
    faqs: [
      {
        question: "Do you require written authorization before security testing?",
        answer:
          "Strictly yes. Testing proceeds only under a signed Mutual NDA, scoped Rules of Engagement, and written owner authorization.",
      },
      {
        question: "Does control readiness guarantee formal third-party certification?",
        answer:
          "No. Formal ISO 27001 or SOC 2 certifications must be issued by accredited independent auditors. Our work prepares your technical controls and documentation for their review.",
      },
    ],
  },
  {
    slug: "modernization",
    href: "/services/modernization",
    index: "06",
    eyebrow: "06 / LEGACY MODERNIZATION",
    title: "Legacy Modernization",
    shortTitle: "Legacy Modernization",
    tagline: "Incremental refactoring, microservices extraction, and database migration.",
    description:
      "Refactoring, microservices extraction, database migration, and zero-downtime modernization of aging mission-critical platforms.",
    metaTitle: "Legacy Modernization & Codebase Refactoring",
    metaDescription:
      "De-risked legacy refactoring, monolith-to-modular transitions, cloud replatforming, and database migrations by JAZMALSAMS (JZS).",
    icon: "refresh-cw",
    featuredOnOverview: false,
    typicalTimeline: "8–20 Weeks",
    startingBand: "$15K–$50K+",
    engagementFit: "Phased Discovery & Modernization",
    overview:
      "Big-bang rewrites rarely succeed without disrupting business continuity. We modernize legacy systems incrementally—stabilizing tests, isolating bounded domains, upgrading runtimes, and migrating databases with rollback paths at every stage.",
    capabilities: [
      {
        title: "Codebase Audit & Risk Mapping",
        detail:
          "Dependency aging checks, bottleneck profiling, architectural debt scoring, and a phased modernization roadmap linked to business risk.",
      },
      {
        title: "Strangler-Fig Refactoring",
        detail:
          "Gradual replacement of brittle modules behind stable API gateways so active customers experience uninterrupted service.",
      },
      {
        title: "Database & Schema Migration",
        detail:
          "Zero-downtime dual-write patterns, query tuning, data integrity verification, and managed PostgreSQL or cloud-native transitions.",
      },
      {
        title: "Runtime, Security & UI Uplift",
        detail:
          "Upgrading unsupported frameworks, containerizing workloads, introducing automated CI/CD, and refreshing responsive frontend layers.",
      },
    ],
    deliverables: [
      "Legacy system assessment report with prioritized debt register",
      "Phased migration blueprint with rollback criteria for each cutover",
      "Automated regression harness protecting critical business workflows",
      "Modernized production services with updated operational runbooks",
    ],
    architectureStack: [
      { layer: "Patterns", tools: "Strangler-Fig, API Gateway, Feature Flags" },
      { layer: "Databases", tools: "PostgreSQL, MySQL, MSSQL Migration, CDC" },
      { layer: "Containers", tools: "Docker, Kubernetes, Blue-Green Deployments" },
      { layer: "Verification", tools: "Shadow Traffic, Contract Tests, Load Profiles" },
    ],
    faqs: [
      {
        question: "Will our live production users experience downtime?",
        answer:
          "We design phased cutovers with dual-writes, feature flags, and instant rollback triggers to minimize or eliminate user-facing downtime.",
      },
      {
        question: "Can you take over an undocumented legacy codebase?",
        answer:
          "Yes. Our discovery sprint maps runtime dependencies, database interactions, and core flows directly from the live environment and repository.",
      },
    ],
  },
  {
    slug: "maintenance-amc",
    href: "/services/maintenance-amc",
    index: "07",
    eyebrow: "LIVE SLA • 24/7 SUPPORT",
    title: "24/7 Maintenance & AMC Support",
    shortTitle: "24/7 Maintenance & AMC",
    tagline: "Annual maintenance contracts, patch governance, and responsive incident support.",
    description:
      "Dedicated annual maintenance contracts (AMC), targeted <15m critical response SLA tiers, proactive security patches, bug fixes, and continuous uptime management.",
    metaTitle: "24/7 Software Maintenance & AMC Support",
    metaDescription:
      "Structured Annual Maintenance Contracts (AMC), security patching, bug resolution, uptime monitoring, and tiered response SLAs.",
    icon: "activity",
    featuredOnOverview: true,
    liveBadge: "LIVE 24/7 SLA • LONG-TERM AMC",
    typicalTimeline: "Monthly / Annual",
    startingBand: "Custom SLA Retainer",
    engagementFit: "Monthly or Annual AMC Contract",
    overview:
      "Production software requires steady stewardship long after launch. Our AMC retainers pair dedicated support engineers with defined escalation paths, scheduled security patching, dependency maintenance, and proactive uptime checks—tailored to your existing apps and infrastructure.",
    capabilities: [
      {
        title: "Tiered Incident Response SLAs",
        detail:
          "Contractually defined severity matrices (P1 critical to P4 routine) with escalation targets down to <15m initial triage for critical production plans.",
      },
      {
        title: "Proactive Patching & Dependency Hygiene",
        detail:
          "Scheduled OS, framework, runtime, and package security updates verified in staging prior to production promotion.",
      },
      {
        title: "Bug Resolution & Minor Enhancements",
        detail:
          "Allocated monthly engineering hours for defect fixes, performance tuning, small feature refinements, and API compatibility updates.",
      },
      {
        title: "Monitoring, Backups & Monthly Reporting",
        detail:
          "Synthetic endpoint checks, backup restoration verification, incident root-cause notes, and transparent SLA summary reports.",
      },
    ],
    deliverables: [
      "Executed AMC Service Level Agreement defining P1–P4 response windows",
      "Onboarding audit covering repo access, monitoring gaps, and backup state",
      "Dedicated ticketing & escalation workflow across supported timezones",
      "Monthly engineering health summary detailing patches, tickets, and uptime",
    ],
    architectureStack: [
      { layer: "Coverage", tools: "Web Apps, Mobile Apps, APIs, Cloud Infra" },
      { layer: "Monitoring", tools: "Uptime Probes, Log Aggregation, Alert Routing" },
      { layer: "Security", tools: "CVE Tracking, Dependency Patching, Backups" },
      { layer: "Reporting", tools: "Root-Cause Reviews, Monthly SLA Summaries" },
    ],
    faqs: [
      {
        question: "Do you maintain software originally built by another vendor?",
        answer:
          "Yes. Every AMC starts with a structured onboarding audit to document architecture, credentials, risks, and recovery procedures before entering steady-state support.",
      },
      {
        question: "How are SLA tiers structured?",
        answer:
          "Response targets, engineering hour buckets, and coverage windows (business hours vs. 24/7 follow-the-sun) are defined explicitly in the executed SOW. An interactive AMC SLA Configurator is planned for Phase 3.",
      },
    ],
  },
];

export const CORE_SERVICE_CARDS = SERVICES_DATA.filter(
  (s) => s.featuredOnOverview
);

export function getServiceBySlug(slug: string): ServiceEntry | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
