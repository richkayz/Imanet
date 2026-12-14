import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Contact Us in Kampala, Uganda",
      "Call or WhatsApp IMANET Concepts on +256 703 779 656, or email connect@imanetconcepts.com, for printing, signage, packaging and branding in Kampala, Uganda.",
      "/contact",
    ),
  component: ContactPage,
});
