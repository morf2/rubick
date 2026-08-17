import { z } from "zod";

import {
  internalPathSchema,
  nonEmptyTextSchema,
  shortTextSchema,
} from "./shared";

export const navigationItemSchema = z.strictObject({
  label: shortTextSchema,
  href: internalPathSchema,
});

export const quizRuleSchema = z.strictObject({
  title: shortTextSchema,
  text: nonEmptyTextSchema,
});

export const quizSummarySchema = z.strictObject({
  title: shortTextSchema,
  teamSize: z.number().int().positive(),
  rounds: z.number().int().positive(),
  questions: z.number().int().positive(),
  rules: z.array(quizRuleSchema).min(1),
});

export type NavigationItem = z.infer<typeof navigationItemSchema>;
export type QuizSummary = z.infer<typeof quizSummarySchema>;
