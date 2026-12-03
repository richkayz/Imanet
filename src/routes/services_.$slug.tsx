import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { DetailPage } from "@/components/site/detail";
import { serviceDetails, slugify } from "@/lib/details";
import { pageHead, serviceRedirects, services } from "@/lib/site-data";

export const Route = createFileRoute("/services_/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const moved = serviceRedirects[params.slug];
    if (moved) throw redirect({ to: "/services/$slug", params: { slug: moved }, statusCode: 301 });
    const service = services.find((s) => slugify(s.name) === params.slug);
    if (!service || !serviceDetails[service.name]) throw notFound();
    return { name: service.name };
  },
  head: ({ loaderData, params }) => {
    const copy = loaderData ? serviceDetails[loaderData.name] : undefined;
    if (!loaderData || !copy) return { meta: [{ title: "Service | IMANET Concepts" }, { name: "robots", content: "noindex" }] };
    return pageHead(loaderData.name, copy.intro, `/services/${params.slug}`);
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <section className="section"><div className="container"><h1>Service not found</h1><Link to="/services">View all services</Link></div></section>
  ),
  errorComponent: () => (
    <section className="section"><div className="container"><h1>Something went wrong</h1><Link to="/services">View all services</Link></div></section>
  ),
});

function ServiceDetail() {
  const { name } = Route.useLoaderData();
  const service = services.find((s) => s.name === name)!;
  const related = services
    .filter((s) => s.name !== name)
    .slice(0, 4)
    .map((s) => ({ name: s.name, slug: slugify(s.name), image: s.image }));
  return (
    <DetailPage key={name} kind="Services" name={name} image={service.image} imageAlt={service.imageAlt} copy={serviceDetails[name]!} related={related} sections={"sections" in service ? service.sections : undefined} />
  );
}
