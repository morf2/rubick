import { Container } from "@/components/ui/container";
import type { Organization } from "@/domain/content/schemas";

type SiteFooterProps = {
  organizations: readonly Organization[];
};

export function SiteFooter({ organizations }: SiteFooterProps) {
  return (
    <footer id="contacts" className="border-ink bg-ink text-paper border-t">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-display max-w-[15ch] text-2xl leading-tight font-medium">
              Два направления. Один город.
            </p>
            <p className="mt-5 max-w-[35ch] text-sm text-[#cfd5d1]">
              Контакты ниже временно перенесены со старого сайта и будут
              заменены после подтверждения организациями.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {organizations.map((organization) => (
              <section
                key={organization.id}
                className="border-t border-[#5f6963] pt-5"
              >
                <h2 className="font-display text-sm leading-snug font-medium">
                  {organization.shortName}
                </h2>
                <address className="mt-5 space-y-2 text-sm text-[#dce1de] not-italic">
                  <p>
                    <a href={`tel:${organization.contacts.phoneHref}`}>
                      {organization.contacts.phone}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${organization.contacts.email}`}>
                      {organization.contacts.email}
                    </a>
                  </p>
                  <p>{organization.contacts.address}</p>
                </address>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#5f6963] pt-5 text-xs text-[#afb8b2] sm:flex-row sm:justify-between">
          <p>© 2026 Две НКО Рубцовска</p>
          <p>Рабочий прототип · данные требуют подтверждения</p>
        </div>
      </Container>
    </footer>
  );
}
