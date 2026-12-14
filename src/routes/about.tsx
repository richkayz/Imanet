import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "About Our Kampala Printing & Branding Team",
      "IMANET Concepts is a Kampala team handling branding, signage, packaging, uniforms and printing under one roof for businesses across Uganda.",
      "/about",
    ),
  component: AboutPage,
});
