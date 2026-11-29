import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock3,
  Handshake,
  MessageCircle,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPackaging from "@/assets/hero-packaging.png";
import { products, portfolioProjects, services, studio, whatsapp } from "@/lib/site-data";
import { ContactBand, ProjectPhoto, ProductCard } from "./shared";

export function HomePage() {
  const shortcuts = [
    services[0],
    services[2],
    services[3],
    services[4],
    services[7],
    services[9],
  ].filter((item) => item !== undefined);
  return (
    <>
      <section className="hero">
        <span className="hero-orb hero-orb-a" aria-hidden="true" />
        <span className="hero-orb hero-orb-b" aria-hidden="true" />
        <span className="hero-orb hero-orb-c" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-content fade-in">
            <div className="hero-kicker">Your printing partner in Kampala</div>
            <h1>
              Premium Printing &amp; Branding That Strengthens <span>Your Brand</span>
            </h1>
            <p className="hero-description">
              From the first business card to the complete brand experience, TestName delivers
              offset and digital printing, custom packaging and corporate branding to businesses
              across Uganda.
            </p>
            <div className="hero-actions">
              <Button asChild variant="hero" size="lg">
                <Link to="/products">
                  Explore more
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a href={whatsapp()} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  WhatsApp now
                </a>
              </Button>
            </div>
            <p className="hero-proof">Free quotation • Fast turnaround • Quality guaranteed</p>
          </div>
          <div className="hero-visual">
            <img
              src={heroPackaging}
              alt="Illustrative branded paper bag, cups, takeaway box and business cards"
              width={1024}
              height={1024}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
      <div className="trust-bar">
        <div className="container trust-inner">
          {[
            { icon: Clock3, title: "Fast", text: "Turnaround you can plan around" },
            { icon: BadgeCheck, title: "Premium", text: "Quality in every detail" },
            { icon: Truck, title: "Reliable", text: "Delivery across Kampala" },
            { icon: Handshake, title: "Personal", text: "A partner from idea to finish" },
          ].map((item) => (
            <div className="trust-item" key={item.title}>
              <span className="trust-icon">
                <item.icon />
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">ONE PARTNER. ENDLESS POSSIBILITIES.</span>
              <h2>What can we create for you?</h2>
            </div>
            <Link to="/services" className="text-link">
              All services
              <ArrowRight />
            </Link>
          </div>
          <div className="shortcuts">
            {shortcuts.map((service) => (
              <Link to="/services" key={service.name} className="shortcut">
                <div className="shortcut-icon">
                  <service.icon />
                </div>
                <strong>{service.name}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">THOUGHTFULLY MADE. BEAUTIFULLY FINISHED.</span>
              <h2>Everyday essentials. Elevated.</h2>
              <p>Discover a few favourites from our print and branding collection.</p>
            </div>
            <Link to="/products" className="text-link">
              View all products
              <ArrowRight />
            </Link>
          </div>
          <div className="products-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">IDEAS INTO IMPACT</span>
              <h2>A closer look at our work.</h2>
            </div>
            <Link to="/portfolio" className="text-link">
              Our portfolio
              <ArrowRight />
            </Link>
          </div>
          <div className="portfolio-grid">
            {[portfolioProjects[0], portfolioProjects[2]]
              .filter((project) => project !== undefined)
              .map((project) => (
                <Link to="/portfolio" className="portfolio-item" key={project.name}>
                  <ProjectPhoto project={project} />
                  <div className="portfolio-caption">
                    <div>
                      <small>{project.category}</small>
                      <h3>{project.name}</h3>
                    </div>
                    <ArrowUpRight className="size-5" />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container about-block">
          <img
            className="about-image"
            src={studio}
            alt="Illustrative collection of premium printing and packaging finishes"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="about-copy">
            <span className="eyebrow">KAMPALA ROOTS. EXCEPTIONAL STANDARDS.</span>
            <h2>
              More than ink on paper.
              <br />A partner in your growth.
            </h2>
            <p>
              At TestName, we believe a great brand deserves a great finish. We combine thoughtful
              design, quality materials and attention to detail to help businesses stand out.
            </p>
            <p>
              Whether you’re starting something new or taking your business further, we’re here to
              make your next impression your best one.
            </p>
            <div className="about-points">
              <span>
                <Check />
                Personal attention
              </span>
              <span>
                <Check />
                Quality craftsmanship
              </span>
            </div>
            <Button asChild variant="outline">
              <Link to="/about">
                Meet TestName
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">THE TESTNAME DIFFERENCE</span>
          <h2 className="section-title">
            Why choose <span className="text-gradient">TestName</span>?
          </h2>
          <div className="value-grid">
            {[
              {
                icon: ShieldCheck,
                title: "Quality you can feel",
                text: "From paper selection to the final finish, we care about the details that make your brand look and feel exceptional.",
              },
              {
                icon: Clock3,
                title: "Care from start to finish",
                text: "Clear communication, considered production and a team that treats your project with the attention it deserves.",
              },
              {
                icon: MessageCircle,
                title: "A real conversation",
                text: "No complicated process. Just friendly, practical advice and the right printing solution for your business.",
              },
            ].map((item) => (
              <div key={item.title}>
                <item.icon />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">A GOOD IMPRESSION GOES A LONG WAY</span>
              <h2>What our clients could say.</h2>
              <p>Illustrative testimonials for this design preview.</p>
            </div>
          </div>
          <div className="testimonial-grid">
            {[
              {
                quote:
                  "The attention to detail made all the difference. Our packaging finally feels like our brand.",
                initials: "AN",
                name: "Amina N.",
                role: "Retail business owner",
              },
              {
                quote:
                  "From the menus to the finishing, everything felt considered. A lovely experience from start to finish.",
                initials: "DK",
                name: "Daniel K.",
                role: "Restaurant manager",
              },
              {
                quote:
                  "A team that listens, understands the brief and brings it to life. We love our new stationery.",
                initials: "SN",
                name: "Sarah N.",
                role: "Marketing lead",
              },
            ].map((item) => (
              <article key={item.name} className="testimonial">
                <div className="stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <blockquote>“{item.quote}”</blockquote>
                <div className="testimonial-person">
                  <span className="testimonial-avatar">{item.initials}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.role}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
