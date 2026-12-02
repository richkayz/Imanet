import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, MessageCircle, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsapp } from "@/lib/site-data";

type Message = { role: "assistant" | "user"; text: string };
type Topic = { label: string; reply: string; next: string[]; link?: { to: string; label: string } };

const greeting =
  "Hello! I’m the Imanet Assistant. Pick a topic below and I’ll point you in the right direction.";

const topics: Record<string, Topic> = {
  Services: {
    label: "Services",
    reply:
      "We offer corporate branding, large format printing, custom packaging, restaurant menus, signage & banners, vehicle branding, promotional merchandise and corporate uniforms. Which one interests you?",
    next: ["Corporate branding", "Vehicle branding", "Packaging", "Signage & banners"],
    link: { to: "/services", label: "See all services" },
  },
  Products: {
    label: "Products",
    reply:
      "Popular products include branded paper bags, business cards & stationery, restaurant menus, custom boxes, corporate gift sets and labels & stickers.",
    next: ["Get a quote", "Delivery", "Talk to our team"],
    link: { to: "/products", label: "Browse products" },
  },
  "Corporate branding": {
    label: "Corporate branding",
    reply:
      "We build one consistent identity across your stationery, uniforms, vehicles, merchandise and spaces — designed and produced under one roof.",
    next: ["Get a quote", "Design help", "Talk to our team"],
  },
  "Vehicle branding": {
    label: "Vehicle branding",
    reply:
      "From single vans to whole fleets, we design and install bold, durable graphics that turn every journey into a moving advert.",
    next: ["Get a quote", "Turnaround time", "Talk to our team"],
  },
  Packaging: {
    label: "Packaging",
    reply:
      "Paper bags, boxes, cups, takeaway sets and gift packaging — printed with your brand so every hand-over tells your story.",
    next: ["Get a quote", "Minimum order", "Talk to our team"],
  },
  "Signage & banners": {
    label: "Signage & banners",
    reply:
      "Shopfront signs, roll-ups, flags, pop-up displays and lettering that get you noticed from afar.",
    next: ["Get a quote", "Turnaround time", "Talk to our team"],
  },
  "Get a quote": {
    label: "Get a quote",
    reply:
      "Quotations are free. Share the product, quantity, size and deadline on our quote form, and our team will prepare pricing in UGX.",
    next: ["Design help", "Talk to our team"],
    link: { to: "/quote", label: "Open the quote form" },
  },
  "Turnaround time": {
    label: "Turnaround time",
    reply:
      "Most jobs are ready in 3 to 10 working days depending on the product, quantity and finish. Tell us your deadline and we’ll plan around it.",
    next: ["Get a quote", "Talk to our team"],
  },
  "Minimum order": {
    label: "Minimum order",
    reply: "We keep minimums low so small businesses can order too. Minimums vary by product.",
    next: ["Get a quote", "Talk to our team"],
  },
  "Design help": {
    label: "Design help",
    reply:
      "Yes — our designers can create artwork from scratch or refine your existing files so they print perfectly.",
    next: ["Get a quote", "Talk to our team"],
  },
  Delivery: {
    label: "Delivery",
    reply: "We deliver across Kampala and can arrange delivery to other parts of Uganda.",
    next: ["Get a quote", "Talk to our team"],
  },
  "Talk to our team": {
    label: "Talk to our team",
    reply:
      "Our team is one tap away on WhatsApp or by phone on +256 703 779 656. Use the green button below to continue there.",
    next: ["Services", "Products"],
  },
};

const startOptions = ["Services", "Products", "Get a quote", "Turnaround time", "Talk to our team"];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: greeting }]);
  const [options, setOptions] = useState(startOptions);
  const [link, setLink] = useState<Topic["link"]>();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, open]);
  function choose(key: string) {
    const topic = topics[key];
    if (!topic) return;
    setMessages((prev) => [...prev, { role: "user", text: topic.label }, { role: "assistant", text: topic.reply }]);
    setOptions(topic.next);
    setLink(topic.link);
  }
  function restart() {
    setMessages([{ role: "assistant", text: greeting }]);
    setOptions(startOptions);
    setLink(undefined);
  }
  return (
    <>
      <div className="floating-tools">
        <Button
          variant="hero"
          className="assistant-entry"
          aria-label="Open Imanet Assistant"
          title="Imanet Assistant"
          onClick={() => setOpen(!open)}
        >
          <Bot />
          <span className="assistant-label">Imanet Assistant</span>
          <span className="status-dot" />
        </Button>
        <Button asChild variant="whatsapp" className="float-whatsapp">
          <a href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
            <MessageCircle />
          </a>
        </Button>
      </div>
      {open && (
        <section className="chat-panel fade-in" aria-label="Imanet Assistant">
          <div className="chat-header">
            <Bot />
            <div>
              <h2>Imanet Assistant</h2>
              <p>Choose a topic to get started</p>
            </div>
            <Button size="icon" variant="ghost" className="chat-close" aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X />
            </Button>
          </div>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, i) => (
              <p className={`chat-bubble ${message.role === "user" ? "user" : ""}`} key={i}>
                {message.text}
              </p>
            ))}
            {link && (
              <Button asChild variant="default" size="sm" className="chat-link">
                <Link to={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </Button>
            )}
            <div ref={end} />
          </div>
          <div className="chat-options">
            {options.map((option) => (
              <Button key={option} variant="outline" onClick={() => choose(option)}>
                {option}
              </Button>
            ))}
            <Button variant="whatsapp" asChild>
              <a href={whatsapp(messages.map((m) => m.text).join("\n"))} target="_blank" rel="noreferrer">
                <MessageCircle />
                Continue on WhatsApp
              </a>
            </Button>
            {messages.length > 1 && (
              <Button variant="ghost" onClick={restart}>
                <RotateCcw />
                Start over
              </Button>
            )}
          </div>
        </section>
      )}
    </>
  );
}
