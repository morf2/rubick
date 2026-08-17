import { z } from "zod";

const hasUniqueValues = (values: readonly string[]) =>
  new Set(values).size === values.length;

export const contentIdSchema = z.string().trim().min(1).max(160);

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const nonEmptyTextSchema = z.string().trim().min(1);
export const shortTextSchema = z.string().trim().min(1).max(180);

export const organizationIdSchema = z.enum(["muza", "prosto"]);

export const organizationIdsSchema = z
  .array(organizationIdSchema)
  .min(1)
  .max(2)
  .refine(hasUniqueValues, "Organization references must be unique");

export const referenceIdsSchema = z
  .array(contentIdSchema)
  .max(100)
  .refine(hasUniqueValues, "References must be unique");

export const taxonomyTermsSchema = z
  .array(z.string().trim().min(1).max(80))
  .max(40)
  .refine(hasUniqueValues, "Taxonomy terms must be unique");

export const requiredTaxonomyTermsSchema = z
  .array(z.string().trim().min(1).max(80))
  .min(1)
  .max(40)
  .refine(hasUniqueValues, "Taxonomy terms must be unique");

export const dataStatusSchema = z.enum([
  "legacy-placeholder",
  "draft",
  "confirmed",
]);

export const contentStateSchema = z.enum(["draft", "published", "archived"]);

export const isoDateSchema = z.iso.date();
export const isoDateTimeSchema = z.iso.datetime({ offset: true });

export const httpUrlSchema = z.url().refine((value) => {
  const protocol = new URL(value).protocol;
  return protocol === "http:" || protocol === "https:";
}, "Only HTTP(S) URLs are allowed");

export const internalPathSchema = z
  .string()
  .startsWith("/")
  .refine(
    (value) => !value.startsWith("//"),
    "Protocol-relative URLs are not allowed",
  );

export type OrganizationId = z.infer<typeof organizationIdSchema>;
export type DataStatus = z.infer<typeof dataStatusSchema>;
export type ContentState = z.infer<typeof contentStateSchema>;
