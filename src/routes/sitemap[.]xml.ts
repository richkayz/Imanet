import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { SITE_ORIGIN } from "@/lib/seo";
import { slugify } from "@/lib/details";
import { products, services } from "@/lib/site-data";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = [
          ...sitemapStaticPaths(router),
          ...services.map((s) => `/services/${slugify(s.name)}`),
          ...products.map((p) => `/products/${slugify(p.name)}`),
        ].map((path) => ({ path }));
        if (entries.length === 0) {
          return new Response("No public pages are included in the sitemap", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(SITE_ORIGIN, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});