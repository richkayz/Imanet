import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/site/catalogue";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/products")({
  head: () =>
    pageHead(
      "Print & Branding Catalogue",
      "Discover custom paper bags, business stationery, restaurant menus, packaging and branded gifts from IMANET Concepts.",
    ),
  component: ProductsPage,
});
