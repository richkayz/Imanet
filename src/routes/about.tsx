import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Our Print Studio",
      "Meet IMANET Concepts, your Kampala printing and branding partner, and discover our quality commitment and considered production process.",
    ),
  component: AboutPage,
});
