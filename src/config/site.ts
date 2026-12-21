import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AppWindow,
  Building2,
  Cpu,
  CreditCard,
  DollarSign,
  GraduationCap,
  Handshake,
  HeartPulse,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Users,
  Cloud,
  Wrench,
} from "lucide-react";

export interface MegaNavItem {
  index: string;
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
  badges?: Array<{
    label: string;
    tone: "emerald" | "sapphire" | "neutral";
  }>;
}

export interface MegaNavColumn {
  id: "services" | "industries" | "models";
  navLabel: string;
  heading: string;
  badge: string;
  href: string;
  ctaLabel: string;
  items: MegaNavItem[];
}

export interface SiteRouteMeta {
  path: string;
  group: "core" | "services" | "industries" | "models" | "legal";
  title: string;
}

export const SITE_META = {
  brand: "JAZMALSAMS",
  shortMark: "JZS",
  tagline: "A GRADORRA ENTERPRISE",
  parentEntity: "Gradorra Private Limited",
  parentDomain: "gradorra.com",
  domain: "jazmalsams.com",
  url: "https://jazmalsams.com",
  founder: "Faisal Khan",
  founderTitle: "Founder & Managing Director",
  address:
    "T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India",
  jurisdiction:
    "Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India",
  globalHubs: [
    "US EST (New York)",
    "UK GMT (London)",
    "UAE GST (Dubai)",
    "EU CET (Frankfurt)",
    "India IST (NCR Hub)",
  ],
  budgetSlabs: [
    { label: "$5K–$15K", scope: "MVP & Web" },
    { label: "$15K–$50K", scope: "Scale & Cloud" },
    { label: "$50K+", scope: "Enterprise & ODC" },
  ],
  copyrightYear: 2026,
} as const;

/**
 * Exact 18-subpage Mega-Dropdown specification from FIG 4.0 (Page 3).
 * Counts: 7 Services + 6 Industries + 5 Engagement Models = 18 subpages.
 */
