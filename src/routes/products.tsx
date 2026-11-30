import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/site/catalogue";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/products")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Custom Packaging, Uniforms & Branded Merchandise",
      "Browse printed paper bags, custom boxes, restaurant menus, corporate uniforms, ceramic mugs and personalised gifts. Enquire with IMANET Concepts.",
      "/products",
    ),
  component: ProductsPage,
});
