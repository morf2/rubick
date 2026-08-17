import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  shortTextSchema,
  slugSchema,
  taxonomyTermsSchema,
} from "./shared";

const interactiveBaseShape = {
  id: contentIdSchema,
  slug: slugSchema,
  title: shortTextSchema,
  summary: nonEmptyTextSchema,
  organizationIds: organizationIdsSchema,
  schemaVersion: z.number().int().positive(),
  topics: taxonomyTermsSchema.default([]),
  ageLabel: shortTextSchema.optional(),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
};

export const quizInteractiveSchema = z.strictObject({
  ...interactiveBaseShape,
  kind: z.literal("quiz"),
  questionsCount: z.number().int().positive(),
  scoringMode: z.enum(["automatic", "manual", "mixed"]),
});

export const testInteractiveSchema = z.strictObject({
  ...interactiveBaseShape,
  kind: z.literal("test"),
  questionsCount: z.number().int().positive(),
  resultMode: z.enum(["score", "profile", "recommendation"]),
});

export const questInteractiveSchema = z.strictObject({
  ...interactiveBaseShape,
  kind: z.literal("quest"),
  stepsCount: z.number().int().positive(),
  branching: z.boolean(),
});

export const gameInteractiveSchema = z.strictObject({
  ...interactiveBaseShape,
  kind: z.literal("game"),
  engineKey: slugSchema,
});

export const interactiveSchema = z.discriminatedUnion("kind", [
  quizInteractiveSchema,
  testInteractiveSchema,
  questInteractiveSchema,
  gameInteractiveSchema,
]);

export type Interactive = z.infer<typeof interactiveSchema>;
