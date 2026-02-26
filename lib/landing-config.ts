import type { OnboardAnswers } from "./onboard-types";

export type LandingId = "esign" | "ecommerce" | "invoices" | "general";

export interface LandingPreset {
  id: LandingId;
  /** Hero headline when this landing is active */
  heroHeadline: string;
  /** Optional subtext */
  heroSubtext?: string;
  /** Pain points to pre-apply when user skips */
  defaultPainPoints: string[];
  /** Goals to pre-apply when user skips */
  defaultGoals: string[];
  /** Partial answers to pre-apply (e.g. industry, sellsOnline) */
  defaultAnswers?: Partial<OnboardAnswers>;
}

export const LANDING_CONFIG: Record<LandingId, LandingPreset> = {
  esign: {
    id: "esign",
    heroHeadline: "We understand you've come to us for your signing needs",
    heroSubtext:
      "We'll set up e-sign and payments so you can get documents signed and collect payments in one flow. Share a few details about your business and we'll personalize your dashboard.",
    defaultPainPoints: ["agreements"],
    defaultGoals: ["efficiency"],
    defaultAnswers: {
      offersServices: true,
      sellsProducts: false,
    },
  },
  ecommerce: {
    id: "ecommerce",
    heroHeadline: "Your online store, ready in seconds",
    heroSubtext:
      "FastShop gets you selling fast—no coding, no guesswork. We'll configure inventory, payments, and your storefront. Answer a few questions and we'll tailor everything to your business.",
    defaultPainPoints: ["online", "inventory"],
    defaultGoals: ["online-store", "sales"],
    defaultAnswers: {
      sellsProducts: true,
      sellsOnline: "yes",
    },
  },
  invoices: {
    id: "invoices",
    heroHeadline: "You're here for invoicing & payments.",
    heroSubtext:
      "We'll set up CRM first (required for invoicing), then your Invoices module.",
    defaultPainPoints: ["payments"],
    defaultGoals: ["efficiency"],
    defaultAnswers: {},
  },
  general: {
    id: "general",
    heroHeadline: "Answer a few questions to get a personalized dashboard.",
    heroSubtext: "No setup guesswork—we'll recommend the right modules for you.",
    defaultPainPoints: [],
    defaultGoals: [],
    defaultAnswers: {},
  },
};

const VALID_LANDINGS: LandingId[] = ["esign", "ecommerce", "invoices", "general"];

export function parseLandingParam(param: string | null | undefined): LandingId {
  if (!param) return "general";
  const normalized = param.toLowerCase().trim() as LandingId;
  return VALID_LANDINGS.includes(normalized) ? normalized : "general";
}

export function getLandingPreset(landing: LandingId): LandingPreset {
  return LANDING_CONFIG[landing];
}
