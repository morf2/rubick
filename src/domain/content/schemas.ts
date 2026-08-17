import { z } from "zod";

export const organizationIdSchema = z.enum(["muza", "prosto"]);

export const contactSchema = z.object({
  phone: z.string().min(1),
  phoneHref: z.string().regex(/^\+\d+$/),
  email: z.email(),
  address: z.string().min(1),
});

export const organizationSchema = z.object({
  id: organizationIdSchema,
  name: z.string().min(1),
  shortName: z.string().min(1),
  focus: z.string().min(1),
  description: z.string().min(1),
  themes: z.array(z.string().min(1)).min(1),
  contacts: contactSchema,
  dataStatus: z.literal("legacy-placeholder"),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  organizationId: organizationIdSchema,
  summary: z.string().min(1),
  format: z.string().min(1),
  imageStatus: z.literal("awaiting-current-photo"),
});

export const navigationItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().startsWith("/"),
});

export const quizRuleSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
});

export const quizSummarySchema = z.object({
  title: z.string().min(1),
  teamSize: z.number().int().positive(),
  rounds: z.number().int().positive(),
  questions: z.number().int().positive(),
  rules: z.array(quizRuleSchema).min(1),
});

export const siteContentSchema = z.object({
  navigation: z.array(navigationItemSchema),
  organizations: z.array(organizationSchema).length(2),
  projects: z.array(projectSchema),
  quiz: quizSummarySchema,
});

export type OrganizationId = z.infer<typeof organizationIdSchema>;
export type Organization = z.infer<typeof organizationSchema>;
export type Project = z.infer<typeof projectSchema>;
export type NavigationItem = z.infer<typeof navigationItemSchema>;
export type QuizSummary = z.infer<typeof quizSummarySchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;
