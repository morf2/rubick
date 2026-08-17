import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  requiredTaxonomyTermsSchema,
  shortTextSchema,
  slugSchema,
} from "./shared";

export const personSchema = z.strictObject({
  id: contentIdSchema,
  slug: slugSchema,
  fullName: shortTextSchema,
  organizationIds: organizationIdsSchema,
  roleLabels: requiredTaxonomyTermsSchema,
  bio: nonEmptyTextSchema.optional(),
  photoAssetId: contentIdSchema.optional(),
  displayOrder: z.number().int().nonnegative().default(0),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
});

export type Person = z.infer<typeof personSchema>;
