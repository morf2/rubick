import "server-only";

import { z } from "zod";

const serverEnvSchema = z.object({
  CMS_API_URL: z.url().optional(),
  CMS_READ_TOKEN: z.string().min(1).optional(),
});

export const serverEnv = serverEnvSchema.parse({
  CMS_API_URL: process.env.CMS_API_URL || undefined,
  CMS_READ_TOKEN: process.env.CMS_READ_TOKEN || undefined,
});
