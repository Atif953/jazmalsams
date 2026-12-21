export type IndustryIconKey =
  | "credit-card"
  | "heart-pulse"
  | "graduation-cap"
  | "shopping-bag"
  | "truck"
  | "layers";

export interface IndustryEntry {
  slug: string;
  href: string;
  index: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  icon: IndustryIconKey;
  overview: string;
  complianceFocus: string;
  challenges: Array<{ title: string; detail: string }>;
  blueprintModules: string[];
  recommendedServices: Array<{ label: string; href: string }>;
  stackHighlights: string[];
}

/**
 * Complete 6-sector Industry Vertical registry matching FIG 4.0 and Page 5 sitemap.
 * Avoids fabricated client logos or unverified third-party claims.
 */
export const INDUSTRIES_DATA: IndustryEntry[] = [
  {
    slug: "fintech",
    href: "/industries/fintech",
    index: "01",
    eyebrow: "01 / FINANCIAL TECHNOLOGY",
    title: "FinTech & Banking",
    shortTitle: "FinTech & Banking",
    summary: "Wealth management, payment gateways, ledger engines, and compliance-ready platforms.",
    metaTitle: "FinTech & Banking Software Engineering",
    metaDescription:
      "Secure ledger systems, payment integrations, wealth management dashboards, and compliance-aligned FinTech software engineering.",
    icon: "credit-card",
    overview:
      "Financial software demands strict transactional integrity, immutable audit trails, and disciplined security controls. We engineer FinTech platforms around idempotency, double-entry accounting logic, and verifiable authorization flows.",
    complianceFocus: "PCI-DSS aware payment isolation, RBAC/ABAC controls, DPDP & GDPR privacy alignment",
    challenges: [
      {
        title: "Transactional Integrity & Reconciliation",
        detail:
          "Eliminating duplicate charges and drift through idempotent APIs, atomic ledger entries, and automated settlement reconciliation jobs.",
      },
      {
        title: "Fraud & Access Boundary Controls",
        detail:
          "Enforcing fine-grained roles, multi-factor verification, device binding, anomaly logging, and encrypted PII vaults.",
      },
      {
        title: "Regulatory & Audit Traceability",
        detail:
          "Capturing tamper-evident event logs, configurable KYC/AML integration hooks, and exportable compliance reports.",
      },
    ],
    blueprintModules: [
      "Double-entry ledger & wallet transaction core",
      "Payment gateway orchestration & webhook retry engine",
      "KYC/KYB onboarding & document verification workflows",
      "Investor, advisor & operations reconciliation portals",
      "Immutable audit logging & role-based approval matrix",
    ],
    recommendedServices: [
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Cybersecurity & VAPT", href: "/services/cybersecurity" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
    ],
    stackHighlights: ["PostgreSQL", "TypeScript / Node.js", "Python", "Redis", "AWS / Azure"],
  },
  {
    slug: "healthcare",
    href: "/industries/healthcare",
    index: "02",
    eyebrow: "02 / HEALTHCARE & PHARMA",
    title: "Healthcare & Pharma",
    shortTitle: "Healthcare & Pharma",
    summary: "Privacy-aligned EMR portals, telemedicine workflows, lab systems, and diagnostic platforms.",
    metaTitle: "Healthcare & Pharma Software Engineering",
    metaDescription:
      "HIPAA-aware EMR workflows, telemedicine platforms, laboratory information systems, and encrypted healthcare applications.",
    icon: "heart-pulse",
    overview:
      "Digital health platforms balance clinical usability with uncompromising data protection. We build healthcare workflows using encryption in transit and at rest, role-scoped record access, and clear consent traceability.",
    complianceFocus: "HIPAA-aware architecture patterns, DPDP Act 2023 & GDPR data governance",
    challenges: [
      {
        title: "Sensitive Patient Data Protection",
        detail:
          "Scoping PHI/PII access per clinician role, separating clinical records from analytics stores, and enforcing TLS 1.3 / AES-256 encryption.",
      },
      {
        title: "Interoperability & Clinical Workflows",
        detail:
          "Integrating appointment schedules, lab result feeds, diagnostic attachments, and HL7/FHIR-aligned data structures.",
      },
      {
        title: "Reliable Telemedicine & Scheduling",
        detail:
          "Delivering stable browser and mobile consultations across variable bandwidth with clear follow-up notes and notifications.",
      },
    ],
    blueprintModules: [
      "Role-scoped EMR & patient portal architecture",
      "Telemedicine booking, triage & consultation workflows",
      "Diagnostic lab sample tracking & report generation",
      "Inventory & batch traceability modules for pharma ops",
      "Consent management & access audit logs",
    ],
    recommendedServices: [
      { label: "Mobile App Engineering", href: "/services/mobile-apps" },
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Cybersecurity & VAPT", href: "/services/cybersecurity" },
    ],
    stackHighlights: ["Next.js", "Flutter / React Native", "PostgreSQL", "Encrypted Object Storage", "FHIR Ready"],
  },
  {
    slug: "edtech",
    href: "/industries/edtech",
    index: "03",
    eyebrow: "03 / EDTECH & ASSESSMENT",
    title: "EdTech & Assessment",
    shortTitle: "EdTech & Assessment",
    summary: "High-concurrency LMS platforms, online examination engines, and institutional ERP suites.",
    metaTitle: "EdTech & Assessment Platform Engineering",
    metaDescription:
      "High-concurrency learning management systems, online assessment engines, and student management platforms engineered by JAZMALSAMS (JZS).",
    icon: "graduation-cap",
    overview:
      "Drawing on deep architectural experience in high-concurrency assessment and educational delivery within Gradorra's engineering ecosystem, we build resilient LMS, testing, and campus management platforms engineered to absorb peak exam traffic smoothly.",
    complianceFocus: "Student privacy governance, DPDP Act 2023 & GDPR alignment, role-isolated records",
    challenges: [
      {
        title: "Peak Exam & Enrollment Concurrency",
        detail:
          "Handling synchronized login surges and timer-critical submissions via stateless compute, queue buffering, and indexed storage.",
      },
      {
        title: "Assessment Integrity & Resilience",
        detail:
          "Autosaving candidate progress offline/online, preventing accidental submission loss, and enforcing deterministic scoring rules.",
      },
      {
        title: "Multi-Role Institutional Operations",
        detail:
          "Separating administrator, faculty, evaluator, student, and parent views with clean permission matrices and reporting exports.",
      },
    ],
    blueprintModules: [
      "High-concurrency online assessment & test engine",
      "Course authoring, curriculum & LMS delivery portal",
      "Automated grading, rubrics & analytics dashboards",
      "Student lifecycle, attendance & fee workflows",
      "Low-bandwidth mobile companion apps",
    ],
    recommendedServices: [
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "24/7 Maintenance & AMC", href: "/services/maintenance-amc" },
    ],
    stackHighlights: ["Next.js", "Node.js / Python", "PostgreSQL", "Redis Queues", "Kubernetes"],
  },
  {
    slug: "ecommerce",
    href: "/industries/ecommerce",
    index: "04",
    eyebrow: "04 / RETAIL & E-COMMERCE",
    title: "Retail & E-Commerce",
    shortTitle: "Retail & E-Commerce",
    summary: "High-volume headless commerce, omnichannel inventory, and conversion-focused storefronts.",
    metaTitle: "Retail & E-Commerce Platform Engineering",
    metaDescription:
      "Headless commerce storefronts, B2B ordering portals, inventory synchronization, and high-throughput checkout architectures.",
    icon: "shopping-bag",
    overview:
      "Retail revenue depends directly on storefront speed, catalog discoverability, and dependable checkout. We build custom headless commerce and B2B ordering systems designed for seasonal peaks and clean ERP inventory sync.",
    complianceFocus: "Secure tokenized checkout, customer privacy controls, PCI-aware boundaries",
    challenges: [
      {
        title: "Sub-Second Merchandising & Search",
        detail:
          "Edge-cached catalog delivery, faceted search indexing, responsive image optimization, and low-CLS product pages.",
      },
      {
        title: "Inventory Accuracy Across Channels",
        detail:
          "Synchronizing online carts, warehouses, retail locations, and distributor feeds without overselling stock.",
      },
      {
        title: "Checkout & Post-Order Reliability",
        detail:
          "Resilient payment callbacks, tax/shipping calculation APIs, returns handling, and automated dispatch notifications.",
      },
    ],
    blueprintModules: [
      "Headless storefront with optimized Core Web Vitals",
      "B2B wholesale portal with tiered pricing & credit limits",
      "Multi-warehouse inventory & order management engine",
      "Promotions, coupons & loyalty rules service",
      "ERP, CRM & shipping carrier integrations",
    ],
    recommendedServices: [
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Enterprise AI & Automation", href: "/services/enterprise-ai" },
    ],
    stackHighlights: ["Next.js", "Edge Caching", "PostgreSQL", "Search Indexing", "Webhook Queues"],
  },
  {
    slug: "logistics",
    href: "/industries/logistics",
    index: "05",
    eyebrow: "05 / LOGISTICS & SUPPLY CHAIN",
    title: "Logistics & Supply Chain",
    shortTitle: "Logistics & Supply Chain",
    summary: "Fleet visibility, warehouse management, dispatch workflows, and route analytics.",
    metaTitle: "Logistics & Supply Chain Software Engineering",
    metaDescription:
      "Fleet tracking platforms, warehouse management systems, offline driver mobile apps, and route optimization engineering.",
    icon: "truck",
    overview:
      "Supply-chain software succeeds in unpredictable environments: weak cellular coverage, barcode scans at scale, and tight SLA windows. We architect logistics backends and offline-resilient mobile apps that keep dispatch and ground teams synchronized.",
    complianceFocus: "Role-scoped carrier portals, verifiable proof-of-delivery trails, uptime governance",
    challenges: [
      {
        title: "Real-Time Shipment Visibility",
        detail:
          "Ingesting location pings, checkpoint scans, and carrier status events into low-latency operational dashboards.",
      },
      {
        title: "Offline Field & Driver Reliability",
        detail:
          "Capturing signatures, photos, and barcode manifests offline on mobile devices with automatic background sync.",
      },
      {
        title: "Warehouse & Dispatch Efficiency",
        detail:
          "Optimizing pick-pack-ship queues, dock scheduling, exception handling, and automated customer notifications.",
      },
    ],
    blueprintModules: [
      "Control-tower shipment tracking & exception dashboard",
      "Offline-ready driver & warehouse companion mobile app",
      "WMS inventory, bin-location & barcode scan workflows",
      "Route planning & SLA delay alerting integration",
      "Automated billing, freight & partner settlement exports",
    ],
    recommendedServices: [
      { label: "Mobile App Engineering", href: "/services/mobile-apps" },
      { label: "Legacy Modernization", href: "/services/modernization" },
      { label: "24/7 Maintenance & AMC", href: "/services/maintenance-amc" },
    ],
    stackHighlights: ["Flutter / React Native", "Node.js / Go", "PostgreSQL PostGIS", "Kafka / Queues", "AWS"],
  },
  {
    slug: "enterprise-saas",
    href: "/industries/enterprise-saas",
    index: "06",
    eyebrow: "06 / ENTERPRISE SAAS & B2B",
    title: "Enterprise SaaS & B2B",
    shortTitle: "Enterprise SaaS & B2B",
    summary: "Multi-tenant platforms, SSO integration, analytics dashboards, and workflow automation.",
    metaTitle: "Enterprise SaaS & B2B Product Engineering",
    metaDescription:
      "Multi-tenant B2B SaaS engineering covering tenant isolation, SSO/SAML, usage billing, analytics, and automated workflows.",
    icon: "layers",
    overview:
      "Selling software to enterprises introduces requirements far beyond core MVP features: tenant isolation, SSO, auditability, granular permissions, and predictable uptime. We engineer B2B SaaS products ready for procurement review from day one.",
    complianceFocus: "SOC 2 / ISO 27001 control alignment, tenant isolation, audit-ready activity trails",
    challenges: [
      {
        title: "Enterprise Readiness & Identity",
        detail:
          "Implementing SSO (SAML/OIDC), SCIM provisioning patterns, role templates, and tenant-level policy controls.",
      },
      {
        title: "Extensibility & Ecosystem Integrations",
        detail:
          "Designing clean public APIs, webhook delivery with retries, API keys, and Zapier/ERP integration adapters.",
      },
      {
        title: "Tenant Performance & Cost Isolation",
        detail:
          "Protecting noisy-neighbor workloads via scoped queries, rate limits, background job partitioning, and usage telemetry.",
      },
    ],
    blueprintModules: [
      "Multi-tenant workspace & RBAC foundation",
      "SSO/OIDC authentication & audit log service",
      "Metered billing, seat & plan entitlement engine",
      "Configurable workflow automation & webhooks",
      "Executive reporting & data export pipeline",
    ],
    recommendedServices: [
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Enterprise AI & Automation", href: "/services/enterprise-ai" },
      { label: "Legacy Modernization", href: "/services/modernization" },
    ],
    stackHighlights: ["Next.js", "TypeScript", "PostgreSQL RLS", "OpenTelemetry", "Terraform"],
  },
];

export function getIndustryBySlug(slug: string): IndustryEntry | undefined {
  return INDUSTRIES_DATA.find((i) => i.slug === slug);
}
