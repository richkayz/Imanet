import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "./enquiry";
import { Assistant } from "./assistant";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
function fillContact() {
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Alex Kato" } });
  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "+256 700 111 222" },
  });
}
describe("Enquiries are frontend demonstrations and do not send or store customer information", () => {
  it("A customer prepares a quotation locally without sending or storing their details or artwork", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    render(<EnquiryForm kind="quote" initialProduct="Paper Bags" />);
    fillContact();
    fireEvent.change(screen.getByLabelText("Quantity"), { target: { value: "500" } });
    const artwork = new File(["sample"], "artwork.pdf", { type: "application/pdf" });
    fireEvent.change(screen.getByLabelText("Choose artwork"), { target: { files: [artwork] } });
    fireEvent.click(screen.getByRole("button", { name: "Prepare quote request" }));
    expect(screen.getByRole("status")).toHaveTextContent("Your quote request is ready.");
    const url = new URL(
      screen.getByRole("link", { name: "Continue on WhatsApp" }).getAttribute("href") ?? "",
    );
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/256703779656");
    expect(url.searchParams.get("text")).toContain("Quantity: 500");
    expect(url.searchParams.get("text")).toContain("Artwork selected locally: artwork.pdf");
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });
  it("A customer prepares a contact message locally without sending or storing it", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    render(<EnquiryForm kind="contact" />);
    fillContact();
    fireEvent.change(screen.getByLabelText("Your message"), {
      target: { value: "Please help with a printed menu." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Prepare message" }));
    expect(screen.getByRole("status")).toHaveTextContent("Your message is ready.");
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });
});
describe("The printing assistant is a frontend demonstration without a live AI connection", () => {
  it("A visitor receives service assistance without an AI request or stored conversation", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    Element.prototype.scrollIntoView = vi.fn();
    render(<Assistant />);
    fireEvent.click(screen.getByRole("button", { name: "Open Imanet Assistant" }));
    fireEvent.click(screen.getByRole("button", { name: "Services" }));
    expect(screen.getByText(/We offer corporate branding, large format printing/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });
});
