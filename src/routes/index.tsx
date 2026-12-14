import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";
import { pageHead } from "@/lib/site-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Printing & Branding Company in Kampala, Uganda",
      "Fleet branding, 3D signage, custom packaging, banners, corporate uniforms, safetywear and branded gifts from IMANET Concepts in Kampala, Uganda. Get a free quote.",
      "/",
    ),
  component: HomePage,
});
