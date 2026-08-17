import { z } from "zod";

import { eventSchema } from "./event";
import { interactiveSchema } from "./interactive";
import { navigationItemSchema, quizSummarySchema } from "./legacy";
import { materialSchema } from "./material";
import { organizationSchema } from "./organization";
import { personSchema } from "./person";
import { projectSchema } from "./project";
import { publicationSchema } from "./publication";
import { serviceSchema } from "./service";

export const siteContentSchema = z
  .strictObject({
    navigation: z.array(navigationItemSchema),
    organizations: z.array(organizationSchema).length(2),
    people: z.array(personSchema).default([]),
    projects: z.array(projectSchema),
    publications: z.array(publicationSchema).default([]),
    events: z.array(eventSchema).default([]),
    materials: z.array(materialSchema).default([]),
    interactives: z.array(interactiveSchema).default([]),
    services: z.array(serviceSchema).default([]),
    quiz: quizSummarySchema,
  })
  .superRefine((content, context) => {
    const organizationIds = new Set(
      content.organizations.map((organization) => organization.id),
    );

    const referencedEntities = [
      ...content.people,
      ...content.projects,
      ...content.publications,
      ...content.events,
      ...content.materials,
      ...content.interactives,
      ...content.services,
    ];

    referencedEntities.forEach((entity) => {
      entity.organizationIds.forEach((organizationId) => {
        if (!organizationIds.has(organizationId)) {
          context.addIssue({
            code: "custom",
            message: `Unknown organization reference: ${organizationId}`,
          });
        }
      });
    });

    const collections: ReadonlyArray<
      readonly [string, readonly { id: string; slug: string }[]]
    > = [
      ["organizations", content.organizations],
      ["people", content.people],
      ["projects", content.projects],
      ["publications", content.publications],
      ["events", content.events],
      ["materials", content.materials],
      ["interactives", content.interactives],
      ["services", content.services],
    ];

    collections.forEach(([collectionName, entities]) => {
      const ids = entities.map((entity) => entity.id);
      const slugs = entities.map((entity) => entity.slug);

      if (new Set(ids).size !== ids.length) {
        context.addIssue({
          code: "custom",
          message: `${collectionName} IDs must be unique`,
        });
      }

      if (new Set(slugs).size !== slugs.length) {
        context.addIssue({
          code: "custom",
          message: `${collectionName} slugs must be unique`,
        });
      }
    });
  });

export type SiteContent = z.infer<typeof siteContentSchema>;
