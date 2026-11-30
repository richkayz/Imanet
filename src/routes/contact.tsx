import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Contact IMANET Concepts",
      "Discuss your next print, packaging or branding project with IMANET Concepts. Call or WhatsApp +256 703 779 656, or prepare an enquiry online.",
      "/contact",
    ),
  component: ContactPage,
});
