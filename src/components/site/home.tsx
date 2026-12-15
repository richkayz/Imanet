import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { products, slogan, workPhotos } from "@/lib/site-data";
import { slugify } from "@/lib/details";
import { ContactBand, ProductCard } from "./shared";

import wideFormatPrinter from "@/assets/portfolio/wide-format-banner-printer.jpeg";
import printRoom from "@/assets/portfolio/large-format-print-room.jpeg";
import packagingBag from "@/assets/portfolio/hima-cement-paper-bag.jpeg";
import uniforms from "@/assets/portfolio/branded-uniform-aprons.jpeg";
import signage from "@/assets/portfolio/Fabrications.jpeg";
import fabrication from "@/assets/portfolio/fabrication-workshop-sign.jpeg";
import fleetTeam from "@/assets/portfolio/fleet-branding-team.jpeg";
import luxuryBags from "@/assets/portfolio/kiden-luxury-wear-bags.jpeg";
import retailBags from "@/assets/portfolio/hayinza-estore-shopping-bags.jpeg";
import hairBags from "@/assets/portfolio/amg-luxury-hair-bags.jpeg";
import satinBags from "@/assets/portfolio/black-satin-drawstring-bags.jpeg";
import cyprusMedicalCenterSignage from "@/assets/portfolio/cyprus-medical-center-signage.png.asset.json";

const heroSlides = [
  {
    label: "Fleet branding",
    eyebrow: "Road / Team / Brand",
    title: "Make every journey become brand exposure.",
    note: "Fleet graphics turn vehicles and the people around them into a bold, consistent part of your business.",
    image: workPhotos.globalPaintsTruck,
    alt: "Global Paints branded delivery truck",
    slug: "fleet-branding",
  },
  {
    label: "Large-format printing",
    eyebrow: "Print / Install / Finish",
    title: "Make every surface impossible to miss.",
    note: "From one-off banners to high-impact event environments, we build colour, scale and finish as one.",
    image: wideFormatPrinter,
    alt: "Wide-format printer producing large branded banners",
    slug: "digital-and-large-format-printing",
  },
  {
    label: "Custom packaging",
    eyebrow: "Paper / Boxes / Retail",
    title: "Give the first touch of your brand a purpose.",
    note: "Distinctive bags and packaging turn every hand-over into a memorable brand moment.",
    image: packagingBag,
    alt: "Hima Cement branded paper shopping bag",
    slug: "packaging-solutions",
  },
  {
    label: "Team branding",
    eyebrow: "Wear / Work / Belong",
    title: "Turn the people behind the brand into the brand.",
    note: "Considered uniforms and workwear that give every team a sharper, more complete identity.",
    image: uniforms,
    alt: "Branded salon apron and uniform set",
    slug: "corporate-uniforms-and-workwear",
  },
];

const marqueeServices = [
  "Large-format printing",
  "Custom packaging",
  "Restaurant menus",
  "Signage & banners",
  "Vehicle branding",
  "Merchandise",
  "Corporate branding",
];

const capabilities = [
  {
    name: "Printing & production",
    text: "Backdrops, banners, stationery and full-colour large-format work.",
    image: printRoom,
    slug: "digital-and-large-format-printing",
  },
  {
    name: "Signage & fabrication",
    text: "Dimensional letters, illuminated signs and fabricated brand structures.",
    image: signage,
    slug: "banners-and-signages",
  },
  {
    name: "Fleet & vehicle branding",
    text: "Durable graphics that turn roads and work fleets into moving media.",
    image: fleetTeam,
    slug: "fleet-branding",
  },
  {
    name: "Uniforms & workwear",
    text: "Hospitality, corporate, industrial and promotional teamwear.",
    image: uniforms,
    slug: "corporate-uniforms-and-workwear",
  },
  {
    name: "Bags & packaging",
    text: "Retail, event, gift and custom merchandise packaging.",
    image: luxuryBags,
    slug: "packaging-solutions",
  },
];

