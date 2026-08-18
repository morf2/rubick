import path from "node:path";
import { fileURLToPath } from "node:url";

import type { CollectionConfig } from "payload";

import { authenticated, publicRead } from "./access";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const Media: CollectionConfig = {
  slug: "media",
  labels: {
    singular: "Фотография",
    plural: "Медиатека",
  },
  admin: {
    defaultColumns: ["filename", "alt", "organizations", "updatedAt"],
    group: "Контент",
    useAsTitle: "alt",
    description:
      "Фотографии для новостей и страниц. Перед публикацией обязательны alt-текст и подтверждённые права использования.",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publicRead,
    update: authenticated,
  },
  upload: {
    adminThumbnail: "thumbnail",
    displayPreview: true,
    focalPoint: true,
    imageSizes: [
      {
        name: "thumbnail",
        width: 480,
        height: 320,
        fit: "cover",
        position: "centre",
        withoutEnlargement: true,
      },
      {
        name: "card",
        width: 960,
        height: 640,
        fit: "cover",
        position: "centre",
        withoutEnlargement: true,
      },
      {
        name: "large",
        width: 1920,
        fit: "inside",
        position: "centre",
        withoutEnlargement: true,
      },
    ],
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    pasteURL: false,
    staticDir: path.resolve(dirname, "../../media"),
  },
  fields: [
    {
      name: "alt",
      label: "Описание изображения (alt)",
      type: "text",
      maxLength: 240,
      required: true,
    },
    {
      name: "caption",
      label: "Подпись",
      type: "textarea",
      maxLength: 500,
    },
    {
      name: "source",
      label: "Автор или источник",
      type: "text",
      maxLength: 200,
    },
    {
      name: "rights",
      label: "Основание для использования",
      type: "select",
      options: [
        { label: "Собственная съёмка", value: "owned" },
        { label: "Есть согласие автора", value: "permission" },
        { label: "Есть лицензия", value: "licensed" },
      ],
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
  ],
  timestamps: true,
};
