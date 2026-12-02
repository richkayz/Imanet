import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Flag,
  Gift,
  Palette,
  MessageCircle,
  Pause,
  Play,
  Printer,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  audienceSegments,
  bambooPhoto,
  differentiators,
  products,
  slogan,
  statement,
  workPhotos,
  whatsapp,
} from "@/lib/site-data";
import restaurantMenus from "@/assets/portfolio/restaurant-menus.asset.json";
import menuShowcase from "@/assets/portfolio/menu-book-showcase.jpg.asset.json";
import statementPhoto from "@/assets/portfolio/tshirt-printing-studio.png.asset.json";
import tumbler from "@/assets/portfolio/branded-tumbler.asset.json";
import heroTruck from "@/assets/portfolio/truck-branding-hero.png.asset.json";
import heroTruckMobile from "@/assets/portfolio/truck-branding-hero-mobile.png.asset.json";
import heroTruckPhone from "@/assets/portfolio/truck-branding-hero-phone.png.asset.json";
import { ContactBand, ProductCard } from "./shared";

const stats = [
  { value: "24/7", label: "WhatsApp support" },
  { value: "500+", label: "Happy clients" },
  { value: "9+", label: "Years in business" },
];

const ribbon = [
  "Corporate branding",
  "Large format printing",
  "Custom packaging",
  "Restaurant menus",
  "Signage & banners",
  "Vehicle branding",
  "Merchandise",
];

const shortcuts = [
  { icon: Palette, label: "Branding" },
  { icon: Printer, label: "Printing" },
  { icon: Boxes, label: "Packaging" },
  { icon: BookOpen, label: "Menus" },
  { icon: Flag, label: "Signage" },
  { icon: Truck, label: "Vehicles" },
  { icon: Gift, label: "Gifts" },
];

const services = [
  { name: "Corporate Branding", text: "One consistent identity across your stationery, uniforms, vehicles, merchandise and spaces.", image: workPhotos.stationerySuite },
  { name: "Large Format Printing", text: "Roll-ups, billboards, backdrops and wall graphics printed big, bold and sharp.", image: workPhotos.largeFormatPrinter },
  { name: "Custom Packaging", text: "Paper bags, boxes and cups that make every hand-over part of your brand story.", image: workPhotos.boxPyramid },
  { name: "Restaurant Menus", text: "Menus designed to be held, read and remembered, in durable finishes.", image: restaurantMenus.url },
  { name: "Signage & Banners", text: "Flags, shopfront signs and lettering that get you noticed from afar.", image: workPhotos.bannersFlagsLineup },
  { name: "Vehicle Branding", text: "Large-format graphics that turn every journey into a moving advert.", image: workPhotos.tunafesTruck },
  { name: "Promotional Merchandise", text: "Tumblers, pens and gifts that keep your brand in everyday use.", image: workPhotos.whiteGiftBags },
  { name: "Corporate Uniforms", text: "Hospitality uniforms and workwear that bring your team’s identity together.", image: workPhotos.hospitalityUniforms },
];

const branding = [
  { title: "Logo Design", text: "A distinctive mark with variations ready for print and screen." },
  { title: "Brand Identity", text: "Colours, type and stationery brought together as one system." },
  { title: "Social Media Design", text: "On-brand artwork for posts, adverts and campaigns." },
  { title: "Brand Consultancy", text: "Practical advice on how your brand should look and speak." },
];

const faqs = [
  { q: "How long does printing take?", a: "Most jobs are ready in 3 to 10 working days depending on the product, quantity and finish. Tell us your deadline and we will plan around it." },
  { q: "Do you help with design?", a: "Yes. Our team can design from scratch or refine your existing artwork so it prints perfectly." },
  { q: "Is there a minimum order?", a: "We keep minimums low so small businesses can order too. Minimums vary by product; ask us for a quote." },
  { q: "Do you deliver?", a: "We deliver across Kampala and can arrange delivery to other parts of Uganda." },
  { q: "How do I get a quote?", a: "Send us a message on WhatsApp or fill in the quote form with your product, quantity and deadline." },
];

