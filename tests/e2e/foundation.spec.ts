import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage is responsive, accessible, and motion-aware", async ({
  page,
}, testInfo) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Два направления. Один город. Больше возможностей.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();

  const viewportMetrics = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(viewportMetrics.scrollWidth).toBe(viewportMetrics.clientWidth);

  if (testInfo.project.name === "mobile-320-chromium") {
    await page.getByText("Меню", { exact: true }).click();
    await expect(
      page.getByRole("navigation", { name: "Мобильная навигация" }),
    ).toBeVisible();
  }

  if (testInfo.project.name === "reduced-motion-chromium") {
    expect(
      await page.evaluate(
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
    ).toBe("auto");
  }

  const accessibilityScan = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScan.violations).toEqual([]);
});

test("quiz entry leads to the honest rules-only page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Посмотреть правила/ }).click();

  await expect(page).toHaveURL(/\/quiz$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Три тайника" }),
  ).toBeVisible();
  await expect(
    page.getByText(/Полноценная регистрация и прохождение ещё не подключены/),
  ).toBeVisible();

  const accessibilityScan = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScan.violations).toEqual([]);
});
