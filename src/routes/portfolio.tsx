import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/site/portfolio";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageHead(
      "Our Printing Portfolio",
      "Explore original printing, packaging, vehicle branding, signage and merchandise photographs from IMANET Concepts’ project collection.",
    ),
  component: PortfolioPage,
});
