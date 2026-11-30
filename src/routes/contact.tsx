import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Our Kampala Team",
      "Start a conversation about your next printing or branding project with IMANET Concepts in Kampala, Uganda.",
    ),
  component: ContactPage,
});
