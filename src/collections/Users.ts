import type { CollectionConfig } from "payload";

import {
  enforceAdminPasswordPolicy,
  enforceAdminPasswordPolicyOnReset,
} from "@/modules/auth/password-policy";

import { authenticated } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "Администратор",
    plural: "Администраторы",
  },
  admin: {
    group: "Настройки",
    useAsTitle: "email",
    description:
      "Учётные записи редакторов. Пароль — от 16 символов; используйте уникальную парольную фразу или менеджер паролей.",
  },
  auth: {
    cookies: {
      sameSite: "Lax",
      secure: process.env.NODE_ENV === "production",
    },
    lockTime: 10 * 60 * 1000,
    maxLoginAttempts: 5,
    removeTokenFromResponses: true,
    tokenExpiration: 4 * 60 * 60,
    useAPIKey: false,
    useSessions: true,
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: "displayName",
      label: "Имя в админке",
      type: "text",
      maxLength: 100,
      required: true,
    },
  ],
  hooks: {
    beforeOperation: [enforceAdminPasswordPolicyOnReset],
    beforeValidate: [enforceAdminPasswordPolicy],
  },
  timestamps: true,
};
