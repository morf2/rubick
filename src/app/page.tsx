import { Container } from "@/components/ui/container";
import { OrganizationIntro } from "@/modules/organizations/components/organization-intro";
import { ProjectIndex } from "@/modules/projects/components/project-index";
import { QuizEntry } from "@/modules/quiz/components/quiz-entry";
import { getSiteContent } from "@/lib/content/static-site-content-repository";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <main>
      <section className="border-line bg-paper-soft relative overflow-hidden border-b">
        <Container className="grid min-h-[calc(100svh-5rem)] min-w-0 content-between gap-16 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:gap-10 lg:py-20">
          <div className="flex max-w-5xl min-w-0 flex-col justify-between gap-14 lg:min-h-[42rem]">
            <h1 className="font-display max-w-[13ch] text-[clamp(2.35rem,7vw,6rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-balance hyphens-manual">
              Два направления. Один город. Больше воз&shy;можностей.
            </h1>

            <div className="border-ink grid max-w-3xl gap-5 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="text-ink-muted max-w-[48ch] text-lg leading-7 sm:text-xl sm:leading-8">
                Единая площадка двух НКО: проекты, живые события, полезные
                материалы и игровые форматы для тех, кто хочет участвовать.
              </p>
              <a
                className="border-signal text-ink hover:text-signal-ink inline-flex min-h-12 w-fit items-center border-b-2 font-semibold no-underline transition-colors"
                href="#organizations"
              >
                Выбрать направление <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="border-ink relative grid min-h-80 grid-rows-2 border lg:min-h-full">
            <div className="bg-muza flex flex-col justify-between p-6 text-white sm:p-8">
              <span className="font-display text-xs tracking-[0.08em] uppercase">
                Творчество
              </span>
              <p className="font-display max-w-[15ch] text-2xl leading-tight font-medium sm:text-3xl">
                Голос, сцена, медиа, самовыражение
              </p>
            </div>
            <div className="bg-prosto flex flex-col justify-between p-6 text-white sm:p-8">
              <span className="font-display text-xs tracking-[0.08em] uppercase">
                Социальные инициативы
              </span>
              <p className="font-display max-w-[15ch] text-2xl leading-tight font-medium sm:text-3xl">
                Идея, команда, действие, результат
              </p>
            </div>
            <span
              aria-hidden="true"
              className="bg-ink absolute top-1/2 left-[-3rem] hidden h-px w-24 lg:block"
            />
          </div>
        </Container>
      </section>

      <section id="organizations" aria-labelledby="organizations-title">
        <Container className="py-20 sm:py-28">
          <div className="border-ink mb-12 grid gap-5 border-b pb-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2
              id="organizations-title"
              className="font-display max-w-[14ch] text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] hyphens-manual sm:text-6xl"
            >
              Две организации — одна инфра&shy;структура участия
            </h2>
            <p className="text-ink-muted max-w-[55ch] text-lg lg:justify-self-end">
              У каждой НКО остаются собственные задачи, команда и характер.
              Общая платформа помогает посетителю увидеть различия и найти
              подходящий путь.
            </p>
          </div>

          <div className="divide-line border-line divide-y border-b">
            {content.organizations.map((organization, index) => (
              <OrganizationIntro
                key={organization.id}
                organization={organization}
                position={index + 1}
              />
            ))}
          </div>
        </Container>
      </section>

      <ProjectIndex
        organizations={content.organizations}
        projects={content.projects}
      />

      <QuizEntry quiz={content.quiz} />
    </main>
  );
}
