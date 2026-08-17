"use client";

import Link from "next/link";
import { useRef } from "react";

import type { NavigationItem } from "@/domain/content/schemas";

type MobileNavigationProps = {
  navigation: readonly NavigationItem[];
};

export function MobileNavigation({ navigation }: MobileNavigationProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <details ref={detailsRef} className="group relative md:hidden">
      <summary className="border-ink flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center border px-3 font-semibold [&::-webkit-details-marker]:hidden">
        Меню
      </summary>
      <nav
        className="border-ink bg-paper-soft absolute top-[calc(100%+0.75rem)] right-0 w-[min(19rem,calc(100vw-2rem))] border p-5 shadow-[0_12px_24px_rgba(24,33,29,0.14)]"
        aria-label="Мобильная навигация"
      >
        <ul className="divide-line divide-y">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                className="flex min-h-12 items-center justify-between py-2 font-medium no-underline"
                href={item.href}
                onClick={closeMenu}
              >
                {item.label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
