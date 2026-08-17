import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { MobileNavigation } from "@/components/layout/mobile-navigation";
import type { NavigationItem } from "@/domain/content/schemas";

const navigation = [
  { label: "Организации", href: "/#organizations" },
  { label: "Квиз", href: "/quiz" },
] satisfies NavigationItem[];

describe("MobileNavigation", () => {
  it("renders a native menu with accessible navigation", () => {
    const { container } = render(<MobileNavigation navigation={navigation} />);

    expect(screen.getByText("Меню")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Мобильная навигация" }),
    ).toBeInTheDocument();
    expect(container.querySelector("details")).not.toHaveAttribute("open");
  });

  it("closes after a visitor chooses a destination", async () => {
    const user = userEvent.setup();
    const { container } = render(<MobileNavigation navigation={navigation} />);
    const details = container.querySelector("details");

    expect(details).not.toBeNull();
    details?.setAttribute("open", "");

    const quizLink = screen.getByRole("link", { name: /Квиз/ });
    quizLink.addEventListener("click", (event) => event.preventDefault());
    await user.click(quizLink);

    expect(details).not.toHaveAttribute("open");
  });
});
