import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { pageHead } from "@/lib/site-data";

describe("Search discovery configuration", () => {
  it("Lists all seven public content pages without listing the sitemap itself", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual([
      "/", "/about", "/contact", "/portfolio", "/products", "/quote", "/services",
    ]);
  });
  it("Uses the selected public origin without manufacturing modification dates", () => {
    const xml = sitemapXML("https://example.org", [{ path: "/" }, { path: "/services" }]);
    expect(xml).toContain("<loc>https://example.org/services</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
  it("Gives each page a self-referencing canonical and Open Graph URL", () => {
    const head = pageHead("Printing Services", "Our printing services", "/services");
    expect(head.links).toEqual([{ rel: "canonical", href: "https://www.prntx.xyz/services" }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://www.prntx.xyz/services" });
  });
});