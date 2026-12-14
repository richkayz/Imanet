import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "./home";
import himaCementBag from "@/assets/portfolio/hima-cement-paper-bag.jpeg";
import globalPaintsTruck from "@/assets/portfolio/global-paints-truck.asset.json";
import cyprusMedicalCenterSignage from "@/assets/portfolio/cyprus-medical-center-signage.png.asset.json";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Homepage slider", () => {
  it("places the service marquee immediately below the hero", () => {
    render(<HomePage />);
    const hero = screen.getByRole("region", { name: "Featured work" });
    const marquee = screen.getByRole("region", { name: "Services we offer" });

    expect(hero.nextElementSibling).toBe(marquee);
    expect(marquee).toHaveTextContent("Large-format printing");
    expect(marquee).toHaveTextContent("Corporate branding");
  });

  it("shows the signage feature after the studio brand statement", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: "Your brand, brilliant after dark." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Illuminated Cyprus Medical Center storefront and freestanding sign",
      }),
    ).toHaveAttribute("src", cyprusMedicalCenterSignage.url);
  });

  it("shows the Global Paints truck on the fleet branding slide", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("img", { name: "Global Paints branded delivery truck" }),
    ).toHaveAttribute("src", globalPaintsTruck.url);
  });

  it("A visitor selects packaging and sees its matching words and original photo", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Show Custom packaging slide" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Give the first touch of your brand a purpose.",
    );
    expect(
      screen.getByRole("img", { name: "Hima Cement branded paper shopping bag" }),
    ).toHaveAttribute("src", himaCementBag);
    expect(screen.getByRole("button", { name: "Play hero slides" })).toBeInTheDocument();
  });

  it("A visitor sees the photo and words advance together", () => {
    vi.useFakeTimers();
    render(<HomePage />);
    act(() => {
      vi.advanceTimersByTime(14000);
    });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Give the first touch of your brand a purpose.",
    );
    expect(
      screen.getByRole("img", { name: "Hima Cement branded paper shopping bag" }),
    ).toHaveAttribute("src", himaCementBag);
  });

  it("A visitor pauses the slideshow and keeps the same slide", () => {
    vi.useFakeTimers();
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Pause hero slides" }));
    act(() => {
      vi.advanceTimersByTime(21000);
    });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Make every journey become brand exposure.",
    );
  });
});
