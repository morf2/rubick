import { describe, expect, it } from "vitest";

import { siteContent } from "@/content/site-content";

import {
  eventSchema,
  interactiveSchema,
  materialSchema,
  personSchema,
  publicationSchema,
  serviceSchema,
  siteContentSchema,
} from ".";

describe("content model schemas", () => {
  it("applies empty collection defaults without inventing content", () => {
    expect(siteContent.people).toEqual([]);
    expect(siteContent.publications).toEqual([]);
    expect(siteContent.events).toEqual([]);
    expect(siteContent.materials).toEqual([]);
    expect(siteContent.interactives).toEqual([]);
    expect(siteContent.services).toEqual([]);
  });

  it("validates a strict person record and rejects unknown fields", () => {
    const person = {
      id: "person-1",
      slug: "person-1",
      fullName: "Имя будет подтверждено",
      organizationIds: ["muza"],
      roleLabels: ["координатор"],
    };

    expect(personSchema.safeParse(person).success).toBe(true);
    expect(
      personSchema.safeParse({ ...person, privateNote: "must not leak" })
        .success,
    ).toBe(false);
  });

  it("uses publication discriminators and checks report date order", () => {
    const report = {
      id: "report-1",
      slug: "report-1",
      type: "report",
      title: "Отчёт",
      excerpt: "Подтверждённое краткое описание отчёта.",
      organizationIds: ["prosto"],
      periodStart: "2026-12-31",
      periodEnd: "2026-01-01",
    };

    expect(publicationSchema.safeParse(report).success).toBe(false);
  });

  it("accepts only safe online event URLs and ordered timestamps", () => {
    const onlineEvent = {
      id: "event-1",
      slug: "event-1",
      title: "Онлайн-встреча",
      summary: "Описание появится после подтверждения события.",
      organizationIds: ["muza"],
      startsAt: "2026-08-17T10:00:00+07:00",
      endsAt: "2026-08-17T09:00:00+07:00",
      timeZone: "Asia/Barnaul",
      status: "scheduled",
      format: "online",
      publicUrl: "https://example.org/event",
    };

    expect(eventSchema.safeParse(onlineEvent).success).toBe(false);
    expect(
      eventSchema.safeParse({
        ...onlineEvent,
        endsAt: "2026-08-17T11:00:00+07:00",
        publicUrl: "javascript:alert(1)",
      }).success,
    ).toBe(false);
  });

  it("validates file metadata for downloadable materials", () => {
    const material = {
      id: "material-1",
      slug: "material-1",
      title: "Методический материал",
      summary: "Описание материала.",
      organizationIds: ["prosto"],
      materialType: "methodology",
      updatedAt: "2026-08-17",
      delivery: "file",
      file: {
        assetId: "asset-1",
        fileName: "guide.pdf",
        mimeType: "application/pdf",
        byteSize: 1024,
      },
    };

    expect(materialSchema.safeParse(material).success).toBe(true);
    expect(
      materialSchema.safeParse({
        ...material,
        file: { ...material.file, byteSize: 0 },
      }).success,
    ).toBe(false);
  });

  it("validates interactive variants independently", () => {
    const quest = {
      id: "quest-1",
      slug: "quest-1",
      title: "Городской квест",
      summary: "Описание игрового маршрута.",
      organizationIds: ["muza", "prosto"],
      schemaVersion: 1,
      kind: "quest",
      stepsCount: 5,
      branching: true,
    };

    expect(interactiveSchema.safeParse(quest).success).toBe(true);
    expect(
      interactiveSchema.safeParse({ ...quest, stepsCount: 0 }).success,
    ).toBe(false);
  });

  it("rejects protocol-relative service request paths", () => {
    const service = {
      id: "service-1",
      slug: "service-1",
      title: "Услуга",
      summary: "Описание услуги.",
      organizationIds: ["prosto"],
      kind: "consulting",
      availability: "on-request",
      requestPath: "//malicious.example",
    };

    expect(serviceSchema.safeParse(service).success).toBe(false);
  });

  it("rejects duplicate slugs inside one content collection", () => {
    const contentWithDuplicateSlug = structuredClone(siteContent);
    const firstProject = contentWithDuplicateSlug.projects[0];
    const secondProject = contentWithDuplicateSlug.projects[1];

    expect(firstProject).toBeDefined();
    expect(secondProject).toBeDefined();
    if (!firstProject || !secondProject) {
      throw new Error("The shared config must contain two projects");
    }

    secondProject.slug = firstProject.slug;

    expect(siteContentSchema.safeParse(contentWithDuplicateSlug).success).toBe(
      false,
    );
  });
});
