import { createFileRoute } from "@tanstack/react-router";
import { QuotePage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/quote")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { product?: string } =>
    typeof search["product"] === "string" ? { product: search["product"] } : {},
  head: () =>
    pageHead(
      "Request a Printing & Branding Quote",
      "Request a tailored quotation for printing, packaging, signage, uniforms or branded merchandise. Share your requirements with IMANET Concepts.",
      "/quote",
    ),
  component: QuoteRoute,
});
function QuoteRoute() {
  const { product } = Route.useSearch();
  return <QuotePage initialProduct={product ?? ""} />;
}
