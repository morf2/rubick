import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { QuizSummary } from "@/domain/content/schemas";

type QuizEntryProps = {
  quiz: QuizSummary;
};

export function QuizEntry({ quiz }: QuizEntryProps) {
  const facts = [
    { value: quiz.teamSize, label: "участников в команде" },
    { value: quiz.rounds, label: "тура-тайника" },
    { value: quiz.questions, label: "вопросов" },
  ];

  return (
    <section className="bg-signal text-ink" aria-labelledby="quiz-title">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.7fr)] lg:items-end">
        <div>
          <h2
            id="quiz-title"
            className="font-display max-w-[11ch] text-5xl leading-[0.96] font-semibold tracking-[-0.035em] sm:text-7xl"
          >
            Найдите ответы вместе
          </h2>
          <p className="text-ink mt-7 max-w-[50ch] text-lg">
            Командная игра с текстовыми, фото- и видеовопросами. Побеждают
            знания, совместное обсуждение и точное время ответа.
          </p>
          <Link
            className="border-ink text-ink mt-9 inline-flex min-h-12 items-center border-b-2 font-semibold no-underline hover:border-white hover:text-white"
            href="/quiz"
          >
            Посмотреть правила <span aria-hidden="true">→</span>
          </Link>
        </div>

        <dl className="border-ink/60 border-t">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-ink/60 grid grid-cols-[6rem_1fr] items-baseline border-b py-5"
            >
              <dt className="text-ink order-2">{fact.label}</dt>
              <dd className="font-display text-4xl font-semibold tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
