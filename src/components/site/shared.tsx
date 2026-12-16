import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight, Image, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/details";
import { portfolioProjects, products, whatsapp } from "@/lib/site-data";

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container fade-in">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight />
          <span>{label}</span>
        </div>
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
export function ContactBand({ showQuote = true }: { showQuote?: boolean }) {
  return (
    <section className="contact-band">
      <div className="container">
        <div>
          <span className="eyebrow">BIG IDEAS START WITH A CONVERSATION</span>
          <h2>
            Let’s bring your brand <em>to life.</em>
          </h2>
          <p>A simple question. A fresh idea. Your next great project.</p>
        </div>
        <div className="contact-band-actions">
          {showQuote && (
            <Button asChild size="lg" className="contact-band-quote">
              <Link to="/quote">
                Get a free quote
                <ArrowUpRight />
              </Link>
            </Button>
          )}
          <Button asChild variant="whatsapp" size="lg" className="contact-band-whatsapp">
            <a href={whatsapp()} target="_blank" rel="noreferrer">
              <MessageCircle />
              Talk on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="contact-band-call">
            <a href="tel:+256703779656">
              <Phone />
              Call +256 703 779 656
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function ProductCard({
  product,
  detailed = false,
}: {
  product: (typeof products)[number];
  detailed?: boolean;
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} width={1024} height={1024} loading="lazy" />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-body">
        <h3>
          <Link to="/products/$slug" params={{ slug: slugify(product.name) }} className="product-title-link">
            {product.name}
          </Link>
        </h3>
        <span className="product-detail">{product.detail}</span>
        {detailed && <p>{product.description}</p>}
        <div className="product-footer">
          <Button asChild variant="link" className="enquiry-link h-auto p-0">
            <Link to="/products/$slug" params={{ slug: slugify(product.name) }}>
              View details
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="whatsapp" size="icon" className="whatsapp-icon">
            <a
              href={whatsapp(
                `Hello IMANET Concepts, I’m interested in ${product.name}. Please share a quotation in UGX.`,
              )}
              target="_blank"
              rel="noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              title="Enquire on WhatsApp"
            >
              <MessageCircle />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
export function PhotoPlaceholder() {
  return (
    <div className="photo-placeholder">
      <Image />
      <span>Project photograph coming soon</span>
    </div>
  );
}
export function ProjectPhoto({ project }: { project: (typeof portfolioProjects)[number] }) {
  return (
    <div className="project-photo">
      <img
        src={project.image}
        alt={project.name}
        width={project.width}
        height={project.height}
        loading="lazy"
      />
    </div>
  );
}