const showcase = [
  { name: "Elgon Bottling truck branding", image: workPhotos.elgonWaterTruck, className: "mosaic-wide" },
  { name: "On the go retail display", image: workPhotos.onTheGoWallDisplay, className: "mosaic-tall" },
  { name: "Astela neon sign", image: workPhotos.astelaNeon, className: "" },
  { name: "Tunafes advertising truck", image: workPhotos.tunafesTruck, className: "" },
  { name: "Splash Kachupa event tent", image: workPhotos.brandedEventTent, className: "mosaic-wide" },
  { name: "Premium takeaway packaging", image: workPhotos.takeawayPackaging, className: "" },
  { name: "Tile adhesive shop display", image: workPhotos.tileAdhesiveDisplay, className: "mosaic-tall" },
  { name: "Hospitality uniforms", image: workPhotos.hospitalityUniforms, className: "mosaic-wide" },
  { name: "Corporate waistcoats", image: workPhotos.corporateWaistcoats, className: "mosaic-tall" },
  { name: "FAMO Engineering safety gear", image: workPhotos.famoSafetyGear, className: "" },
  { name: "Branded safety gear", image: workPhotos.uipeSafetyGear, className: "" },
  { name: "Kwanjula gift packaging", image: workPhotos.kwanjulaPackaging, className: "mosaic-wide" },
  { name: "Beblu pizza boxes", image: workPhotos.pizzaBoxBranding, className: "" },
  { name: "Corporate merchandise", image: workPhotos.corporateMerchandise, className: "" },
];

