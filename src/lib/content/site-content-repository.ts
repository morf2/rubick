import type { SiteContent } from "@/domain/content/schemas";

export interface SiteContentRepository {
  getSiteContent(): Promise<SiteContent>;
}
