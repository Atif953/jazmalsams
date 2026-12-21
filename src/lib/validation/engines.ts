import { z } from "zod";

/**
 * Removes ASCII control characters and trims surrounding whitespace.
 */
function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

const cleanString = (min: number, max: number, message: string) =>
  z.string().transform(sanitizeText).pipe(z.string().min(min, message).max(max));

export const projectEnquirySchema = z.object({
  fullName: cleanString(2, 120, "Enter your full name."),
  workEmail: z.string().trim().toLowerCase().email("Enter a valid work email address.").max(160),
  companyName: cleanString(2, 140, "Enter your company or organization name."),
  phone: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(40))
    .optional(),
  platform: z.enum([
    "web_saas",
    "mobile_app",
    "cloud_devops",
    "enterprise_ai",
    "cybersecurity_vapt",
    "legacy_modernization",
  ]),
  complexity: z.enum(["mvp", "scale", "enterprise"]),
  featureIds: z.array(z.string().max(50)).max(12),
  amc: z.enum(["none", "standard", "mission_critical"]),
  projectSummary: cleanString(
    15,
    3000,
    "Provide at least 15 characters describing your scope and objectives."
  ),
  ndaRequested: z.boolean(),
  sourceRoute: z.string().trim().max(80),
});

export type ProjectEnquiryInput = z.infer<typeof projectEnquirySchema>;

export const ndaRequestSchema = z.object({
  companyName: cleanString(2, 160, "Enter your legal entity name."),
  companyJurisdiction: cleanString(2, 120, "Enter country / state of incorporation."),
  companyAddress: cleanString(10, 300, "Enter your registered business address."),
  representativeName: cleanString(2, 120, "Enter the authorized signatory name."),
  representativeTitle: cleanString(2, 120, "Enter the signatory title or role."),
  representativeEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid corporate email address.")
    .max(160),
  projectTitle: cleanString(4, 160, "Enter a brief project reference title."),
  projectScope: cleanString(
    20,
    2000,
    "Describe the confidential scope in at least 20 characters."
  ),
  effectiveDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid effective date (YYYY-MM-DD)."),
  termMonths: z.union([z.literal(12), z.literal(24), z.literal(36)]),
  clientConsent: z.boolean().refine((val) => val === true, {
    message: "Confirm consent to prepare the Mutual NDA draft.",
  }),
});

export type NdaRequestInput = z.infer<typeof ndaRequestSchema>;

export const discoveryBookingSchema = z.object({
  fullName: cleanString(2, 120, "Enter your full name."),
  workEmail: z.string().trim().toLowerCase().email("Enter a valid work email address.").max(160),
  companyName: cleanString(2, 140, "Enter your company or organization name."),
  topic: cleanString(3, 140, "Select or enter a meeting topic."),
  timezone: z.enum(["US EST", "UK GMT", "UAE GST", "EU CET", "India IST"]),
  requestedDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid preferred date."),
  requestedSlotLocal: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Select one of the 15-minute reference slots."),
  notes: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(1500))
    .optional(),
});

export type DiscoveryBookingInput = z.infer<typeof discoveryBookingSchema>;

export const amcConfigurationSchema = z.object({
  fullName: cleanString(2, 120, "Enter your full name."),
  workEmail: z.string().trim().toLowerCase().email("Enter a valid work email address.").max(160),
  companyName: cleanString(2, 140, "Enter your company or organization name."),
  applicationSummary: cleanString(
    15,
    2000,
    "Describe your existing app, stack, or infrastructure (min 15 characters)."
  ),
  slaTier: z.enum(["essential", "growth", "mission_critical"]),
  coverageWindow: z.enum(["business_hours", "extended_16x6", "follow_the_sun_24x7"]),
  responseTarget: z.enum(["2h", "45m", "15m"]),
  maintenanceModules: z.array(z.string().max(60)).max(10),
  billingCycle: z.enum(["monthly", "annual"]),
});

export type AmcConfigurationInput = z.infer<typeof amcConfigurationSchema>;
