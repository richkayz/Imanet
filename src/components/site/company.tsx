import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  HardHat,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  audienceSegments,
  differentiators,
  services,
  studio,
  whoWeAre,
} from "@/lib/site-data";
import { slugify } from "@/lib/details";
import { ContactBand, PageIntro } from "./shared";

const branding = [
  { title: "Logo Design", text: "A distinctive mark with variations ready for print and screen." },
  { title: "Brand Identity", text: "Colours, type and stationery brought together as one system." },
  { title: "Social Media Design", text: "On-brand artwork for posts, adverts and campaigns." },
  { title: "Brand Consultancy", text: "Practical advice on how your brand should look and speak." },
];

const differentiatorIcons = [Building2, HardHat, Target];

export function ServicesPage() {
  return (
    <>
      <PageIntro label="Services" title="Your vision. Our craft.">
        One trusted partner for everything your brand needs in print. From a single idea to a
        complete brand experience, let’s create something exceptional.
      </PageIntro>
      <section className="section">
        <div className="container service-grid">
          {services.map((service) => (
            <article key={service.name} className="service-card">
              {service.image && (
                <div className="service-work-photo">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                </div>
              )}
              <div className="shortcut-icon">
                <service.icon />
              </div>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <Button variant="link" className="h-auto p-0 text-xs" asChild>
                <Link to="/services/$slug" params={{ slug: slugify(service.name) }}>
                  Explore {service.name}
                  <ArrowRight />
                </Link>
              </Button>
            </article>
          ))}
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

      <ContactBand />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <PageIntro label="About us" title="We don’t just build your brand.">
        We dress it, wrap it, protect it, and power it. One powerhouse partner for your entire
        business presence, from start to finish.
      </PageIntro>
      <section className="section">
        <div className="container about-block">
          <img
            className="about-image"
            src={studio}
            alt="Dimensional business signage made by IMANET Concepts"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="about-copy">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>{whoWeAre.headline}</h2>
            {whoWeAre.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <div className="about-points">
              <span>
                <Check />
                Local understanding
              </span>
              <span>
                <Check />A personal approach
              </span>
            </div>
            <Button asChild variant="outline">
              <Link to="/contact">
                Let’s meet
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">WHY BUSINESSES CHOOSE US</span>
          <h2 className="section-title">Results over fluff.</h2>
          <div className="value-grid">
            {differentiators.map((value, i) => {
              const Icon = differentiatorIcons[i] ?? Building2;
              return (
                <div key={value.title}>
                  <Icon />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">WHO WE SERVE</span>
          <h2 className="section-title">
            From fast-growing startups to heavy-duty industry leaders.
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
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">FROM FIRST IDEA TO FINAL FINISH</span>
          <h2 className="section-title">A considered process. A better result.</h2>
          <div className="process-grid">
            {[
              {
                name: "Let’s talk",
                text: "We understand your ideas, goals, quantities and timelines.",
              },
              {
                name: "Make a plan",
                text: "Together, we choose materials, specifications and the right finish.",
              },
              {
                name: "Refine & produce",
                text: "Your artwork is reviewed before careful production and finishing.",
              },
              {
                name: "The final detail",
                text: "We check the result and arrange the next steps with you.",
              },
            ].map((step, i) => (
              <div key={step.name}>
                <div className="process-number">0{i + 1}</div>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
