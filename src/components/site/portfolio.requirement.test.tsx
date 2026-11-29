import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PortfolioPage } from "./portfolio";
import originalMenus from "@/assets/portfolio/restaurant-menus.asset.json";
import originalFlag from "@/assets/portfolio/feather-flag.asset.json";
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));
afterEach(cleanup);
describe("The portfolio shows original customer photographs rather than replacement imagery", () => {
  it("A visitor previews the restaurant menus and sees the original supplied photograph", () => {
    render(<PortfolioPage />);
    fireEvent.click(screen.getByRole("button", { name: "Preview Restaurant menu collection" }));
    const image = within(screen.getByRole("dialog")).getByRole("img", {
      name: "Restaurant menu collection",
    });
    expect(image.getAttribute("src")).toBe(originalMenus.url);
  });
  it("A visitor browses signage and sees the original supplied feather flag photograph", () => {
    render(<PortfolioPage />);
    fireEvent.click(screen.getByRole("button", { name: "Signage" }));
    const image = screen.getByRole("img", { name: "Outdoor feather flag" });
    expect(image.getAttribute("src")).toBe(originalFlag.url);
    expect(
      screen.queryByRole("img", { name: "Restaurant menu collection" }),
    ).not.toBeInTheDocument();
  });
});