export function HomePage() {
  const [ribbonPlaying, setRibbonPlaying] = useState(false);
  useEffect(() => {
    setRibbonPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <>
      <section className="ed-hero">
        <div className="ed-hero-bg">
          <picture>
            <source media="(max-width: 640px)" srcSet={heroTruckPhone.url} />
            <source media="(max-width: 900px)" srcSet={heroTruckMobile.url} />
            <img
              src={heroTruck.url}
              alt="An IMANET Concepts installer applying a full branded wrap to the side of a delivery truck"
              width={1774}
              height={887}
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="ed-hero-scrim" aria-hidden="true" />
        <div className="container ed-hero-grid">
          <div className="ed-hero-copy fade-in">
            <span className="ed-kicker ed-kicker-slogan">
              <span className="ed-dot" /> {slogan}
            </span>
            <h1>
              We make
              <br />
              your brand
              <br />
              <em>impossible to ignore.</em>
            </h1>
            <p>
              Give your business unmatched visibility everywhere, with bold corporate branding and
              high-impact truck graphics, backed by custom packaging, promotional materials,
              corporate uniforms and branded safety wear. Whether on the road, on the shelf or on
              the job, let your brand do the talking.
            </p>
            <div className="ed-hero-actions">
              <Link to="/quote" className="quote-cta">
                <span>Request a quotation</span>
                <span className="quote-cta-icon">
                  <ArrowUpRight />
                </span>
              </Link>
              <Button asChild variant="light" size="lg">
                <a href={whatsapp()} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  WhatsApp us
                </a>
              </Button>
            </div>
            <dl className="ed-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="ed-badge">
          <strong>Free</strong>
          <span>quotation &amp; design support</span>
        </div>
        <a href="#services" className="ed-scroll" aria-label="Scroll to services">
          <ArrowDown />
        </a>
      </section>

      <div className="ed-ribbon" aria-label="Our services">
        <div className={`ed-ribbon-track${ribbonPlaying ? "" : " is-paused"}`}>
          {[0, 1].map((copy) => (
            <div className="ed-ribbon-group" key={copy} aria-hidden={copy === 1}>
              {ribbon.map((r) => (
                <span key={r}>
                  {r}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="ed-ribbon-toggle"
          onClick={() => setRibbonPlaying((p) => !p)}
          aria-label={ribbonPlaying ? "Pause scrolling services" : "Play scrolling services"}
        >
          {ribbonPlaying ? <Pause /> : <Play />}
        </button>
      </div>

      <section className="ed-statement">
        <div className="container ed-statement-inner">
          <h2 className="ed-statement-head">{statement.headline}</h2>
          <div className="ed-statement-side">
            <p className="ed-statement-body">{statement.body}</p>
            <figure className="ed-statement-photo">
              <img
                src={statementPhoto.url}
                alt="T-shirt printing in the IMANET Concepts studio"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="app-shortcuts container" aria-label="Service shortcuts">
        {shortcuts.map((s) => (
          <Link key={s.label} to="/services" className="app-shortcut">
            <span>
              <s.icon />
            </span>
            {s.label}
          </Link>
        ))}
      </section>

      <section id="services" className="ed-section">
        <div className="container">
          <div className="ed-head">
            <span className="eyebrow home-heading">What we do</span>
            <h2>
              Everything your brand needs,
              <em> printed under one roof.</em>
            </h2>
          </div>
        </div>

        <div className="ed-showcase">
          <div className="container ed-showcase-inner">
            <div className="ed-showcase-copy">
              <span className="eyebrow">Bound menu books</span>
              <h3>
                Menus people <em>want to hold.</em>
              </h3>
              <p>
                Hard-cover books, gold-trimmed corners and full-colour food photography — printed so
                the first page a guest opens already feels worth ordering from.
              </p>
              <Button asChild variant="default">
                <Link to="/products/$slug" params={{ slug: "restaurant-menus" }}>
                  Explore menu printing
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <figure className="ed-showcase-frame">
              <img
                src={menuShowcase.url}
                alt="An open restaurant menu book with gold corners and full-colour food photography, resting on a stack of bound menus"
                width={720}
                height={882}
                loading="lazy"
              />
            </figure>
          </div>
        </div>

        <div className="container">
          <ol className="numbered-services">
            {services.map((s, i) => (
              <li key={s.name}>
                <Link to="/services" className="numbered-row numbered-row-with-photo">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="numbered-title">{s.name}</span>
                  <span className="numbered-text">{s.text}</span>
                  <img src={s.image} alt={s.name} loading="lazy" />
                  <ArrowUpRight className="numbered-arrow" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bleed">
        <img src={workPhotos.globalPaintsTruck} alt="Global Paints truck branded by IMANET Concepts" loading="lazy" />
        <div className="bleed-copy container">
          <span className="eyebrow">Vehicle branding</span>
          <h2>
            Your brand,
            <br />
            <em>on the move.</em>
          </h2>
          <Button asChild variant="light">
            <Link to="/portfolio">
              See the work
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="ed-section ed-paper">
        <div className="container">
          <div className="rail-head">
            <div className="ed-head">
              <span className="eyebrow home-heading">Popular products</span>
              <h2>
                Made to make <em>an impression.</em>
              </h2>
            </div>
            <Link to="/products" className="text-link">
              View all products
              <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="product-rail">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      <section className="ed-section">
        <div className="container split-editorial">
          <div className="overlap-stack">
            <img className="overlap-back" src={bambooPhoto} alt="Personalised bamboo bottles printed by IMANET Concepts" loading="lazy" />
            <img className="overlap-front" src={tumbler.url} alt="A blue branded insulated tumbler" loading="lazy" />
            <span className="overlap-tag">Real work · Kampala</span>
          </div>
          <div>
            <span className="eyebrow home-heading">The IMANET Concepts difference</span>
            <h2 className="ed-title">
              Why businesses <em>choose us.</em>
            </h2>
            <div className="pillar-list stacked">
              {differentiators.map((p, i) => (
                <div key={p.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="outline">
              <Link to="/about">
                About IMANET Concepts
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="ed-section ed-navy">
        <div className="container">
          <div className="rail-head">
            <div className="ed-head">
              <span className="eyebrow home-heading">Selected work</span>
              <h2>
                The print is <em>the proof.</em>
              </h2>
            </div>
            <Link to="/portfolio" className="text-link">
              Full portfolio
              <ArrowRight />
            </Link>
          </div>
          <div className="mosaic">
            {showcase.map((s) => (
              <Link key={s.name} to="/products" className={`mosaic-item work-mosaic-item ${s.className}`}>
                <img src={s.image} alt={s.name} loading="lazy" />
                <span>{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container">
          <span className="eyebrow home-heading">Who we serve</span>
          <h2 className="ed-title serve-title">
            From fast-growing startups to heavy-duty industry leaders —{" "}
            <em>if you’re building something real, we’re built for you.</em>
          </h2>
          <ul className="type-list compact">
            {audienceSegments.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ed-section ed-paper">
        <div className="container branding-split">
          <div>
            <span className="eyebrow home-heading">Branding</span>
            <h2 className="ed-title">
              Boost your brand with <em>thoughtful design.</em>
            </h2>
            <p className="ed-lead">
              Before anything is printed, it has to look right. Our designers shape identities that
              work on paper, packaging and screen.
            </p>
          </div>
          <div className="branding-grid">
            {branding.map((b) => (
              <div key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-section">
        <div className="container faq-split">
          <div>
            <span className="eyebrow home-heading">FAQ</span>
            <h2 className="ed-title">
              Good <em>questions.</em>
            </h2>
            <p className="ed-lead">Still curious? Message us on WhatsApp any time.</p>
          </div>
          <Accordion type="single" collapsible className="faq-list">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
