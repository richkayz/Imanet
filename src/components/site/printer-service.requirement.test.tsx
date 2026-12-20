import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "./home";
import { ServicesPage } from "./company";
import { DetailPage } from "./detail";
import { serviceDetails } from "@/lib/details";
import { services } from "@/lib/site-data";
import printerRepair from "@/assets/portfolio/printer-repair-technician.png.asset.json";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, params, search }: {
    children: React.ReactNode;
    to: string;
    params?: { slug: string };
    search?: { product: string };
  }) => <a href={`${to.replace("$slug", params?.slug ?? "")}${search ? `?product=${encodeURIComponent(search.product)}` : ""}`}>{children}</a>,
}));
afterEach(cleanup);

describe("Visitors can explore printer repairs, servicing, cartridges and inks", () => {
  it("A visitor opens the printer-service page from the homepage feature", () => {
    render(<HomePage />);
    expect(screen.getByRole("link", { name: "Explore printer repair & servicing" })).toHaveAttribute("href", "/services/printer-repair-and-servicing");
  });
  it("A visitor finds printer repair last in the Services listing", () => {
    render(<ServicesPage />);
    const serviceLinks = screen.getAllByRole("link", { name: /^Explore / });
    expect(serviceLinks.at(-1)).toHaveAttribute("href", "/services/printer-repair-and-servicing");
  });
  it("A visitor reads repair, servicing and consumables options on the printer-service page", () => {
    const service = services.find((item) => item.name === "Printer Repair & Servicing")!;
    render(<DetailPage kind="Services" name={service.name} image={service.image} imageAlt={service.imageAlt} copy={serviceDetails[service.name]!} related={[]} />);
    expect(screen.getByRole("heading", { name: "Printer fault diagnosis" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Routine servicing & maintenance" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Toner cartridges" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Ink cartridges & ink bottles" })).toBeVisible();
  });
  it("A visitor can enquire about printer service on WhatsApp", () => {
    const name = "Printer Repair & Servicing";
    render(<DetailPage kind="Services" name={name} copy={serviceDetails[name]!} related={[]} />);
    expect(screen.getByRole("link", { name: "Talk on WhatsApp" })).toHaveAttribute("href", expect.stringContaining("https://wa.me/256703779656?text="));
    expect(decodeURIComponent(screen.getByRole("link", { name: "Talk on WhatsApp" }).getAttribute("href")!)).toContain(name);
  });
  it("A visitor sees the supplied repair photograph in the homepage printer feature", () => {
    render(<HomePage />);
    expect(screen.getByRole("img", { name: "Technician servicing an open office printer with tools nearby" })).toHaveAttribute("src", printerRepair.url);
  });
});