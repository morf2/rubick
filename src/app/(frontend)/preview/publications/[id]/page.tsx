import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { RichText } from "@payloadcms/richtext-lexical/react";
import config from "@payload-config";
import { getPayload } from "payload";

import { Container } from "@/components/ui/container";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: "Предпросмотр публикации",
};

type PublicationPreviewPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PublicationPreviewPage({
  params,
}: PublicationPreviewPageProps) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });

  if (!user) {
    notFound();
  }

  const { id } = await params;
  const publication = await payload
    .findByID({
      collection: "publications",
      draft: true,
      id,
      overrideAccess: false,
      user,
    })
    .catch(() => notFound());

  return (
    <main className="bg-paper-soft min-h-screen">
      <Container className="py-12 sm:py-20">
        <div className="border-signal bg-paper mb-10 border-l-4 p-5">
          <p className="font-display font-semibold">Защищённый предпросмотр</p>
          <p className="text-ink-muted mt-1 text-sm">
            Эту страницу видит только авторизованный администратор. Статус:{" "}
            {publication._status === "published" ? "опубликовано" : "черновик"}.
          </p>
        </div>

        <article className="mx-auto max-w-3xl">
          <p className="text-signal-ink font-display text-sm uppercase">
            {publication.type === "announcement"
              ? "Анонс"
              : publication.type === "report"
                ? "Отчёт"
                : "Новость"}
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-semibold sm:text-6xl">
            {publication.title}
          </h1>
          <p className="text-ink-muted mt-6 text-xl leading-8">
            {publication.excerpt}
          </p>
          <div className="mt-12 text-lg leading-8">
            <RichText data={publication.body} />
          </div>
        </article>
      </Container>
    </main>
  );
}
