export interface TenPillarItem {
  letter: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
}

/**
 * Approved Ten Pillars Foundation (J-A-Z-M-A-L-S-A-M-S) from FIG 6.0 (Page 6).
 * Descriptions avoid unverified certification claims or confidential product names.
 */
export const TEN_PILLARS: TenPillarItem[] = [
  {
    letter: "J",
    index: "01",
    title: "Jurisdiction & Law",
    tagline: "100% Legal & IP Security",
    description:
      "Every engagement executes under formal MSAs, SOWs, and Mutual NDAs issued by Gradorra Private Limited with clear client IP assignment.",
  },
  {
    letter: "A",
    index: "02",
    title: "Architecture First",
    tagline: "System-level precision",
    description:
      "Domain modeling, API contracts, data integrity, and failure boundaries are documented before production code is written.",
  },
  {
    letter: "Z",
    index: "03",
    title: "Zero-Defect QA",
    tagline: "Automated test coverage",
    description:
      "Strict TypeScript checks, CI lint gates, automated test suites, and responsive browser verification reduce regression risk before release.",
  },
  {
    letter: "M",
    index: "04",
    title: "Mission-Critical",
    tagline: "Enterprise-grade reliability",
    description:
      "Systems are designed for predictable uptime, graceful degradation, structured observability, and clean disaster-recovery paths.",
  },
  {
    letter: "A",
    index: "05",
    title: "Agility & Sprints",
    tagline: "Continuous rapid delivery",
    description:
      "Short, demonstrable sprint cycles give stakeholders working staging software every week rather than delayed end-of-quarter surprises.",
  },
  {
    letter: "L",
    index: "06",
    title: "Long-Term AMC",
    tagline: "24/7 lifecycle support",
    description:
      "Dedicated Annual Maintenance Contracts protect live software through patching, dependency hygiene, monitoring, and defined SLAs.",
  },
  {
    letter: "S",
    index: "07",
    title: "Scale Engineering",
    tagline: "Cloud-native microservices",
    description:
      "Stateless compute, caching layers, database indexing, and modular services allow platforms to grow without costly rewrites.",
  },
  {
    letter: "A",
    index: "08",
    title: "Audit & Compliance",
    tagline: "ISO 27001 & SOC 2 alignment",
    description:
      "Technical controls and documentation are structured around ISO 27001, SOC 2, DPDP Act 2023, and EU GDPR governance expectations.",
  },
  {
    letter: "M",
    index: "09",
    title: "Managed Security",
    tagline: "Zero-trust VAPT",
    description:
      "Least-privilege access, encrypted transit and storage, secret hygiene, and authorized VAPT cycles keep attack surfaces minimal.",
  },
  {
    letter: "S",
    index: "10",
    title: "Stealth Resilience",
    tagline: "IP & proprietary protection",
    description:
      "Strict confidentiality walls isolate client code, architecture briefs, and commercial data across every engagement team.",
  },
];

export const DELIVERY_PROCESS_STEPS = [
  {
    step: "01",
    phase: "DISCOVER & PROTECT",
    title: "Mutual NDA & Technical Blueprint",
    duration: "24–72 Hours",
    description:
      "Every technical discussion begins under Mutual NDA terms issued by Gradorra Private Limited. Solutions architects map requirements, constraints, integration risks, and transparent budget bands.",
    outputs: [
      "Mutual NDA framework",
      "Scoping brief & risk notes",
      "Budget band ($5K–$50K+) & sprint roadmap",
    ],
  },
  {
    step: "02",
    phase: "ARCHITECT & DESIGN",
    title: "System Design & UI Precision",
    duration: "Week 1–2",
    description:
      "We establish relational schemas, API specifications, cloud topology, security boundaries, and clean responsive design systems before core engineering sprints begin.",
    outputs: [
      "Architecture & database diagram",
      "API contracts & auth boundaries",
      "Desktop, tablet & mobile UI specs",
    ],
  },
  {
    step: "03",
    phase: "ENGINEER & VERIFY",
    title: "Iterative Sprints & Automated QA",
    duration: "Weeks 2–12",
    description:
      "Cross-functional engineers deliver modular, typed code inside CI/CD pipelines with weekly staging previews, automated checks, and security-aware code reviews.",
    outputs: [
      "Weekly working staging releases",
      "Automated test & lint verification",
      "Cross-device responsive QA",
    ],
  },
  {
    step: "04",
    phase: "DEPLOY & STEWARD",
    title: "Launch, Handover & 24/7 AMC",
    duration: "Ongoing",
    description:
      "Controlled production cutovers include observability, backup checks, runbooks, and full source-code ownership—backed by optional 24/7 AMC retainers for long-term stability.",
    outputs: [
      "Production cutover & monitoring",
      "Documentation & IP handover",
      "Optional monthly/annual AMC SLA",
    ],
  },
] as const;

