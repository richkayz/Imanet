import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  Gauge,
  Headphones,
  Lightbulb,
  MessageCircle,
  Megaphone,
  Palette,
  PenTool,
  Sparkles,
  Trophy,
  Users,
  UtensilsCrossed,
  Hotel,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { products, heroPhoto, bambooPhoto, studio, whatsapp } from "@/lib/site-data";
import restaurantMenus from "@/assets/portfolio/restaurant-menus.asset.json";
import vehicle from "@/assets/portfolio/vehicle-branding.asset.json";
import wedding from "@/assets/portfolio/wedding-display.asset.json";
import brochure from "@/assets/portfolio/product-brochure.asset.json";
import retailBag from "@/assets/portfolio/retail-paper-bag.asset.json";
import tumbler from "@/assets/portfolio/branded-tumbler.asset.json";
import { ContactBand, ProductCard } from "./shared";

const stats = [
  { icon: Headphones, value: "24/7", label: "WhatsApp support" },
  { icon: Users, value: "500+", label: "Happy clients" },
  { icon: Trophy, value: "10+", label: "Years in business" },
];

const pillars = [
  { icon: Gauge, title: "Speed", text: "Realistic, reliable turnaround times so your print arrives when you need it." },
  { icon: BadgeCheck, title: "Quality", text: "Premium materials and careful finishing, at competitive and transparent prices." },
  { icon: Trophy, title: "Expertise", text: "An experienced Kampala team that knows print, packaging and branding inside out." },
  { icon: Lightbulb, title: "Innovative", text: "Modern equipment and fresh ideas for designs that help your brand stand out." },
];

const serviceTiles = [
  { name: "Commercial Printing", image: brochure.url },
  { name: "Custom Packaging", image: retailBag.url },
  { name: "Restaurant Menus", image: restaurantMenus.url },
  { name: "Signage & Banners", image: wedding.url },
  { name: "Vehicle Branding", image: vehicle.url },
  { name: "Promotional Merchandise", image: tumbler.url },
];

const audiences = [
  { icon: Hotel, title: "Hotels & Hospitality", text: "Room collateral, signage and guest amenities that feel premium." },
  { icon: UtensilsCrossed, title: "Restaurants & Cafés", text: "Menus, cups, bags and boxes that carry your brand to every table." },
  { icon: CalendarDays, title: "Events & Exhibitions", text: "Roll-ups, flags and displays that get you noticed on the day." },
  { icon: Building2, title: "Corporate & Enterprises", text: "Stationery, profiles and gifts that keep your brand consistent." },
];

const strengths = [
  "All printing jobs",
  "Fast turnaround",
  "Custom design support",
  "Competitive pricing",
  "High-quality finishing",
  "Low minimum orders",
];

const branding = [
  { icon: PenTool, title: "Logo Design Package", text: "A distinctive logo with variations ready for print and screen." },
  { icon: Megaphone, title: "Social Media Design", text: "On-brand artwork for your posts, adverts and campaigns." },
  { icon: Lightbulb, title: "Brand Consultancy", text: "Practical advice on how your brand should look and speak." },
  { icon: Palette, title: "Brand Identity Package", text: "Colours, type and stationery brought together as one system." },
];

const faqs = [
  { q: "How long does printing take?", a: "Most jobs are ready in 3 to 10 working days depending on the product, quantity and finish. Tell us your deadline and we will plan around it." },
  { q: "Do you help with design?", a: "Yes. Our team can design from scratch or refine your existing artwork so it prints perfectly." },
  { q: "Is there a minimum order?", a: "We keep minimums low so small businesses can order too. Minimums vary by product; ask us for a quote." },
  { q: "Do you deliver?", a: "We deliver across Kampala and can arrange delivery to other parts of Uganda." },
  { q: "How do I get a quote?", a: "Send us a message on WhatsApp or fill in the quote form with your product, quantity and deadline." },
];

function SectionHead({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "home-head home-head-center" : "home-head"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content fade-in">
            <div className="hero-kicker">Offset &amp; digital printing in Kampala</div>
            <h1>
              Printing &amp; Packaging That Strengthens <span>Your Brand</span>
            </h1>
            <p className="hero-description">
              TestName is Kampala’s printing and packaging partner, delivering offset printing,
              digital printing, custom packaging and corporate branding to businesses across Uganda.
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
            <p className="hero-proof">Free quotation • Design support • Delivery in Kampala</p>
            <div className="hero-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <s.icon />
                  <strong>{s.value}</strong>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={heroPhoto}
              alt="Branded paper bag, coffee cups, box and business cards in matching blue and violet"
              width={1024}
              height={1024}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-block">
          <img className="about-image" src={bambooPhoto} alt="Personalised Explore Uganda bamboo bottles printed by TestName" width={1024} height={1024} loading="lazy" />
          <div className="about-copy">
            <span className="eyebrow">YOUR TRUSTED PRINTING PRESS</span>
            <h2>A leading printing &amp; packaging partner in Kampala.</h2>
            <p>
              From business cards and brochures to custom boxes, paper bags and signage, we handle
              every job in-house with care, so your brand looks consistent everywhere it appears.
            </p>
            <div className="about-points">
              <span><Check />Free quotation</span>
              <span><Check />Design support</span>
              <span><Check />Quality guaranteed</span>
            </div>
            <Button asChild variant="outline">
              <Link to="/about">
                About TestName
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="THE TESTNAME DIFFERENCE" title="Why choose TestName for printing?" />
          <div className="pillar-grid">
            {pillars.map((p) => (
              <div key={p.title} className="pillar">
                <span className="soft-icon"><p.icon /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="WHAT WE DO" title="Our services" text="Everything your brand needs, printed and finished under one roof." />
          <div className="service-tiles">
            {serviceTiles.map((s) => (
              <Link to="/services" key={s.name} className="service-tile">
                <img src={s.image} alt={s.name} loading="lazy" />
                <span>
                  {s.name}
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="INDUSTRIES" title="Who we serve" />
          <div className="pillar-grid">
            {audiences.map((a) => (
              <div key={a.title} className="pillar">
                <span className="soft-icon"><a.icon /></span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">FEATURED PRODUCTS</span>
              <h2>Popular with our clients</h2>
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

      <section className="section section-soft">
        <div className="container about-block">
          <div className="about-copy">
            <span className="eyebrow">ABOUT US</span>
            <h2>Print done properly, from first proof to final finish.</h2>
            <p>
              We combine thoughtful design, quality materials and attention to detail to help
              Ugandan businesses stand out.
            </p>
            <ul className="strength-list">
              {strengths.map((s) => (
                <li key={s}><Check />{s}</li>
              ))}
            </ul>
          </div>
          <img className="about-image" src={studio} alt="Dimensional business signage made by TestName" width={1536} height={1024} loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="BRANDING" title="Boost your brand with our branding services" />
          <div className="pillar-grid">
            {branding.map((b) => (
              <div key={b.title} className="pillar">
                <span className="soft-icon"><b.icon /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Accordion type="single" collapsible className="faq-list">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="faq-note"><Sparkles /> Still have questions? Message us on WhatsApp.</p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
