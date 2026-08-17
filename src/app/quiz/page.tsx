import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { getSiteContent } from "@/lib/content/static-site-content-repository";

export const metadata: Metadata = {
  title: "Командный квиз",
  description: "Правила пилотного командного онлайн-квиза двух НКО Рубцовска.",
};

export default async function QuizPage() {
  const { quiz } = await getSiteContent();

  return (
    <main className="bg-paper-soft">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="font-display text-signal-ink mb-8 text-sm uppercase">
              Пилотный формат
            </p>
            <h1 className="font-display max-w-[10ch] text-5xl leading-[0.98] font-semibold tracking-[-0.035em] sm:text-7xl">
              {quiz.title}
            </h1>
            <p className="text-ink-muted mt-8 max-w-[44ch] text-lg">
              Полноценная регистрация и прохождение ещё не подключены. Сейчас
              здесь собраны подтверждённые правила, чтобы не создавать ложный
              рабочий сценарий.
            </p>
          </div>

          <div className="border-ink border-t">
            {quiz.rules.map((rule) => (
              <section
                key={rule.title}
                className="border-line grid gap-4 border-b py-7 sm:grid-cols-[13rem_1fr]"
              >
                <h2 className="font-display text-base leading-snug font-medium">
                  {rule.title}
                </h2>
                <p className="text-ink-muted max-w-[65ch]">{rule.text}</p>
              </section>
            ))}
          </div>
        </div>

        <Link
          className="border-signal hover:text-signal-ink mt-14 inline-flex min-h-12 items-center border-b-2 font-semibold no-underline"
          href="/"
        >
          <span aria-hidden="true">←</span> Вернуться на главную
        </Link>
      </Container>
    </main>
  );
}
