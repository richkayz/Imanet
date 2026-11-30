import { createFileRoute } from "@tanstack/react-router";
import { QuotePage } from "@/components/site/enquiry";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): { product?: string } =>
    typeof search["product"] === "string" ? { product: search["product"] } : {},
  head: () =>
    pageHead(
      "Request a Printing Quote",
      "Prepare a tailored printing enquiry with IMANET Concepts Kampala. Share your product, quantity, specifications and artwork preferences.",
    ),
  component: QuoteRoute,
});
function QuoteRoute() {
  const { product } = Route.useSearch();
  return <QuotePage initialProduct={product ?? ""} />;
}
