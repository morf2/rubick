import type { Metadata } from "next";

import "@fontsource-variable/golos-text";
import "@fontsource-variable/unbounded";
import "../globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteContent } from "@/lib/content/static-site-content-repository";

export const metadata: Metadata = {
  title: {
    default: "Два НКО — общественно-культурная платформа Рубцовска",
    template: "%s | Два НКО",
  },
  description:
    "Проекты, события, материалы и игровые форматы двух некоммерческих организаций Рубцовска.",
};

export default async function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();

  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body data-design-direction="local-participation-map">
        <SiteHeader navigation={content.navigation} />
        {children}
        <SiteFooter organizations={content.organizations} />
      </body>
    </html>
  );
}
