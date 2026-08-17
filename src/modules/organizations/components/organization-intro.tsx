import type { Organization } from "@/domain/content/schemas";

type OrganizationIntroProps = {
  organization: Organization;
  position: number;
};

const toneByOrganization = {
  muza: {
    label: "text-muza-dark",
    marker: "bg-muza",
    wash: "bg-[#e8e0ff]",
  },
  prosto: {
    label: "text-prosto-dark",
    marker: "bg-prosto",
    wash: "bg-[#dfeadc]",
  },
} as const;

export function OrganizationIntro({
  organization,
  position,
}: OrganizationIntroProps) {
  const tone = toneByOrganization[organization.id];

  return (
    <article className="grid gap-8 py-10 first:pt-0 sm:py-14 lg:grid-cols-[0.35fr_0.65fr] lg:gap-14">
      <div
        className={`${tone.wash} flex min-h-56 flex-col justify-between p-6 sm:p-8`}
      >
        <span className="font-display text-ink-muted text-sm">
          Направление {position}
        </span>
        <div>
          <span
            aria-hidden="true"
            className={`${tone.marker} mb-5 block h-3 w-14`}
          />
          <p className={`font-display text-2xl leading-tight ${tone.label}`}>
            {organization.focus}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 lg:py-3">
        <div>
          <p className={`mb-3 text-sm font-semibold ${tone.label}`}>
            Временное название · требует подтверждения
          </p>
          <h3 className="font-display max-w-[18ch] text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-5xl">
            {organization.name}
          </h3>
          <p className="text-ink-muted mt-6 max-w-[58ch] text-lg">
            {organization.description}
          </p>
        </div>

        <ul className="border-line flex flex-wrap gap-x-5 gap-y-2 border-t pt-5 text-sm font-medium">
          {organization.themes.map((theme) => (
            <li key={theme}>#{theme.replaceAll(" ", "_")}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
