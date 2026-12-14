<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep page modules under `src/components/site` and route files thin; shared navigation and tools belong in the root shell for consistent transitions across all pages.
- Enquiries and the receptionist are frontend-only demonstrations with in-memory state; no submission, file upload or conversation may silently persist or call a service.
- Site imagery uses only the owner's real work photographs (Lovable asset pointers under src/assets/portfolio); no AI-generated images, because the owner wants realistic photos.
- Define shared visual styles and colour roles in `src/styles.css` and use Button variants for controls to keep the mobile and desktop presentation consistent.

- Keep the public origin in src/lib/seo.ts shared by canonical URLs, Open Graph URLs, business schema and the router-derived sitemap; update the robots.txt sitemap declaration with domain changes to avoid conflicting search identities.
- Every route must declare staticData.sitemap; derive public sitemap paths from the router and omit lastmod without authoritative page-specific dates.
- Preserve Google site-verification metadata in the root head so Search Console ownership remains verifiable after publishing.
- Brand colours: deep navy (`--ink`/`--navy`) replaces black, deeper royal navy (`--primary`, also held by legacy `--orange`) for accents with light blue inside dark areas, white/light-blue surfaces, and one `--gradient-brand` (deep navy→royal navy) shared by every filled Button variant including WhatsApp; owner-requested palette, overrides at the end of src/styles.css.
- Service and product detail pages live at /services/$slug and /products/$slug (non-nested `services_`/`products_` route files); long copy is in src/lib/details.ts keyed by item name, and the sitemap route appends their slugs because the router-derived list skips param routes.
- Services are the owner's eight final categories in site-data `services` order; renamed service slugs 301-redirect via `serviceRedirects` so old links keep working.
- Homepage hero uses separate copy and contain-fit photo columns with staggered layer entrances; its three-slide timer, dot/pause controls and reduced-motion opt-out stay together so text and original photos remain synchronized.
- Scope footer and ContactBand colour roles locally in the shared stylesheet so footer refinements do not recolour other page sections.
- Search titles and descriptions for service pages live in `serviceSearch` in src/lib/seo.ts keyed by service name; add an entry with every new service so its page targets the searched term rather than the on-page slogan.
