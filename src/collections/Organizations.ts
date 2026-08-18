import type { CollectionConfig } from "payload";

import { authenticated, publicRead } from "./access";

export const Organizations: CollectionConfig = {
  slug: "organizations",
  labels: {
    singular: "Организация",
    plural: "Организации",
  },
  admin: {
    defaultColumns: ["name", "shortName", "slug", "updatedAt"],
    group: "Контент",
    useAsTitle: "name",
    description:
      "Две НКО являются отдельными сущностями. Названия, контакты и логотипы можно заменить без изменения компонентов сайта.",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publicRead,
    update: authenticated,
  },
  fields: [
    {
      name: "name",
      label: "Полное название",
      type: "text",
      maxLength: 180,
      required: true,
    },
    {
      name: "shortName",
      label: "Короткое название",
      type: "text",
      maxLength: 80,
      required: true,
    },
    {
      name: "slug",
      label: "Адрес в URL",
      type: "text",
      index: true,
      maxLength: 80,
      required: true,
      unique: true,
      validate: (value: null | string | undefined) =>
        !value || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
          ? true
          : "Используйте строчные латинские буквы, цифры и дефисы.",
    },
    {
      name: "focus",
      label: "Направление работы",
      type: "text",
      maxLength: 140,
      required: true,
    },
    {
      name: "description",
      label: "Краткое описание",
      type: "textarea",
      maxLength: 600,
      required: true,
    },
    {
      name: "mission",
      label: "Миссия",
      type: "textarea",
      maxLength: 1200,
    },
    {
      name: "contacts",
      label: "Контакты",
      type: "group",
      fields: [
        {
          name: "phone",
          label: "Телефон",
          type: "text",
          maxLength: 40,
        },
        {
          name: "email",
          label: "Электронная почта",
          type: "email",
        },
        {
          name: "address",
          label: "Адрес",
          type: "text",
          maxLength: 240,
        },
        {
          name: "vkUrl",
          label: "Ссылка ВКонтакте",
          type: "text",
          maxLength: 500,
          validate: (value: null | string | undefined) => {
            if (!value) return true;

            try {
              const url = new URL(value);
              return url.protocol === "https:"
                ? true
                : "Ссылка должна начинаться с https://";
            } catch {
              return "Укажите корректную ссылку.";
            }
          },
        },
      ],
    },
  ],
  timestamps: true,
};
