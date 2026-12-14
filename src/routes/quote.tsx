import { createFileRoute } from "@tanstack/react-router";
import { QuotePage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/quote")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { product?: string } =>
    typeof search["product"] === "string" ? { product: search["product"] } : {},
  head: () =>
    pageHead(
      "Get a Free Printing & Branding Quote in Uganda",
      "Request a free quotation in UGX for fleet branding, signage, packaging, banners, uniforms or branded merchandise from IMANET Concepts in Kampala.",
      "/quote",
    ),
  component: QuoteRoute,
});
function QuoteRoute() {
  const { product } = Route.useSearch();
  return <QuotePage initialProduct={product ?? ""} />;
}
