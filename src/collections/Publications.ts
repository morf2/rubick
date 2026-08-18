import type { CollectionConfig } from "payload";

import { authenticated, publishedOrAuthenticated } from "./access";

export const Publications: CollectionConfig = {
  slug: "publications",
  labels: {
    singular: "Публикация",
    plural: "Новости и анонсы",
  },
  admin: {
    defaultColumns: [
      "title",
      "type",
      "organizations",
      "_status",
      "publishedAt",
    ],
    group: "Контент",
    preview: (document) => `/preview/publications/${document.id}`,
    useAsTitle: "title",
    description:
      "Создайте черновик, проверьте его в админке и только затем опубликуйте. Сайт получает только записи со статусом «Опубликовано».",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    update: authenticated,
  },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (
          data._status === "published" &&
          !data.publishedAt &&
          !originalDoc?.publishedAt
        ) {
          return {
            ...data,
            publishedAt: new Date().toISOString(),
          };
        }

        return data;
      },
    ],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2000,
      },
      schedulePublish: false,
    },
    maxPerDoc: 50,
  },
  fields: [
    {
      name: "type",
      label: "Тип публикации",
      type: "select",
      defaultValue: "news",
      options: [
        { label: "Новость", value: "news" },
        { label: "Анонс", value: "announcement" },
        { label: "Отчёт", value: "report" },
      ],
      required: true,
    },
    {
      name: "title",
      label: "Заголовок",
      type: "text",
      maxLength: 180,
      required: true,
    },
    {
      name: "slug",
      label: "Адрес в URL",
      type: "text",
      index: true,
      maxLength: 120,
      required: true,
      unique: true,
      validate: (value: null | string | undefined) =>
        !value || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
          ? true
          : "Используйте строчные латинские буквы, цифры и дефисы.",
    },
    {
      name: "excerpt",
      label: "Краткое описание",
      type: "textarea",
      maxLength: 500,
      required: true,
    },
    {
      name: "body",
      label: "Текст публикации",
      type: "richText",
      required: true,
    },
    {
      name: "organizations",
      label: "Организации",
      type: "relationship",
      hasMany: true,
      relationTo: "organizations",
      required: true,
    },
    {
      name: "cover",
      label: "Обложка",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "gallery",
      label: "Галерея",
      type: "upload",
      hasMany: true,
      relationTo: "media",
    },
    {
      name: "publishedAt",
      label: "Дата публикации",
      type: "date",
      admin: {
        date: {
          displayFormat: "dd.MM.yyyy HH:mm",
          pickerAppearance: "dayAndTime",
        },
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};
