// Site-related type definitions

export type SiteStatus = "draft" | "published" | "suspended";

export interface Site {
  id: number;
  userId: number;
  name: string;
  subdomain: string;
  customDomain: string | null;
  status: SiteStatus;
  brandVaultId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSiteRequest {
  name: string;
  subdomain?: string;
}

export interface UpdateSiteRequest {
  name?: string;
  subdomain?: string;
  customDomain?: string;
  status?: SiteStatus;
}

export interface SiteListResponse {
  sites: Site[];
  total: number;
  page: number;
  limit: number;
}
