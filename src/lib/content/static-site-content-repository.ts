import { siteContent } from "@/content/site-content";
import type { SiteContentRepository } from "@/lib/content/site-content-repository";

const staticSiteContentRepository: SiteContentRepository = {
  async getSiteContent() {
    return siteContent;
  },
};

export function getSiteContent() {
  return staticSiteContentRepository.getSiteContent();
}
