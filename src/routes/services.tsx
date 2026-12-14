import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/company";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Printing, Branding & Signage Services in Uganda",
      "Fleet branding, 3D signage, packaging, banners, uniforms, large format printing, corporate gifts and safetywear in Kampala, Uganda, all from IMANET Concepts.",
      "/services",
    ),
  component: ServicesPage,
});
