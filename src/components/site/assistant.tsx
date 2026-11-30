import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsapp } from "@/lib/site-data";

type Message = { role: "assistant" | "user"; text: string };
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [collectingContact, setCollectingContact] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! Welcome to IMANET Concepts. I’m your printing assistant. What would you like to create today?",
    },
  ]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, open]);
  function send(text: string) {
    if (!text.trim()) return;
    const lower = text.toLowerCase();
    let reply =
      "We’d love to help with your project. Choose Services, Products or Get a quote below, or continue with our team on WhatsApp.";
    if (collectingContact) {
      reply =
        "Thank you! Your details are included in this demonstration conversation only. Use WhatsApp below to send your enquiry to our team.";
      setCollectingContact(false);
    } else if (/contact|call me/.test(lower)) {
      reply =
        "What is your name and preferred phone number? Please use sample details for this frontend demonstration.";
      setCollectingContact(true);
    } else if (/quote|quantity|cost|price/.test(lower))
      reply =
        "Let’s put your quote together. Tell us the product, quantity, size and preferred finish. You can also complete our Request a Quote page; pricing will be prepared in UGX by our team.";
    else if (/product|bag|menu|gift|box/.test(lower))
      reply =
        "Our catalogue includes branded paper bags, business stationery, restaurant menus, custom boxes and corporate gift sets. Which product are you interested in, and how many do you need?";
    else if (/service|print|branding/.test(lower))
      reply =
        "We offer commercial and digital printing, corporate branding, packaging, menus, stickers, signage, vehicle branding and promotional merchandise. Which service can I help you explore?";
    setMessages((previous) => [
      ...previous,
      { role: "user", text },
      { role: "assistant", text: reply },
    ]);
    setInput("");
  }
  return (
    <>
      <div className="floating-tools">
        <Button
          variant="hero"
          className="assistant-entry"
          aria-label="Open printing assistant"
          title="Printing assistant"
          onClick={() => setOpen(!open)}
        >
          <Bot />
          <span className="assistant-label">Ask IMANET Concepts</span>
          <span className="status-dot" />
        </Button>
        <Button asChild variant="whatsapp" className="float-whatsapp">
          <a
            href={whatsapp()}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <MessageCircle />
          </a>
        </Button>
      </div>
      {open && (
        <section className="chat-panel fade-in" aria-label="Printing assistant">
          <div className="chat-header">
            <Bot />
            <div>
              <h2>IMANET Concepts assistant</h2>
              <p>Your 24-hour printing receptionist</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="chat-close"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
            >
              <X />
            </Button>
          </div>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, i) => (
              <p className={`chat-bubble ${message.role === "user" ? "user" : ""}`} key={i}>
                {message.text}
              </p>
            ))}
            <div ref={end} />
          </div>
          <div className="chat-options">
            {["Services", "Products", "Get a quote", "Contact me"].map((option) => (
              <Button key={option} variant="outline" onClick={() => send(option)}>
                {option}
              </Button>
            ))}
            <Button variant="whatsapp" asChild>
              <a
                href={whatsapp(messages.map((m) => m.text).join("\n"))}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                WhatsApp handover
              </a>
            </Button>
          </div>
          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <input
              aria-label="Message to assistant"
              placeholder="Tell us about your project…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <Button size="icon" type="submit" aria-label="Send message" disabled={!input.trim()}>
              <Send />
            </Button>
          </form>
          <p className="chat-disclaimer">Frontend demonstration · No live AI or stored messages</p>
        </section>
      )}
    </>
  );
}
