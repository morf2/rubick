import Link from "next/link";

import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Container } from "@/components/ui/container";
import type { NavigationItem } from "@/domain/content/schemas";

type SiteHeaderProps = {
  navigation: readonly NavigationItem[];
};

export function SiteHeader({ navigation }: SiteHeaderProps) {
  return (
    <header className="border-line bg-paper-soft/95 sticky top-0 z-50 border-b backdrop-blur-sm">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Link
          className="font-display text-sm leading-tight font-semibold no-underline sm:text-base"
          href="/"
        >
          Два НКО
          <span className="font-body text-ink-muted block text-xs font-normal">
            Рубцовск
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Основная навигация">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="decoration-signal font-medium no-underline decoration-2 underline-offset-8 hover:underline"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNavigation navigation={navigation} />
      </Container>
    </header>
  );
}
