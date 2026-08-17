import { describe, expect, it } from "vitest";

import { siteContent } from "@/content/site-content";
import { siteContentSchema } from "@/domain/content/schemas";

describe("site content", () => {
  it("keeps exactly two valid organizations in the shared config", () => {
    const result = siteContentSchema.safeParse(siteContent);

    expect(result.success).toBe(true);
    expect(siteContent.organizations).toHaveLength(2);
  });

  it("links every project to an existing organization", () => {
    const organizationIds = new Set(
      siteContent.organizations.map((organization) => organization.id),
    );

    expect(
      siteContent.projects.every((project) =>
        project.organizationIds.every((organizationId) =>
          organizationIds.has(organizationId),
        ),
      ),
    ).toBe(true);
  });

  it("rejects an invalid legacy contact email", () => {
    const invalidContent = structuredClone(siteContent);
    const firstOrganization = invalidContent.organizations[0];

    expect(firstOrganization).toBeDefined();
    if (!firstOrganization) {
      throw new Error("The shared config must contain the first organization");
    }
    firstOrganization.contacts.email = "not-an-email";

    expect(siteContentSchema.safeParse(invalidContent).success).toBe(false);
  });
});
