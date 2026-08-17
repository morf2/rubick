import { z } from "zod";

import {
  contentIdSchema,
  contentStateSchema,
  dataStatusSchema,
  httpUrlSchema,
  isoDateTimeSchema,
  nonEmptyTextSchema,
  organizationIdsSchema,
  referenceIdsSchema,
  shortTextSchema,
  slugSchema,
} from "./shared";

const eventBaseShape = {
  id: contentIdSchema,
  slug: slugSchema,
  title: shortTextSchema,
  summary: nonEmptyTextSchema,
  organizationIds: organizationIdsSchema,
  projectIds: referenceIdsSchema.default([]),
  startsAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema.optional(),
  timeZone: z.literal("Asia/Barnaul"),
  status: z.enum(["scheduled", "postponed", "cancelled", "completed"]),
  state: contentStateSchema.default("draft"),
  dataStatus: dataStatusSchema.default("draft"),
};

export const inPersonEventSchema = z.strictObject({
  ...eventBaseShape,
  format: z.literal("in-person"),
  venueName: shortTextSchema,
  address: nonEmptyTextSchema,
});

export const onlineEventSchema = z.strictObject({
  ...eventBaseShape,
  format: z.literal("online"),
  publicUrl: httpUrlSchema,
});

export const hybridEventSchema = z.strictObject({
  ...eventBaseShape,
  format: z.literal("hybrid"),
  venueName: shortTextSchema,
  address: nonEmptyTextSchema,
  publicUrl: httpUrlSchema,
});

export const eventSchema = z
  .discriminatedUnion("format", [
    inPersonEventSchema,
    onlineEventSchema,
    hybridEventSchema,
  ])
  .refine(
    (event) =>
      !event.endsAt || Date.parse(event.endsAt) >= Date.parse(event.startsAt),
    { path: ["endsAt"], message: "Event end time precedes start time" },
  );

export type Event = z.infer<typeof eventSchema>;
