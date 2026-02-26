// Page-related type definitions

export type PageStatus = "draft" | "published";

export type PageType =
  | "homepage"
  | "about"
  | "products"
  | "services"
  | "contact"
  | "booking"
  | "blog"
  | "terms"
  | "privacy"
  | "custom";

export interface Page {
  id: number;
  siteId: number;
  name: string;
  slug: string;
  pageType: PageType;
  contentHtml: string;
  contentCss: string;
  contentJson: object | null;
  seoTitle: string;
  seoDescription: string;
  status: PageStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePageRequest {
  name: string;
  slug?: string;
  pageType: PageType;
  contentHtml?: string;
  contentCss?: string;
  contentJson?: object;
  seoTitle?: string;
  seoDescription?: string;
  status?: PageStatus;
}

export interface UpdatePageRequest {
  name?: string;
  slug?: string;
  pageType?: PageType;
  contentHtml?: string;
  contentCss?: string;
  contentJson?: object;
  seoTitle?: string;
  seoDescription?: string;
  status?: PageStatus;
  sortOrder?: number;
}

export interface PageListResponse {
  pages: Page[];
  total: number;
}

export interface ReorderPagesRequest {
  pageIds: number[];
}

// Page section types for AI generation
export type SectionType =
  | "hero"
  | "text"
  | "features"
  | "gallery"
  | "testimonials"
  | "cta"
  | "contact"
  | "products"
  | "services"
  | "faq"
  | "team"
  | "pricing";

export interface PageSection {
  id: string;
  sectionType: SectionType;
  headline: string;
  subheadline?: string;
  content: string;
  ctaText?: string;
  ctaLink?: string;
  style: {
    backgroundColor?: string;
    textColor?: string;
    layout?: "left" | "center" | "right" | "split";
  };
  order: number;
}

export interface GeneratedPageStructure {
  metadata: {
    title: string;
    description: string;
    slug: string;
  };
  sections: PageSection[];
  designTokens: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontFamily: string;
  };
}