export const GLOBAL_TIMEZONES = [
  { code: "US EST", city: "New York", offset: "UTC-5 / -4", window: "Morning & midday overlap" },
  { code: "UK GMT", city: "London", offset: "UTC+0 / +1", window: "Full business-day overlap" },
  { code: "EU CET", city: "Frankfurt", offset: "UTC+1 / +2", window: "Full business-day overlap" },
  { code: "UAE GST", city: "Dubai", offset: "UTC+4", window: "Extended real-time overlap" },
  { code: "India IST", city: "Greater Noida / NCR", offset: "UTC+5:30", window: "Core delivery headquarters" },
] as const;

export const LEGAL_DOCUMENTS = {
  privacy: {
    slug: "privacy",
    eyebrow: "LEGAL / PRIVACY GOVERNANCE",
    title: "Privacy Policy",
    effectiveNote: "Operating Division of Gradorra Private Limited • DPDP Act 2023 & EU GDPR Aligned",
    mandateSummary:
      "JAZMALSAMS (JZS), an operating division of Gradorra Private Limited, adheres to India's DPDP Act 2023 and EU GDPR standards. Client project briefs, architectural documents, and personal identifiers are encrypted via TLS 1.3 / AES-256 and never shared with third-party data brokers.",
    sections: [
      {
        heading: "1. Scope & Data Controller",
        body: [
          "This Privacy Policy explains how JAZMALSAMS (JZS), an operating division of Gradorra Private Limited, collects, uses, safeguards, and retains personal and technical information submitted through jazmalsams.com and related engagement channels.",
          "Corporate Headquarters: T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India.",
        ],
      },
      {
        heading: "2. Information We Collect",
        body: [
          "When you submit an inquiry, project estimate, discovery call request, or AMC configuration, we may collect your name, work email address, company name, timezone preference, and project brief details you voluntarily provide.",
          "We minimize data collection to information strictly required to evaluate technical requirements, prepare Mutual NDAs, schedule consultations, and deliver contracted services.",
        ],
      },
      {
        heading: "3. Security, Encryption & Non-Disclosure",
        body: [
          "Project briefs, architectural attachments, and personal identifiers are protected using modern transport encryption (TLS 1.3) and encrypted storage controls (AES-256 where supported by configured infrastructure).",
          "We do not sell, rent, or trade personal data or client technical briefs to third-party data brokers or advertising networks.",
        ],
      },
      {
        heading: "4. DPDP Act 2023 & EU GDPR Rights",
        body: [
          "Depending on applicable law, you may request access to, correction of, withdrawal of consent for, or deletion of personal data held by Gradorra Private Limited, subject to statutory retention obligations and executed contractual records.",
          "Data handling requests should be routed directly through our formal corporate contact channel on /contact referencing Privacy Governance.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    eyebrow: "LEGAL / COMMERCIAL TERMS",
    title: "Terms of Service",
    effectiveNote: "Governed by Executed MSAs & SOWs • Jurisdiction: Gautam Buddha Nagar, UP, India",
    mandateSummary:
      "All software engineering engagements, fixed-price builds, dedicated team allocations, and 24/7 AMC retainers are governed by executed Master Services Agreements (MSAs) and Statements of Work (SOWs) under the jurisdiction of Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India.",
    sections: [
      {
        heading: "1. Website Informational Purpose",
        body: [
          "Content on jazmalsams.com—including capability descriptions, indicative budget bands ($5K–$15K, $15K–$50K, $50K+), and timeline ranges—is provided for general commercial evaluation and does not constitute a binding offer until formalized in a signed agreement.",
        ],
      },
      {
        heading: "2. Master Services Agreements & Statements of Work",
        body: [
          "All fixed-price MVP builds, dedicated offshore engineering teams (ODC), legacy modernization programs, cybersecurity assessments, and 24/7 AMC retainers are governed exclusively by executed Master Services Agreements (MSAs) and project-specific Statements of Work (SOWs) between the client and Gradorra Private Limited.",
          "Where any website summary differs from an executed MSA or SOW, the executed contract prevails.",
        ],
      },
      {
        heading: "3. Intellectual Property & Milestone Handover",
        body: [
          "Unless otherwise stated in an executed SOW, clients retain full ownership of custom deliverables and bespoke source code created specifically for their engagement upon completion of corresponding payment milestones. Pre-existing open-source libraries remain governed by their respective licenses.",
        ],
      },
      {
        heading: "4. Governing Law & Jurisdiction",
        body: [
          "All agreements, engagements, and website terms are governed by the laws of India, under the exclusive jurisdiction of the courts of Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India.",
        ],
      },
    ],
  },
  "nda-policy": {
    slug: "nda-policy",
    eyebrow: "LEGAL / CONFIDENTIALITY PROTOCOL",
    title: "Mutual NDA Policy",
    effectiveNote: "Protected by Gradorra Private Limited • Bilateral Confidentiality Framework",
    mandateSummary:
      "Every technical discovery submission is protected under a binding Mutual Non-Disclosure Agreement executed by Gradorra Private Limited. Clients retain 100% intellectual property ownership of custom source code upon milestone completion.",
    sections: [
      {
        heading: "1. Bilateral Protection Standard",
        body: [
          "JAZMALSAMS (JZS) treats client product strategies, technical specifications, repository credentials, and commercial terms as strictly confidential from the initial discovery interaction.",
          "Our Mutual NDA framework protects both the client's proprietary business information and JAZMALSAMS's internal delivery methodologies and templates.",
        ],
      },
      {
        heading: "2. Authorized Execution Requirement",
        body: [
          "A Mutual Non-Disclosure Agreement becomes legally binding and countersigned only once executed by authorized signatories of both parties through an authorized signing workflow. Website toggles or inquiry submissions initiate NDA preparation and do not represent a completed legal countersignature on their own.",
        ],
      },
      {
        heading: "3. Restricted Access & Internal Firewalls",
        body: [
          "Client artifacts are scoped strictly to assigned architects, engineers, and authorized legal reviewers on a need-to-know basis. Internal R&D initiatives remain logically isolated from client delivery workspaces.",
        ],
      },
      {
        heading: "4. IP Ownership & Return of Materials",
        body: [
          "Clients retain 100% intellectual property ownership of custom source code upon milestone completion under the governing MSA/SOW. Upon engagement conclusion or written request, confidential discovery artifacts are deleted or returned according to agreed contractual terms.",
        ],
      },
    ],
  },
  "corporate-notice": {
    slug: "corporate-notice",
    eyebrow: "LEGAL / CORPORATE IDENTITY",
    title: "IP & Corporate Notice",
    effectiveNote: "Official Trademark & Entity Notice • Gradorra Private Limited",
    mandateSummary:
      "JAZMALSAMS and the JZS monogram are proprietary trademarks owned exclusively by Gradorra Private Limited. Corporate Headquarters: T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India.",
    sections: [
      {
        heading: "1. Parent Holding Entity",
        body: [
          "JAZMALSAMS (JZS) operates as the global enterprise IT, software engineering, cloud, AI automation, and 24/7 AMC services division of Gradorra Private Limited (gradorra.com).",
        ],
      },
      {
        heading: "2. Trademark & Brand Ownership",
        body: [
          "The JAZMALSAMS name, the interlocking geometric JZS monogram, associated visual lockups, and original site copy/graphics published on jazmalsams.com are proprietary assets owned exclusively by Gradorra Private Limited. Unauthorized reproduction, imitation, or commercial misuse is prohibited without prior written consent.",
        ],
      },
      {
        heading: "3. Registered Corporate Headquarters",
        body: [
          "Gradorra Private Limited / JAZMALSAMS (JZS)",
          "T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India",
          "Jurisdiction: Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India",
        ],
      },
      {
        heading: "4. Executive Leadership",
        body: [
          "Founder & Managing Director: Faisal Khan — overseeing institutional governance, global enterprise engineering standards, and operational compliance across Gradorra Private Limited and JAZMALSAMS (JZS).",
        ],
      },
    ],
  },
} as const;
