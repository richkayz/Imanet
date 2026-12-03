import { useState } from "react";
import {
  CheckCircle2,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Upload,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, whatsapp } from "@/lib/site-data";
import { ContactBand, PageIntro } from "./shared";

export function EnquiryForm({
  kind,
  initialProduct = "",
}: {
  kind: "quote" | "contact";
  initialProduct?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [filename, setFilename] = useState("");
  const [handover, setHandover] = useState("");
  const isQuote = kind === "quote";
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = isQuote
      ? `Hello IMANET Concepts, please quote in UGX.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nProduct: ${data.get("product")}\nQuantity: ${data.get("quantity")}\nSpecifications: ${data.get("specifications")}\nAdditional information: ${data.get("additional")}\n${filename ? `Artwork selected locally: ${filename}. I will attach it separately.` : ""}`
      : `Hello IMANET Concepts,\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nMessage: ${data.get("message")}`;
    setHandover(message);
    setSubmitted(true);
  }
  if (submitted)
    return (
      <div className="success-state" role="status">
        <CheckCircle2 />
        <h2>Your {isQuote ? "quote request" : "message"} is ready.</h2>
        <p>
          This is a frontend demonstration. Nothing has been sent or saved, and no artwork has been
          uploaded. You can continue on WhatsApp with the sample contact number.
        </p>
        <div className="success-actions">
          <Button asChild variant="whatsapp">
            <a href={whatsapp(handover)} target="_blank" rel="noreferrer">
              <MessageCircle />
              Continue on WhatsApp
            </a>
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setFilename("");
            }}
          >
            Start again
          </Button>
        </div>
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-row">
        <label className="field">
          Your name
          <input name="name" placeholder="e.g. Alex Kato" autoComplete="name" required />
        </label>
        <label className="field">
          Phone number
          <input name="phone" type="tel" placeholder="+256 …" autoComplete="tel" required />
        </label>
      </div>
      {isQuote ? (
        <>
          <div className="form-row">
            <label className="field">
              Product or service
              <select name="product" defaultValue={initialProduct} required>
                <option value="">Select a product or service</option>
                {initialProduct && !services.some((service) => service.name === initialProduct) && (
                  <option value={initialProduct}>{initialProduct}</option>
                )}
                {services.map((service) => (
                  <option key={service.name}>{service.name}</option>
                ))}
                <option>Other / I need advice</option>
              </select>
            </label>
            <label className="field">
              Quantity
              <input name="quantity" type="number" min="1" placeholder="e.g. 500" required />
            </label>
          </div>
          <label className="field">
            Specifications
            <textarea name="specifications" placeholder="Size, paper type, colours, finish…" />
          </label>
          <div className="field">
            Artwork
            <label className="upload-zone">
              <Upload />
              <span>{filename || "Choose artwork for your project"}</span>
              <small>PDF, AI, PNG or JPG · Local preview only</small>
              <input
                aria-label="Choose artwork"
                type="file"
                accept=".pdf,.ai,.png,.jpg,.jpeg"
                className="sr-only"
                onChange={(event) => setFilename(event.target.files?.[0]?.name ?? "")}
              />
            </label>
          </div>
          <label className="field">
            Additional information
            <textarea
              name="additional"
              placeholder="Tell us about your timeline or anything else we should know…"
            />
          </label>
        </>
      ) : (
        <>
          <label className="field">
            Email address
            <input name="email" type="email" autoComplete="email" placeholder="alex@example.com" />
          </label>
          <label className="field">
            Your message
            <textarea name="message" placeholder="What would you like to create?" required />
          </label>
        </>
      )}
      <Button type="submit" size="lg" className="self-start">
        {isQuote ? "Prepare quote request" : "Prepare message"}
        <Send />
      </Button>
      <p className="form-demo-note">
        Design demonstration only. No information is sent or stored. Contact details are sample
        details.
      </p>
    </form>
  );
}
export function QuotePage({ initialProduct = "" }: { initialProduct?: string }) {
  return (
    <>
      <PageIntro label="Request a quote" title="Your next great project starts here.">
        Tell us what you have in mind. From a small print run to a complete brand collection, we’ll
        help you find the perfect solution.
      </PageIntro>
      <section className="section">
        <div className="container form-layout">
          <EnquiryForm key={initialProduct} kind="quote" initialProduct={initialProduct} />
          <aside className="form-aside">
            <span className="eyebrow">LET’S MAKE IT HAPPEN</span>
            <h2>Not sure where to start?</h2>
            <p>
              No problem. Share your idea and we can help you choose the right materials, size and
              finish.
            </p>
            <ul>
              <li>
                <FileCheck2 />
                Tailored to your specifications
              </li>
              <li>
                <ShieldCheck />
                Quality materials and thoughtful finishing
              </li>
              <li>
                <Zap />
                Straightforward advice, no pressure
              </li>
            </ul>
            <p>All quotations are prepared in Ugandan Shillings (UGX).</p>
            <Button asChild variant="whatsapp">
              <a
                href={whatsapp("Hello IMANET Concepts, I would like help preparing a printing quote.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                Ask us on WhatsApp
              </a>
            </Button>
            <p className="form-demo-note mt-5">WhatsApp: +256 703 779 656</p>
          </aside>
        </div>
      </section>
      <ContactBand showQuote={false} />
    </>
  );
}
export function ContactPage() {
  return (
    <>
      <PageIntro label="Contact" title="A conversation worth starting.">
        Have an idea, a question or a project in mind? We’d love to hear from you.
      </PageIntro>
      <section className="section">
        <div className="container form-layout">
          <div>
            <span className="eyebrow">SAY HELLO</span>
            <h2 className="section-title mb-7">Let’s create something together.</h2>
            <EnquiryForm kind="contact" />
          </div>
          <aside>
            <span className="eyebrow">RIGHT HERE IN KAMPALA</span>
            <h2 className="section-title">Your local print partner.</h2>
            <div className="contact-details">
              <div className="contact-detail">
                <MapPin />
                <div>
                  <h3>Visit us</h3>
                  <p>Kampala, Uganda</p>
                </div>
              </div>
              <div className="contact-detail">
                <Phone />
                <div>
                  <h3>Call or WhatsApp</h3>
                  <a href="tel:+256703779656">+256 703 779 656</a>
                </div>
              </div>
              <div className="contact-detail">
                <Mail />
                <div>
                  <h3>Email us</h3>
                  <a href="mailto:connect@imanetconcepts.com">connect@imanetconcepts.com</a>
                </div>
              </div>
            </div>
            <Button asChild variant="whatsapp" className="mt-8">
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
            <p className="form-demo-note mt-4">
              Sample contact information for this design preview.
            </p>
            <div className="location-panel">
              <MapPin />
              <div>
                <h2>Kampala, Uganda</h2>
                <p>Our exact studio location is coming soon.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
