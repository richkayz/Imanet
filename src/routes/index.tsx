import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";
import { pageHead } from "@/lib/site-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Commercial Printing, Packaging & Branding",
      "Standout commercial printing, custom packaging, corporate uniforms and branding from IMANET Concepts. Explore our work and request a tailored quotation.",
      "/",
    ),
  component: HomePage,
});
