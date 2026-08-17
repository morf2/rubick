import { z } from "zod";

import {
  dataStatusSchema,
  httpUrlSchema,
  nonEmptyTextSchema,
  organizationIdSchema,
  requiredTaxonomyTermsSchema,
  shortTextSchema,
  slugSchema,
} from "./shared";

export const contactSchema = z.strictObject({
  phone: nonEmptyTextSchema,
  phoneHref: z.string().regex(/^\+\d+$/),
  email: z.email(),
  address: nonEmptyTextSchema,
  website: httpUrlSchema.optional(),
});

export const organizationSchema = z.strictObject({
  id: organizationIdSchema,
  slug: slugSchema,
  name: shortTextSchema,
  shortName: shortTextSchema,
  focus: shortTextSchema,
  description: nonEmptyTextSchema,
  mission: nonEmptyTextSchema.optional(),
  themes: requiredTaxonomyTermsSchema,
  contacts: contactSchema,
  dataStatus: dataStatusSchema,
});

export type Organization = z.infer<typeof organizationSchema>;
