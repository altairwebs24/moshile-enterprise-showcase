import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business, media, serviceAreas } from "@/data/moshile";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Materials & Supply", to: "/materials" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="shell-wrap site-header-inner">
          <Link to="/" className="site-brand" aria-label="Moshile Enterprises home">
            <img src={media.logo} alt="Moshile Enterprises Construction & Supply" />
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>

          <nav
            className={menuOpen ? "site-nav is-open" : "site-nav"}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="site-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="sm" className="site-call-button">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              <span>Call for a quote</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="shell-wrap footer-grid">
          <div className="footer-intro">
            <Link to="/" className="footer-brand" aria-label="Moshile Enterprises home">
              <img src={media.logo} alt="" />
              <span>Construction &amp; Supply</span>
            </Link>
            <p>Building, renovations, maintenance, and supplies across Pretoria and beyond.</p>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h2>Get in touch</h2>
            <a href={business.phoneHref}>{business.phone}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <span>{business.location}</span>
          </div>

          <div className="footer-bottom">
            <span>© {business.name}</span>
            <span className="footer-area-list">{serviceAreas.slice(0, 4).join(" · ")}</span>
            <a href={business.website} target="_blank" rel="noreferrer">
              moshileenterprises.co.za
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}