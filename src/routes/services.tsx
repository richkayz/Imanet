import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Printing & Branding Services",
      "Explore commercial printing, digital printing, branding, packaging, menus, signage and merchandise from IMANET Concepts Kampala.",
    ),
  component: ServicesPage,
});
