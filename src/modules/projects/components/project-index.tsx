import { Container } from "@/components/ui/container";
import type { Organization, Project } from "@/domain/content/schemas";

type ProjectIndexProps = {
  organizations: readonly Organization[];
  projects: readonly Project[];
};

export function ProjectIndex({ organizations, projects }: ProjectIndexProps) {
  const organizationNames = new Map(
    organizations.map((organization) => [
      organization.id,
      organization.shortName,
    ]),
  );

  return (
    <section
      id="projects"
      className="bg-ink text-paper"
      aria-labelledby="projects-title"
    >
      <Container className="py-20 sm:py-28">
        <div className="mb-12 grid gap-6 border-b border-[#657069] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2
            id="projects-title"
            className="font-display max-w-[11ch] text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl"
          >
            Проекты, где идея становится действием
          </h2>
          <p className="max-w-[38ch] text-[#ced5d0] lg:text-right">
            Пока показываем три legacy-примера. Актуальные описания и фотографии
            организации передадут позднее.
          </p>
        </div>

        <div className="divide-y divide-[#657069] border-b border-[#657069]">
          {projects.map((project) => (
            <article
              key={project.id}
              className="grid gap-6 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14"
            >
              <div className="flex min-h-48 items-end bg-[#2c3832] p-5 sm:min-h-56">
                <p className="max-w-[20ch] text-sm text-[#bfc8c2]">
                  Место для актуальной фотографии проекта
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start lg:py-3">
                <div>
                  <p className="mb-4 text-sm font-semibold text-[#f8a993]">
                    {project.organizationIds
                      .map((organizationId) =>
                        organizationNames.get(organizationId),
                      )
                      .filter((name): name is string => name !== undefined)
                      .join(" + ")}{" "}
                    · {project.format}
                  </p>
                  <h3 className="font-display max-w-[16ch] text-2xl leading-tight font-medium sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-5 max-w-[58ch] text-[#ced5d0]">
                    {project.summary}
                  </p>
                </div>
                <span className="font-display text-xs text-[#9ba69f] uppercase">
                  материал готовится
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
