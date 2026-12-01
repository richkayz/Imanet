import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, studio } from "@/lib/site-data";
import { slugify } from "@/lib/details";
import { ContactBand, PageIntro } from "./shared";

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
      <ContactBand />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <PageIntro label="About us" title="Good people. Beautiful print.">
        We’re IMANET Concepts — your Kampala-based printing and branding partner. We care about your
        business, your ideas and every little detail.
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
            <span className="eyebrow">ROOTED IN KAMPALA</span>
            <h2>
              Built around your brand.
              <br />
              Finished with care.
            </h2>
            <p>
              Behind every business is a story worth telling. Our role is to help you tell yours
              through considered design, thoughtfully selected materials and beautifully produced
              print.
            </p>
            <p>
              Our team brings hands-on print and branding experience to projects of every size. We
              combine commercial and digital printing with packaging, large-format graphics and
              merchandise to keep your identity consistent.
            </p>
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
          <span className="eyebrow">WHAT MATTERS TO US</span>
          <h2 className="section-title">The details make the difference.</h2>
          <div className="value-grid">
            {[
              {
                icon: ShieldCheck,
                name: "A commitment to quality",
                text: "We consider the paper, the colour, the feel and the finish. Every choice is made to reflect your brand at its best.",
              },
              {
                icon: Palette,
                name: "The right capabilities",
                text: "From business stationery to retail packaging and visual displays, our production approach adapts to your project.",
              },
              {
                icon: HeartHandshake,
                name: "People-first partnerships",
                text: "We listen before we print. Honest advice and clear conversations help turn your ideas into something you’re proud of.",
              },
            ].map((value) => (
              <div key={value.name}>
                <value.icon />
                <h3>{value.name}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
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