const work = [
  { name: "Wide-format production", image: wideFormatPrinter, slug: "digital-and-large-format-printing", size: "wide" },
  { name: "Fabricated signage", image: fabrication, slug: "banners-and-signages", size: "tall" },
  { name: "Team apparel", image: uniforms, slug: "corporate-uniforms-and-workwear", size: "square" },
  { name: "Retail packaging", image: retailBags, slug: "packaging-solutions", size: "square" },
  { name: "Branded merchandise", image: hairBags, slug: "corporate-gifts-and-promotional-merchandise", size: "wide" },
  { name: "Premium gift bags", image: satinBags, slug: "packaging-solutions", size: "square" },
];

const faqs = [
  {
    q: "How quickly can a project be completed?",
    a: "Many jobs take 3 to 10 working days. Complex fabrication or large quantities may need longer, so tell us the deadline during your quote request.",
  },
  {
    q: "Can you prepare artwork from scratch?",
    a: "Yes. Our team can develop layout options or refine supplied artwork before production.",
  },
  {
    q: "Do you accept small orders?",
    a: "We support small and large projects. Minimum quantities depend on the product and finishing method.",
  },
  {
    q: "Can you deliver outside Kampala?",
    a: "Yes. Delivery can be arranged across Kampala and wider Uganda.",
  },
];

