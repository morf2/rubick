import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  internalPathSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  shortTextSchema,
  slugSchema,
} from "./shared";

export const serviceSchema = z.strictObject({
  id: contentIdSchema,
  slug: slugSchema,
  title: shortTextSchema,
  summary: nonEmptyTextSchema,
  organizationIds: organizationIdsSchema,
  kind: z.enum(["rental", "production", "consulting", "education", "other"]),
  availability: z.enum(["available", "on-request", "unavailable"]),
  requestPath: internalPathSchema.optional(),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
});

export type Service = z.infer<typeof serviceSchema>;
