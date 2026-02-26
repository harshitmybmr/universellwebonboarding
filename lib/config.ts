// FastShop Configuration
// Environment-based configuration for API endpoints and service keys

export const config = {
  // API Endpoints
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1",
    aiServiceUrl: process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000",
    timeout: 30000,
  },

  // OpenAI Configuration
  openai: {
    apiKey: process.env.OPENAI_API_KEY || "",
    model: "gpt-4o", // Using GPT-4o as proxy for GPT-5 in spec
    imageModel: "dall-e-3",
    embeddingModel: "text-embedding-3-large",
  },

  // Image Generation Settings
  imageGeneration: {
    defaultQuality: "standard" as const,
    defaultStyle: "natural" as const,
    sizes: {
      hero: "1792x1024" as const,
      product: "1024x1024" as const,
      banner: "1792x1024" as const,
      social: "1024x1024" as const,
      vertical: "1024x1792" as const,
    },
  },

  // Feature Flags
  features: {
    enableAIChat: true,
    enableImageGeneration: true,
    enableWebsiteScraping: true,
    enableGrapeJS: true,
    enableSemanticCache: false, // Requires vector DB setup
  },

  // Storage Keys
  storage: {
    brandVault: "universell-brand-vault",
    wizardData: "universell-wizard-data",
    onboardingData: "universell-onboarding-data",
    generatedPages: "universell-generated-pages",
    headerMenu: "universell-menu-header",
    footerMenu: "universell-menu-footer",
    authToken: "universell-auth-token",
  },

  // Rate Limiting
  rateLimits: {
    aiChat: {
      maxRequestsPerMinute: 20,
      maxTokensPerRequest: 4000,
    },
    imageGeneration: {
      maxRequestsPerMinute: 10,
    },
    scraping: {
      maxRequestsPerSecond: 1,
      maxPagesPerSite: 50,
    },
  },
} as const;

export type Config = typeof config;