export const MEGA_NAV_COLUMNS: MegaNavColumn[] = [
  {
    id: "services",
    navLabel: "Services",
    heading: "01 / SERVICES & CAPABILITIES",
    badge: "01 / SERVICES",
    href: "/services",
    ctaLabel: "View All Technical Capabilities",
    items: [
      {
        index: "01",
        title: "Custom Web & SaaS",
        href: "/services/web-saas",
        description: "Full-stack platforms, enterprise SaaS, CRM & ERP",
        icon: AppWindow,
      },
      {
        index: "02",
        title: "Mobile App Engineering",
        href: "/services/mobile-apps",
        description: "iOS, Android, Flutter & React Native",
        icon: Smartphone,
      },
      {
        index: "03",
        title: "Cloud & DevOps",
        href: "/services/cloud-devops",
        description: "AWS, Azure, GCP, Kubernetes, CI/CD, 24/7 SRE",
        icon: Cloud,
      },
      {
        index: "04",
        title: "Enterprise AI & Automation",
        href: "/services/enterprise-ai",
        description: "Custom LLM agents, ETL, predictive analytics",
        icon: Cpu,
      },
      {
        index: "05",
        title: "Cybersecurity & VAPT",
        href: "/services/cybersecurity",
        description: "Audits, penetration testing, compliance",
        icon: ShieldCheck,
      },
      {
        index: "06",
        title: "Legacy Modernization",
        href: "/services/modernization",
        description: "Refactoring, microservices, code migration",
        icon: RefreshCw,
      },
      {
        index: "07",
        title: "24/7 Maintenance, AMC & Managed Support",
        href: "/services/maintenance-amc",
        description: "Proactive updates, incident response, support retainers",
        icon: Activity,
        badges: [
          { label: "LIVE 24/7 SLA", tone: "emerald" },
          { label: "LONG-TERM AMC", tone: "emerald" },
        ],
      },
    ],
  },
  {
    id: "industries",
    navLabel: "Industries",
    heading: "02 / INDUSTRY VERTICALS",
    badge: "02 / 6 SECTORS",
    href: "/industries",
    ctaLabel: "Explore Industry Case Studies",
    items: [
      {
        index: "01",
        title: "FinTech & Banking",
        href: "/industries/fintech",
        description: "Wealth management, payment gateways, compliance",
        icon: CreditCard,
      },
      {
        index: "02",
        title: "Healthcare & Pharma",
        href: "/industries/healthcare",
        description: "HIPAA-compliant EMR, telemedicine, lab systems",
        icon: HeartPulse,
      },
      {
        index: "03",
        title: "EdTech & Assessment",
        href: "/industries/edtech",
        description: "LMS, online testing, student management",
        icon: GraduationCap,
      },
      {
        index: "04",
        title: "Retail & E-Commerce",
        href: "/industries/ecommerce",
        description: "High-volume headless commerce, logistics",
        icon: ShoppingBag,
      },
      {
        index: "05",
        title: "Logistics & Supply Chain",
        href: "/industries/logistics",
        description: "Fleet tracking, warehouse ERP, route optimization",
        icon: Truck,
      },
      {
        index: "06",
        title: "Enterprise SaaS & B2B",
        href: "/industries/enterprise-saas",
        description: "Multi-tenant platforms, workflow automation",
        icon: Layers,
      },
    ],
  },
  {
    id: "models",
    navLabel: "Engagement Models",
    heading: "03 / ENGAGEMENT & BUDGET MODELS",
    badge: "03 / ENGAGEMENT MODELS",
    href: "/models",
    ctaLabel: "Calculate Cost & SLA Options",
    items: [
      {
        index: "01",
        title: "Fixed-Price MVP ($5K–$15K)",
        href: "/models/fixed-price",
        description: "Rapid 4–6 week build, scoped features, guaranteed timeline",
        icon: DollarSign,
      },
      {
        index: "02",
        title: "Dedicated Engineering Team (ODC)",
        href: "/models/dedicated-teams",
        description: "Scalable offshore development center, monthly retainer",
        icon: Users,
      },
      {
        index: "03",
        title: "Managed IT & 24/7 AMC Retainer",
        href: "/models/amc-retainers",
        description: "Dedicated SLA, preventative maintenance",
        icon: Wrench,
        badges: [{ label: "ANNUAL SUPPORT", tone: "sapphire" }],
      },
      {
        index: "04",
        title: "Startup Launchpad ($5K+)",
        href: "/models/startup-mvp",
        description: "Seed-stage MVP, technical co-founder support",
        icon: Rocket,
      },
      {
        index: "05",
        title: "White-Label Agency Partner",
        href: "/models/agency-partner",
        description: "Confidential engineering force for global agencies",
        icon: Handshake,
      },
    ],
  },
];

export const DIRECT_NAV_LINKS = [
  { label: "Global Process", href: "/process" },
  { label: "About", href: "/about" },
] as const;

export const LEGAL_ROUTES = [
  {
    label: "Privacy Policy",
    shortLabel: "Privacy",
    href: "/legal/privacy",
    summary:
      "JAZMALSAMS (JZS), an operating division of Gradorra Private Limited, adheres to India's DPDP Act 2023 and EU GDPR standards. Client project briefs, architectural documents, and personal identifiers are encrypted via TLS 1.3 / AES-256 and never shared with third-party data brokers.",
  },
  {
    label: "Terms of Service",
    shortLabel: "Terms",
    href: "/legal/terms",
    summary:
      "All software engineering engagements, fixed-price builds, dedicated team allocations, and 24/7 AMC retainers are governed by executed Master Services Agreements (MSAs) and Statements of Work (SOWs) under the jurisdiction of Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India.",
  },
  {
    label: "Mutual NDA Policy",
    shortLabel: "NDA Policy",
    href: "/legal/nda-policy",
    summary:
      "Every technical discovery submission is protected under a binding Mutual Non-Disclosure Agreement executed by Gradorra Private Limited. Clients retain 100% intellectual property ownership of custom source code upon milestone completion.",
  },
  {
    label: "IP & Corporate Notice",
    shortLabel: "IP Notice",
    href: "/legal/corporate-notice",
    summary:
      "JAZMALSAMS and the JZS monogram are proprietary trademarks owned exclusively by Gradorra Private Limited. Corporate Headquarters: T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India.",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "All Capabilities", href: "/services" },
      { label: "Custom Web & SaaS", href: "/services/web-saas" },
      { label: "Mobile Engineering", href: "/services/mobile-apps" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Enterprise AI", href: "/services/enterprise-ai" },
      { label: "Cybersecurity & VAPT", href: "/services/cybersecurity" },
      { label: "Legacy Modernization", href: "/services/modernization" },
      { label: "24/7 Maintenance & AMC", href: "/services/maintenance-amc" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "All Sectors", href: "/industries" },
      { label: "FinTech & Banking", href: "/industries/fintech" },
      { label: "Healthcare & Pharma", href: "/industries/healthcare" },
      { label: "EdTech & Assessment", href: "/industries/edtech" },
      { label: "Retail & E-Commerce", href: "/industries/ecommerce" },
      { label: "Logistics & Supply Chain", href: "/industries/logistics" },
      { label: "Enterprise SaaS & B2B", href: "/industries/enterprise-saas" },
    ],
  },
  {
    title: "Engagement Models",
    links: [
      { label: "All Models", href: "/models" },
      { label: "Fixed-Price MVP", href: "/models/fixed-price" },
      { label: "Dedicated Team (ODC)", href: "/models/dedicated-teams" },
      { label: "24/7 AMC Retainers", href: "/models/amc-retainers" },
      { label: "Startup Launchpad", href: "/models/startup-mvp" },
      { label: "White-Label Partner", href: "/models/agency-partner" },
      { label: "Global Process", href: "/process" },
    ],
  },
  {
    title: "Governance & Legal",
    links: [
      { label: "About & Ten Pillars", href: "/about" },
      { label: "Start a Project", href: "/contact" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Mutual NDA Policy", href: "/legal/nda-policy" },
      { label: "IP & Corporate Notice", href: "/legal/corporate-notice" },
    ],
  },
] as const;

