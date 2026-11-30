// Update this origin and public/robots.txt together when the final domain is connected.
export const SITE_ORIGIN = "https://www.prntx.xyz";
export const siteUrl = (path: string) => new URL(path, SITE_ORIGIN).href;

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_ORIGIN}/#business`,
  name: "IMANET Concepts",
  url: SITE_ORIGIN,
  telephone: "+256703779656",
  description: "Commercial printing, custom packaging, corporate branding, signage and branded merchandise.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
};