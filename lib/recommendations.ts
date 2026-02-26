import type { OnboardAnswers, ModuleRecommendation, RelevanceLevel } from "./onboard-types";
import { MODULES } from "./modules-data";

/**
 * STATIC DIRECT MAPPING: Pain point selected -> module(s) guaranteed to show.
 * Each selected pain point adds 65 points to the mapped module(s) = essential.
 * This ensures demo/live flow: select "Contracts & Agreements" -> Agreements module always appears.
 */
const PAIN_POINT_TO_MODULES: Record<string, string[]> = {
  inventory: ["inventory"],
  crm: ["crm"],
  marketing: ["marketing"],
  payments: ["invoices"],
  employees: ["employees"],
  online: ["fastshop"],
  loyalty: ["rewards"],
  orders: ["inventory", "fastshop"],
  analytics: ["analytics"],
  agreements: ["agreements"],
  appointments: ["appointments"],
};

/**
 * STATIC DIRECT MAPPING: Goal selected -> module(s) to boost.
 * Each selected goal adds 40 points (recommended tier).
 */
const GOAL_TO_MODULES: Record<string, string[]> = {
  sales: ["fastshop", "marketing", "rewards"],
  customers: ["crm", "marketing"],
  efficiency: ["inventory", "employees", "analytics"],
  "online-store": ["fastshop", "inventory"],
  loyalty: ["rewards", "crm"],
  automate: ["marketing", "invoices"],
  data: ["analytics"],
  team: ["employees"],
};

function scoreToRelevance(score: number): RelevanceLevel {
  if (score >= 50) return "essential";
  if (score >= 25) return "recommended";
  return "optional";
}

function getReasonForModule(moduleId: string, answers: OnboardAnswers): string {
  const industry = answers.industry || "default";
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return "";
  return mod.whyItMatters[industry] || mod.whyItMatters.default;
}

export type LandingHint = "esign" | "ecommerce" | "invoices";

/** Module IDs to boost when landing hint is present (before other rules) */
const LANDING_TO_MODULES: Record<LandingHint, string[]> = {
  esign: ["agreements", "crm", "invoices"],
  ecommerce: ["fastshop", "inventory", "crm"],
  invoices: ["invoices", "crm"],
};

export function generateRecommendations(
  answers: OnboardAnswers,
  landingHint?: LandingHint
): ModuleRecommendation[] {
  const scores: Record<string, number> = {};

  // Initialize all modules with baseline 10
  for (const mod of MODULES) {
    scores[mod.id] = 10;
  }

  // LANDING HINT: Boost modules for campaign/landing page source
  if (landingHint) {
    const modules = LANDING_TO_MODULES[landingHint];
    if (modules) {
      for (const modId of modules) {
        scores[modId] = (scores[modId] ?? 10) + 60;
      }
    }
  }

  // STATIC RULE 1: Pain points -> direct module mapping (65 pts = essential)
  const painPoints = Array.isArray(answers.painPoints) ? answers.painPoints : [];
  for (const pp of painPoints) {
    const modules = PAIN_POINT_TO_MODULES[pp];
    if (modules) {
      for (const modId of modules) {
        scores[modId] = (scores[modId] ?? 10) + 65;
      }
    }
  }

  // STATIC RULE 2: Goals -> direct module mapping (40 pts = recommended)
  const goals = Array.isArray(answers.goals) ? answers.goals : [];
  for (const g of goals) {
    const modules = GOAL_TO_MODULES[g];
    if (modules) {
      for (const modId of modules) {
        scores[modId] = (scores[modId] ?? 10) + 40;
      }
    }
  }

  // Hide employees if solo (no employees)
  if (!answers.hasEmployees) {
    scores.employees = 0;
  }

  // Clamp scores to 0-100
  for (const key of Object.keys(scores)) {
    scores[key] = Math.max(0, Math.min(100, scores[key]));
  }

  // Convert to recommendations, sorted by score
  const recommendations: ModuleRecommendation[] = Object.entries(scores)
    .filter(([, score]) => score > 0)
    .map(([moduleId, score]) => ({
      moduleId,
      score,
      relevance: scoreToRelevance(score),
      reason: getReasonForModule(moduleId, answers),
    }))
    .sort((a, b) => b.score - a.score);

  return recommendations;
}

export function getDefaultOnboardState() {
  return {
    answers: {
      businessName: "",
      industry: "" as const,
      businessSize: "" as const,
      sellsProducts: false,
      offersServices: false,
      hasPhysicalStore: false,
      sellsOnline: "" as const,
      hasEmployees: false,
      painPoints: [] as string[],
      goals: [] as string[],
    },
    recommendations: [] as ModuleRecommendation[],
    moduleProgress: {} as Record<string, { stepsCompleted: string[] }>,
  };
}
