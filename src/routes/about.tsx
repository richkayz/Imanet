import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "About Our Printing & Branding Studio",
      "Meet IMANET Concepts and discover our approach to commercial printing, custom packaging and corporate branding, from artwork to the final finish.",
      "/about",
    ),
  component: AboutPage,
});
