import path from "node:path";
import { fileURLToPath } from "node:url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { ru } from "@payloadcms/translations/languages/ru";
import { buildConfig } from "payload";
import sharp from "sharp";
import { z } from "zod";

import { Media } from "@/collections/Media";
import { Organizations } from "@/collections/Organizations";
import { Publications } from "@/collections/Publications";
import { Users } from "@/collections/Users";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const payloadEnvironmentSchema = z.object({
  DATABASE_URL: z
    .string()
    .regex(/^postgres(?:ql)?:\/\//, "DATABASE_URL must be a PostgreSQL URL"),
  PAYLOAD_PUBLIC_SERVER_URL: z.url().optional(),
  PAYLOAD_SECRET: z.string().min(32),
});

const environment = payloadEnvironmentSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  PAYLOAD_PUBLIC_SERVER_URL: process.env.PAYLOAD_PUBLIC_SERVER_URL,
  PAYLOAD_SECRET: process.env.PAYLOAD_SECRET,
});

export default buildConfig({
  admin: {
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(dirname, "app/(payload)/admin/importMap.js"),
    },
    meta: {
      titleSuffix: "— админка двух НКО",
    },
    theme: "all",
    user: Users.slug,
  },
  collections: [Users, Organizations, Media, Publications],
  db: postgresAdapter({
    pool: {
      connectionString: environment.DATABASE_URL,
      max: 10,
    },
    push: process.env.NODE_ENV !== "production",
  }),
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { ru },
  },
  secret: environment.PAYLOAD_SECRET,
  serverURL: environment.PAYLOAD_PUBLIC_SERVER_URL,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
    strictDraftTypes: true,
  },
  upload: {
    abortOnLimit: true,
    limits: {
      fileSize: 10 * 1024 * 1024,
      files: 10,
    },
    responseOnLimit: "Файл превышает допустимый размер 10 МБ.",
    safeFileNames: true,
    uploadTimeout: 60_000,
  },
});