/**
 * Complete 29-route registry matching Page 5 Sitemap Specification.
 */
export const ALL_ROUTES: SiteRouteMeta[] = [
  // Core (7)
  { path: "/", group: "core", title: "Home" },
  { path: "/services", group: "core", title: "Services & Capabilities" },
  { path: "/industries", group: "core", title: "Industry Verticals" },
  { path: "/models", group: "core", title: "Engagement Models" },
  { path: "/process", group: "core", title: "Global Delivery Process" },
  { path: "/about", group: "core", title: "About & Ten Pillars" },
  { path: "/contact", group: "core", title: "Start a Project" },
  // Services (7)
  { path: "/services/web-saas", group: "services", title: "Custom Web & SaaS" },
  { path: "/services/mobile-apps", group: "services", title: "Mobile App Engineering" },
  { path: "/services/cloud-devops", group: "services", title: "Cloud & DevOps Engineering" },
  { path: "/services/enterprise-ai", group: "services", title: "Enterprise AI & Automation" },
  { path: "/services/cybersecurity", group: "services", title: "Cybersecurity & VAPT Audits" },
  { path: "/services/modernization", group: "services", title: "Legacy Modernization" },
  { path: "/services/maintenance-amc", group: "services", title: "24/7 Maintenance & AMC Support" },
  // Industries (6)
  { path: "/industries/fintech", group: "industries", title: "FinTech & Banking" },
  { path: "/industries/healthcare", group: "industries", title: "Healthcare & Pharma" },
  { path: "/industries/edtech", group: "industries", title: "EdTech & Assessment" },
  { path: "/industries/ecommerce", group: "industries", title: "Retail & E-Commerce" },
  { path: "/industries/logistics", group: "industries", title: "Logistics & Supply Chain" },
  { path: "/industries/enterprise-saas", group: "industries", title: "Enterprise SaaS & B2B" },
  // Engagement Models (5)
  { path: "/models/fixed-price", group: "models", title: "Fixed-Price MVP ($5K–$15K)" },
  { path: "/models/dedicated-teams", group: "models", title: "Dedicated Engineering Team (ODC)" },
  { path: "/models/amc-retainers", group: "models", title: "Managed IT & 24/7 AMC Retainer" },
  { path: "/models/startup-mvp", group: "models", title: "Startup Launchpad ($5K+)" },
  { path: "/models/agency-partner", group: "models", title: "White-Label Agency Partner" },
  // Legal (4)
  { path: "/legal/privacy", group: "legal", title: "Privacy Policy" },
  { path: "/legal/terms", group: "legal", title: "Terms of Service" },
  { path: "/legal/nda-policy", group: "legal", title: "Mutual NDA Policy" },
  { path: "/legal/corporate-notice", group: "legal", title: "IP & Corporate Notice" },
];

export const CORPORATE_ICON = Building2;
