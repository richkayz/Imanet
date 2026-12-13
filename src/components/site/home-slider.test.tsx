import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "./home";
import { workPhotos } from "@/lib/site-data";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe("Homepage slider", () => {
  it("A visitor selects packaging and sees its matching words and original photo", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Show Packaging slide" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Packaging that carries your brand home.");
    expect(screen.getByRole("img", { name: "Branded pizza box, paper bag and takeaway boxes" })).toHaveAttribute("src", workPhotos.restaurantPackagingSet);
    expect(screen.getByRole("button", { name: "Play hero slides" })).toBeInTheDocument();
  });
  it("A visitor sees the photo and words advance together after nine seconds", () => {
    vi.useFakeTimers();
    render(<HomePage />);
    act(() => { vi.advanceTimersByTime(9000); });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Packaging that carries your brand home.");
    expect(screen.getByRole("img", { name: "Branded pizza box, paper bag and takeaway boxes" })).toHaveAttribute("src", workPhotos.restaurantPackagingSet);
  });
  it("A visitor pauses the slideshow and keeps the same slide", () => {
    vi.useFakeTimers();
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Pause hero slides" }));
    act(() => { vi.advanceTimersByTime(18000); });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We make your brand impossible to ignore.");
  });
});
