import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DetailCopy } from "@/lib/details";
import { whatsapp } from "@/lib/site-data";

type Related = { name: string; slug: string; image?: string | undefined };

export function DetailPage({
  kind,
  name,
  image,
  imageAlt,
  copy,
  related,
  sections,
}: {
  kind: "Services" | "Products";
  name: string;
  image?: string | undefined;
  imageAlt?: string | undefined;
  copy: DetailCopy;
  related: Related[];
  sections?: { title: string; text: string; image: string; alt: string }[] | undefined;
}) {
  const parent = kind === "Services" ? "/services" : "/products";
  const message = `Hello IMANET Concepts, I’d like a quotation for ${name}.`;
  return (
    <>
      <section className="detail-hero">
        <div className="container detail-hero-grid">
          <div className="fade-in">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight />
              <Link to={parent}>{kind}</Link>
              <ChevronRight />
              <span>{name}</span>
            </div>
            <span className="eyebrow">{name}</span>
            <h1>{copy.headline}</h1>
            <p>{copy.intro}</p>
            <div className="detail-hero-actions">
              <Button asChild size="lg">
                <Link to="/quote" search={{ product: name }}>
                  Get a free quote <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a href={whatsapp(message)} target="_blank" rel="noreferrer">
                  <MessageCircle /> WhatsApp us
                </a>
              </Button>
            </div>
          </div>
          {image && (
            <div className="detail-hero-image">
              <img src={image} alt={imageAlt ?? name} fetchPriority="high" />
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container detail-story">
          <div>
            <span className="eyebrow">WHY IT MATTERS</span>
            <h2>{copy.storyHeading ?? "Crafted to make your brand stand out."}</h2>
          </div>
          <div className="detail-story-copy">
            {copy.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {sections && sections.length > 0 && (
        <section className="section">
          <div className="container">
            <span className="eyebrow">EXPLORE THE RANGE</span>
            <h2 className="detail-h2">Every kind of {name.toLowerCase()}.</h2>
            <div className="detail-sections">
              {sections.map((sec) => (
                <article key={sec.title}>
                  <img src={sec.image} alt={sec.alt} loading="lazy" />
                  <h3>{sec.title}</h3>
                  <p>{sec.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section detail-soft">
        <div className="container">
          <span className="eyebrow">WHAT YOU GET</span>
          <h2 className="detail-h2">{copy.featuresHeading ?? "Everything included, finished with care."}</h2>
          <div className="detail-features">
            {copy.features.map((f, i) => (
              <article key={f.title}>
                <span className="detail-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-two">
          <div>
            <span className="eyebrow">PERFECT FOR</span>
            <h2 className="detail-h2">Who we make this for.</h2>
            <ul className="detail-tags">
              {copy.idealFor.map((t) => (
                <li key={t}>
                  <Check /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">HOW IT WORKS</span>
            <h2 className="detail-h2">{copy.processHeading ?? "From idea to finished piece."}</h2>
            <ol className="detail-steps">
              {copy.process.map((s) => (
                <li key={s.slice(0, 20)}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section detail-soft">
        <div className="container detail-faq">
          <span className="eyebrow">QUESTIONS</span>
          <h2 className="detail-h2">Good to know.</h2>
          {copy.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container detail-cta">
          <div>
            <span className="eyebrow">READY WHEN YOU ARE</span>
            <h2>{copy.ctaHeading ?? `Let’s create your ${name.toLowerCase()}.`}</h2>
            <p>{copy.ctaText ?? "Tell us what you need and we’ll send a free, no-obligation quotation in UGX — with design support included."}</p>
          </div>
          <div className="contact-band-actions">
            <Button asChild size="lg" className="detail-cta-primary">
              <Link to="/quote" search={{ product: name }}>
                Request a quote <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a href={whatsapp(message)} target="_blank" rel="noreferrer">
                <MessageCircle /> Talk on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+256703779656">
                <Phone /> Call +256 703 779 656
              </a>
            </Button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section detail-soft">
          <div className="container">
            <span className="eyebrow">EXPLORE MORE</span>
            <h2 className="detail-h2">You might also need.</h2>
            <div className="detail-related">
              {related.map((r) =>
                kind === "Services" ? (
                  <Link key={r.slug} to="/services/$slug" params={{ slug: r.slug }}>
                    {r.image && <img src={r.image} alt="" loading="lazy" />}
                    <span>{r.name} <ArrowRight /></span>
                  </Link>
                ) : (
                  <Link key={r.slug} to="/products/$slug" params={{ slug: r.slug }}>
                    {r.image && <img src={r.image} alt="" loading="lazy" />}
                    <span>{r.name} <ArrowRight /></span>
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