export function HomePage() {
  const [slide, setSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const slideRef = useRef(slide);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const current = slideRef.current;
      const next = (current + 1) % heroSlides.length;
      setPreviousSlide(current);
      slideRef.current = next;
      setSlide(next);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const nextSlide = (slide + 1) % heroSlides.length;
    const image = new Image();
    image.src = heroSlides[nextSlide]!.image;
  }, [slide]);

  const current = heroSlides[slide]!;
  const visibleSlides =
    previousSlide === slide ? [slide] : [previousSlide, slide];

  return (
    <>
      <section className="art-hero" aria-label="Featured work">
        <div className="art-hero-photo" aria-live="off">
          {visibleSlides.map((index) => {
            const item = heroSlides[index]!;
            return (
            <img
              key={item.slug}
              src={item.image}
              alt={index === slide ? item.alt : ""}
              aria-hidden={index !== slide}
              className={index === slide ? "is-active" : ""}
              fetchPriority={index === slide ? "high" : "low"}
              loading={index === slide ? "eager" : "lazy"}
              decoding="async"
            />
            );
          })}
          <span className="art-photo-rule" aria-hidden="true" />
        </div>

        <div className="art-hero-copy" aria-live="polite">
          <div className="art-slide-copy" key={current.slug}>
            <p className="art-kicker">
              {current.eyebrow}
            </p>
            <h1>{current.title}</h1>
            <p className="art-intro">{current.note}</p>
            <div className="art-hero-actions">
              <Link to="/quote" className="art-primary">
                <span>Start a project</span>
                <ArrowUpRight />
              </Link>
              <Link
                to="/services/$slug"
                params={{ slug: current.slug }}
                className="art-secondary"
              >
                <span>{current.label}</span>
                <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="art-slider-tools">
            <div className="art-dots" aria-label="Choose hero slide">
              {heroSlides.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  className={index === slide ? "is-active" : ""}
                  aria-current={index === slide}
                  aria-label={`Show ${item.label} slide`}
                  onClick={() => {
                    setPreviousSlide(slide);
                    slideRef.current = index;
                    setSlide(index);
                    setPlaying(false);
                  }}
                >
                  <span>0{index + 1}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="art-toggle"
              aria-label={playing ? "Pause hero slides" : "Play hero slides"}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
          </div>
        </div>

        <a className="art-scroll" href="#services" aria-label="Scroll to services">
          <ArrowDown />
          <span>Explore</span>
        </a>
      </section>

      <div className="art-service-marquee" role="region" aria-label="Services we offer">
        <div className="art-service-marquee-track">
          {[0, 1].map((copy) => (
            <div
              className="art-service-marquee-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {marqueeServices.map((service) => (
                <span className="art-service-marquee-item" key={service}>
                  {service}
                  <span className="art-service-marquee-star" aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="art-fleet-feature" aria-labelledby="fleet-feature-title">
        <div className="art-fleet-photo">
          <img
            src="/images/portfolio/confident-safety-team.webp"
            alt="Two branded safety-team members standing confidently together"
            loading="eager"
          />
          <span>Fleet / Safety / Workwear</span>
        </div>
        <div className="art-fleet-copy">
          <p>Fleet &amp; safety branding</p>
          <h2 id="fleet-feature-title">
            We Don’t Just Build Your Brand,
            <em> We Dress It, Wrap It, Protect It, and Power It.</em>
          </h2>
          <p className="art-fleet-description">
            We believe a great business should look as sharp on the highway as it does in the
            boardroom and run just as smoothly behind the scenes. Why juggle five different vendors
            when one powerhouse partner can handle your entire business presence from start to
            finish?
          </p>
          <Link to="/services/$slug" params={{ slug: "fleet-branding" }} className="art-fleet-link">
            Explore fleet branding
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <section className="art-manifest" aria-label="Studio statement">
        <div className="container">
          <p className="art-manifest-label">{slogan}</p>
          <p className="art-manifest-copy">
            We turn everyday surfaces into
            <em> unmistakable brand moments.</em>
          </p>
        </div>
      </section>

      <section className="art-signage-feature" aria-labelledby="signage-feature-title">
        <div className="container">
          <div className="art-signage-panel">
            <div className="art-signage-copy">
              <p>Illuminated signage &amp; 3D branding</p>
              <h2 id="signage-feature-title">
                Your brand,
                <em>brilliant after dark.</em>
              </h2>
              <p className="art-signage-description">
                From illuminated storefront lettering to freestanding signs, we create clear,
                confident signage that helps customers find you by day or night.
              </p>
              <Link
                to="/services/$slug"
                params={{ slug: "banners-and-signages" }}
                className="art-signage-link"
              >
                Explore signage &amp; branding
                <ArrowRight />
              </Link>
            </div>
            <figure className="art-signage-image">
              <img
                src={cyprusMedicalCenterSignage.url}
                alt="Illuminated Cyprus Medical Center storefront and freestanding sign"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section id="services" className="art-capabilities">
        <div className="container">
          <header className="art-section-header">
            <p>Capabilities</p>
            <h2>One studio.<br /><em>Every brand touchpoint.</em></h2>
            <Link to="/services">
              View all services
              <ArrowUpRight />
            </Link>
          </header>

          <div className="art-capability-list">
            {capabilities.map((item) => (
              <Link
                key={item.name}
                to="/services/$slug"
                params={{ slug: item.slug }}
                className="art-capability-row"
              >
                <div className="art-capability-media">
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="art-capability-arrow-wrap" aria-hidden="true">
                    <ArrowUpRight className="art-capability-arrow" />
                  </span>
                </div>
                <div className="art-capability-content">
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="art-work">
        <div className="container">
          <header className="art-section-header art-work-header">
            <p>Selected work</p>
            <h2>Built to be seen.<br /><em>Made to be remembered.</em></h2>
            <Link to="/portfolio">
              Open portfolio
              <ArrowUpRight />
            </Link>
          </header>

          <div className="art-work-grid">
            {work.map((item) => (
              <Link
                key={item.name}
                to="/services/$slug"
                params={{ slug: item.slug }}
                className={`art-work-card art-work-${item.size}`}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="art-work-name">
                  {item.name}
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="art-products">
        <div className="container">
          <header className="art-section-header">
            <p>Popular products</p>
            <h2>Small details.<br /><em>Big brand presence.</em></h2>
            <Link to="/products">
              Browse products
              <ArrowUpRight />
            </Link>
          </header>
        </div>
        <div className="art-product-rail">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      <section className="art-process">
        <div className="container">
          <header className="art-process-header">
            <p>The process</p>
            <h2>Clear thinking.<br /><em>Careful making.</em></h2>
          </header>
          <ol>
            {[
              ["Brief", "Tell us what you need, how much and by when."],
              ["Direction", "We recommend materials, finishes and production routes."],
              ["Production", "Your artwork moves through approval and careful making."],
              ["Delivery", "We complete final checks and arrange collection or delivery."],
            ].map(([title, text], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="art-faq">
        <div className="container art-faq-grid">
          <header>
            <p>05 / Before you ask</p>
            <h2>Useful answers,<br /><em>without the jargon.</em></h2>
          </header>
          <Accordion type="single" collapsible className="art-faq-list">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
