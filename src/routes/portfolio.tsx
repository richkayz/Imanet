import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/site/portfolio";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/portfolio")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Our Work: Fleet Branding, Signage & Packaging",
      "Real IMANET Concepts projects in Uganda: branded trucks, illuminated signage, product packaging, banners, safety gear and promotional merchandise.",
      "/portfolio",
    ),
  component: PortfolioPage,
});
