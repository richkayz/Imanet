import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Boxes,
  FileText,
  Grid2X2,
  Home,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation, whatsapp } from "@/lib/site-data";
import { Assistant } from "./assistant";
import logoAsset from "@/assets/brand/imanet-logo-clean.webp.asset.json";

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="IMANET Concepts home">
      <img src={logoAsset.url} alt="IMANET Concepts" className="brand-logo" width={1920} height={640} />
    </Link>
  );
}
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <div className="top-strip">
        <div className="container">
          <span>
            <MapPin />
            Proudly creating in Kampala, Uganda
          </span>
          <div className="flex gap-6">
            <span>
              <Mail />
              connect@imanetconcepts.com
            </span>
            <span>
              <Phone />
              +256 703 779 656
            </span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-main">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                data-active={pathname === item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Button asChild variant="outline" className="header-whatsapp">
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                <MessageCircle />
                WhatsApp
              </a>
            </Button>
            <Button asChild>
              <Link to="/quote">
                Get a quote
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu fade-in" aria-label="Mobile menu">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={pathname === item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild>
              <Link to="/quote" onClick={() => setMenuOpen(false)}>
                Request a quote
                <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="whatsapp">
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
          </nav>
        )}
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <span className="footer-kicker">Branding, print & production</span>
            <p>
              From a first impression to a lasting identity. Quality printing and thoughtful
              branding, made in Kampala.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              {navigation.slice(1, 5).map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Let’s work together</h3>
            <div className="footer-links">
              <Link to="/quote">Request a quote</Link>
              <Link to="/contact">Contact us</Link>
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="footer-contact">
            <h3>Find us in Kampala</h3>
            <div className="footer-links">
              <span className="flex items-center gap-2">
                <MapPin />
                Kampala, Uganda
              </span>
              <a href="tel:+256703779656">
                <Phone />
                +256 703 779 656
              </a>
              <a href="mailto:connect@imanetconcepts.com">
                <Mail />
                connect@imanetconcepts.com
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 IMANET Concepts. All rights reserved.</span>
          <span className="footer-bottom-note">Made with care. Printed with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
export function MobileNavigation() {
  const { pathname } = useLocation();
  const links = [
    { to: "/", label: "Home", icon: Home },
    { to: "/services", label: "Services", icon: Grid2X2 },
    { to: "/products", label: "Products", icon: Boxes },
    { to: "/quote", label: "Get a quote", icon: FileText },
    { to: "/contact", label: "Contact", icon: MessageCircle },
  ] as const;
  return (
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">
      {links.map((item) => (
        <Link key={item.to} to={item.to} data-active={pathname === item.to}>
          <item.icon />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
export function SiteTools() {
  return (
    <>
      <Assistant />
      <MobileNavigation />
    </>
  );
}
