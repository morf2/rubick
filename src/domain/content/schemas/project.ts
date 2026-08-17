import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  isoDateSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  shortTextSchema,
  slugSchema,
  taxonomyTermsSchema,
} from "./shared";

export const projectStatusSchema = z.enum([
  "unknown",
  "planned",
  "active",
  "completed",
  "archived",
]);

export const projectSchema = z
  .strictObject({
    id: contentIdSchema,
    slug: slugSchema,
    title: shortTextSchema,
    organizationIds: organizationIdsSchema,
    summary: nonEmptyTextSchema,
    format: shortTextSchema,
    topics: taxonomyTermsSchema.default([]),
    audiences: taxonomyTermsSchema.default([]),
    status: projectStatusSchema.default("unknown"),
    startDate: isoDateSchema.optional(),
    endDate: isoDateSchema.optional(),
    coverAssetId: contentIdSchema.optional(),
    imageStatus: z.enum(["awaiting-current-photo", "current-photo"]),
    state: contentStateSchema.default("draft"),
    dataStatus: dataStatusSchema.default("draft"),
  })
  .refine(
    (project) =>
      !project.startDate ||
      !project.endDate ||
      project.endDate >= project.startDate,
    { path: ["endDate"], message: "Project end date precedes start date" },
  );

export type Project = z.infer<typeof projectSchema>;
