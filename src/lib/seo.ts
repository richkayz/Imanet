// Update this origin and public/robots.txt together whenever the public domain changes.
export const SITE_ORIGIN = "https://imanetconcepts.com";
export const siteUrl = (path: string) => new URL(path, SITE_ORIGIN).href;

const BUSINESS_ID = `${SITE_ORIGIN}/#business`;

// What people type into search for each service: the page keeps the owner's wording,
// the search title and description name the service and where it is offered.
export const serviceSearch: Record<string, { title: string; description: string }> = {
  "Printer Repair & Servicing": {
    title: "Printer Repair, Servicing, Cartridges & Inks in Kampala",
    description: "Printer repair and servicing in Kampala, Uganda. Ask IMANET Concepts about fault diagnosis, maintenance, toner cartridges and inks matched to your printer.",
  },
  "Fleet Branding": {
    title: "Fleet & Vehicle Branding in Kampala, Uganda",
    description:
      "Truck, van and car branding in Kampala, Uganda: full and partial vehicle wraps, fleet graphics and professional application by IMANET Concepts. Get a free quote.",
  },
  "Corporate Branding & 3D Signages": {
    title: "Corporate Branding & 3D Signage in Uganda",
    description:
      "3D letters, illuminated logos, reception signs and shopfront branding in Kampala, Uganda. Indoor and outdoor corporate branding by IMANET Concepts. Get a free quote.",
  },
  "Packaging Solutions": {
    title: "Custom Packaging & Printed Boxes in Uganda",
    description:
      "Custom packaging in Kampala, Uganda: food packaging, printed boxes, paper bags, non-woven bags, gift bags and Kwanjula packaging from IMANET Concepts. Get a free quote.",
  },
  "Banners & Signages": {
    title: "Banners & Signage Printing in Kampala, Uganda",
    description:
      "Shopfront signs, roll-up banners, flags, outdoor displays and window graphics made in Kampala, Uganda by IMANET Concepts. Request a free quotation.",
  },
  "Corporate Uniforms & Workwear": {
    title: "Corporate Uniforms & Workwear in Uganda",
    description:
      "Branded corporate uniforms, hospitality wear, coveralls and waistcoats for teams in Kampala and across Uganda, from IMANET Concepts. Get a free quote.",
  },
  "Digital & Large Format Printing": {
    title: "Digital & Large Format Printing in Kampala",
    description:
      "Large format printing in Kampala, Uganda: roll-up banners, billboards, backdrops, wall and window graphics with finishing and installation. Get a free quote.",
  },
  "Corporate Gifts & Promotional Merchandise": {
    title: "Corporate Gifts & Branded Merchandise in Uganda",
    description:
      "Branded mugs, bottles, pens, tumblers, caps and corporate gift sets in Kampala, Uganda. Promotional merchandise by IMANET Concepts. Get a free quote.",
  },
  Safetywear: {
    title: "Branded Safetywear & Reflective Vests in Uganda",
    description:
      "Reflective vests, high-visibility jackets, coveralls and helmets branded with your logo, supplied in Kampala, Uganda by IMANET Concepts. Get a free quote.",
  },
};

const titleCase = (text: string) => text.replace(/(^|[\s-])([a-z])/g, (_, gap: string, letter: string) => gap + letter.toUpperCase());

export const productSearchTitle = (name: string) => `${titleCase(name)} in Kampala, Uganda`;

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: siteUrl(item.path),
  })),
});

export const serviceSchema = (name: string, description: string, path: string, image?: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: siteUrl(path),
  ...(image ? { image: siteUrl(image) } : {}),
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "Country", name: "Uganda" },
});

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "IMANET Concepts",
  url: SITE_ORIGIN,
  logo: siteUrl("/images/brand/imanet-logo-clean.webp"),
  image: siteUrl("/images/portfolio/global-paints-truck.jpg"),
  telephone: "+256703779656",
  email: "connect@imanetconcepts.com",
  slogan: "High Impact Quality. Everyday Reliability. Highly Affordable",
  description:
    "Printing and branding company in Kampala, Uganda: fleet branding, corporate branding and 3D signage, custom packaging, banners, corporate uniforms, large format printing, promotional merchandise and safetywear.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  areaServed: { "@type": "Country", name: "Uganda" },
  knowsAbout: Object.keys(serviceSearch),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+256703779656",
    email: "connect@imanetconcepts.com",
    contactType: "sales",
    areaServed: "UG",
    availableLanguage: "English",
  },
};
