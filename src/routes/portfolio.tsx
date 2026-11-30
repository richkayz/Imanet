import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/site/portfolio";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/portfolio")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Printing & Branding Portfolio",
      "See IMANET Concepts’ printing and branding work: restaurant menus, vehicle graphics, retail packaging, business signage and promotional merchandise.",
      "/portfolio",
    ),
  component: PortfolioPage,
});
