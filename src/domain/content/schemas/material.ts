import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  httpUrlSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  shortTextSchema,
  slugSchema,
  taxonomyTermsSchema,
} from "./shared";

export const materialTypeSchema = z.enum([
  "guide",
  "methodology",
  "template",
  "report",
  "presentation",
  "video",
  "other",
]);

const materialBaseShape = {
  id: contentIdSchema,
  slug: slugSchema,
  title: shortTextSchema,
  summary: nonEmptyTextSchema,
  organizationIds: organizationIdsSchema,
  materialType: materialTypeSchema,
  categories: taxonomyTermsSchema.default([]),
  audiences: taxonomyTermsSchema.default([]),
  updatedAt: z.iso.date(),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
};

export const fileMaterialSchema = z.strictObject({
  ...materialBaseShape,
  delivery: z.literal("file"),
  file: z.strictObject({
    assetId: contentIdSchema,
    fileName: shortTextSchema,
    mimeType: z.string().regex(/^[a-z0-9][a-z0-9.+-]*\/[a-z0-9][a-z0-9.+-]*$/i),
    byteSize: z.number().int().positive(),
  }),
});

export const externalMaterialSchema = z.strictObject({
  ...materialBaseShape,
  delivery: z.literal("external-link"),
  externalUrl: httpUrlSchema,
});

export const materialSchema = z.discriminatedUnion("delivery", [
  fileMaterialSchema,
  externalMaterialSchema,
]);

export type Material = z.infer<typeof materialSchema>;
