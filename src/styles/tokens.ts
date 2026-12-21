/**
 * Approved OpenAI / Stripe-Grade Design Tokens
 * Source: JAZMALSAMS (JZS) Phase 1 Master Handover v5.0 (Page 1)
 */
export const DESIGN_TOKENS = {
  colors: {
    alabaster: "#FAFAFA", // Primary Page Canvas (80% Area)
    white: "#FFFFFF", // Service Cards, Dropdowns & Modals
    obsidian: "#09090B", // Top Sticky Navbar, Primary CTAs & Text
    sapphire: "#1D4ED8", // Active States, Links & Focus Accents
    sapphireHover: "#1E40AF",
    emerald: "#10B981", // 24/7 SLA Pulse & Auto-NDA Badges
    hairline: "#E4E4E7", // 1px Swiss-Grid Dividers & Borders
  },
  fonts: {
    heading: "Space Grotesk",
    body: "Inter",
  },
  viewports: {
    desktop: 1440,
    mobile: 390,
  },
  targets: {
    lcpSeconds: 0.25,
    lighthouse: 99,
    cls: 0.0,
  },
} as const;
