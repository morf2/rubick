import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  isoDateSchema,
  isoDateTimeSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  referenceIdsSchema,
  shortTextSchema,
  slugSchema,
} from "./shared";

const publicationBaseShape = {
  id: contentIdSchema,
  slug: slugSchema,
  title: shortTextSchema,
  excerpt: nonEmptyTextSchema,
  organizationIds: organizationIdsSchema,
  projectIds: referenceIdsSchema.default([]),
  coverAssetId: contentIdSchema.optional(),
  publishedAt: isoDateTimeSchema.optional(),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
};

export const newsPublicationSchema = z.strictObject({
  ...publicationBaseShape,
  type: z.literal("news"),
});

export const announcementPublicationSchema = z.strictObject({
  ...publicationBaseShape,
  type: z.literal("announcement"),
  announcementAt: isoDateTimeSchema.optional(),
  expiresAt: isoDateTimeSchema.optional(),
});

export const reportPublicationSchema = z.strictObject({
  ...publicationBaseShape,
  type: z.literal("report"),
  periodStart: isoDateSchema.optional(),
  periodEnd: isoDateSchema.optional(),
  materialIds: referenceIdsSchema.default([]),
});

export const publicationSchema = z
  .discriminatedUnion("type", [
    newsPublicationSchema,
    announcementPublicationSchema,
    reportPublicationSchema,
  ])
  .refine(
    (publication) =>
      publication.type !== "report" ||
      !publication.periodStart ||
      !publication.periodEnd ||
      publication.periodEnd >= publication.periodStart,
    { path: ["periodEnd"], message: "Report period end precedes start" },
  );

export type Publication = z.infer<typeof publicationSchema>;
