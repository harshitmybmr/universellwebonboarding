// Brand Vault type definitions

export interface BrandVaultCoreAssets {
  inspirationLinks: string[];
  logoFile: File | null;
  logoPreview: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export interface BrandVaultStyle {
  designStyles: DesignStyle[];
  typographyPreference: TypographyPreference | null;
}

export interface BrandVaultPersonality {
  brandTones: BrandTone[];
  targetAudience: string;
}

export interface BrandVaultExtras {
  socialLinks: string[];
  brandGuidelinesUrl: string;
  notesForAi: string;
  dosAndDonts: string;
}

export interface BrandVaultData {
  coreAssets: BrandVaultCoreAssets;
  brandStyle: BrandVaultStyle;
  personality: BrandVaultPersonality;
  extras: BrandVaultExtras;
}

// Design style options
export type DesignStyle = "modern" | "minimal" | "playful" | "elegant" | "bold";

export interface DesignStyleOption {
  id: DesignStyle;
  label: string;
  emoji: string;
}

export const DESIGN_STYLES: DesignStyleOption[] = [
  { id: "modern", label: "Modern", emoji: "🔷" },
  { id: "minimal", label: "Minimal", emoji: "◻️" },
  { id: "playful", label: "Playful", emoji: "🎨" },
  { id: "elegant", label: "Elegant", emoji: "✨" },
  { id: "bold", label: "Bold", emoji: "🔥" },
];

// Typography preference options
export type TypographyPreference = "clean-modern" | "classic-professional" | "fun-friendly";

export interface TypographyOption {
  id: TypographyPreference;
  label: string;
  description: string;
  fontFamily: string;
}

export const TYPOGRAPHY_OPTIONS: TypographyOption[] = [
  {
    id: "clean-modern",
    label: "Clean & Modern",
    description: "Sans-serif, contemporary feel",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  {
    id: "classic-professional",
    label: "Classic & Professional",
    description: "Serif, traditional elegance",
    fontFamily: "Georgia, serif",
  },
  {
    id: "fun-friendly",
    label: "Fun & Friendly",
    description: "Rounded, approachable warmth",
    fontFamily: "Nunito, system-ui, sans-serif",
  },
];

// Brand tone options
export type BrandTone = "friendly" | "professional" | "premium" | "playful" | "trustworthy";

export interface BrandToneOption {
  id: BrandTone;
  label: string;
  emoji: string;
}

export const BRAND_TONES: BrandToneOption[] = [
  { id: "friendly", label: "Friendly", emoji: "😊" },
  { id: "professional", label: "Professional", emoji: "💼" },
  { id: "premium", label: "Premium", emoji: "👑" },
  { id: "playful", label: "Playful", emoji: "🎉" },
  { id: "trustworthy", label: "Trustworthy", emoji: "🤝" },
];

// API request/response types
export interface BrandVault {
  id: number;
  siteId: number;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  designStyles: DesignStyle[];
  typographyPreference: TypographyPreference | null;
  brandTones: BrandTone[];
  targetAudience: string;
  inspirationLinks: string[];
  socialLinks: string[];
  notesForAi: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateBrandVaultRequest {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  designStyles?: DesignStyle[];
  typographyPreference?: TypographyPreference;
  brandTones?: BrandTone[];
  targetAudience?: string;
  inspirationLinks?: string[];
  socialLinks?: string[];
  notesForAi?: string;
}

export interface ExtractColorsRequest {
  imageUrl?: string;
  imageFile?: File;
}

export interface ExtractColorsResponse {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  palette: string[];
}

// Default brand vault data
export const DEFAULT_BRAND_VAULT: BrandVaultData = {
  coreAssets: {
    inspirationLinks: [""],
    logoFile: null,
    logoPreview: null,
    primaryColor: "#000000",
    secondaryColor: "#666666",
    accentColor: "#f04f29",
  },
  brandStyle: {
    designStyles: [],
    typographyPreference: null,
  },
  personality: {
    brandTones: [],
    targetAudience: "",
  },
  extras: {
    socialLinks: [""],
    brandGuidelinesUrl: "",
    notesForAi: "",
    dosAndDonts: "",
  },
};
