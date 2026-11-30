import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";
import { pageHead } from "@/lib/site-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Premium Printing & Branding",
      "IMANET Concepts brings your brand to life with premium printing, custom packaging and corporate branding in Kampala, Uganda.",
    ),
  component: HomePage,
});
