import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/site/catalogue";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/products")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Branded Products, Packaging & Uniforms in Uganda",
      "Branded paper bags, custom boxes, restaurant menus, business cards, uniforms, mugs and corporate gift sets made in Kampala, Uganda. Request a quote in UGX.",
      "/products",
    ),
  component: ProductsPage,
});
