import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Printing, Packaging & Corporate Branding Services",
      "Explore commercial and digital printing, custom packaging, signage, vehicle branding, uniforms and promotional merchandise from IMANET Concepts.",
      "/services",
    ),
  component: ServicesPage,
});
