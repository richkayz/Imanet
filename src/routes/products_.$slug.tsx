import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/site/detail";
import { productDetails, slugify } from "@/lib/details";
import { pageHead, products } from "@/lib/site-data";
import { breadcrumbSchema, productSearchTitle } from "@/lib/seo";

export const Route = createFileRoute("/products_/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const product = products.find((p) => slugify(p.name) === params.slug);
    if (!product || !productDetails[product.name]) throw notFound();
    return { name: product.name };
  },
  head: ({ loaderData, params }) => {
    const copy = loaderData ? productDetails[loaderData.name] : undefined;
    if (!loaderData || !copy) return { meta: [{ title: "Product | IMANET Concepts" }, { name: "robots", content: "noindex" }] };
    const path = `/products/${params.slug}`;
    return pageHead(productSearchTitle(loaderData.name), copy.intro, path, [
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: loaderData.name, path },
      ]),
    ]);
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <section className="section"><div className="container"><h1>Product not found</h1><Link to="/products">View all products</Link></div></section>
  ),
  errorComponent: () => (
    <section className="section"><div className="container"><h1>Something went wrong</h1><Link to="/products">View all products</Link></div></section>
  ),
});

function ProductDetail() {
  const { name } = Route.useLoaderData();
  const product = products.find((p) => p.name === name)!;
  const related = products
    .filter((p) => p.name !== name && p.category === product.category)
    .concat(products.filter((p) => p.name !== name && p.category !== product.category))
    .slice(0, 4)
    .map((p) => ({ name: p.name, slug: slugify(p.name), image: p.image }));
  return (
    <DetailPage key={name} kind="Products" name={name} image={product.image} imageAlt={product.name} copy={productDetails[name]!} related={related} />
  );
}
