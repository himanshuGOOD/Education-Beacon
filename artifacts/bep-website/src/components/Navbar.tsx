import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import logoPath from "@assets/logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Our Bahinis", href: "/students" },
  { label: "Our Story", href: "/team" },
  { label: "Get Involved", href: "/get-involved" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" data-testid="link-logo">
            <img src={logoPath} alt="Bahini Education Project" className="h-10 md:h-12 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href
                    ? "text-primary"
                    : scrolled
                    ? "text-foreground"
                    : "text-foreground/90"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              data-testid="nav-button-donate"
              className="bg-accent text-accent-foreground px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent/90 transition-colors shadow-sm"
            >
              Donate
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            className="md:hidden p-2 rounded-lg text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`block py-3 px-2 text-base font-medium rounded-lg transition-colors hover:bg-muted ${
                  location === link.href ? "text-primary bg-muted" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              data-testid="mobile-button-donate"
              className="block mt-3 bg-accent text-accent-foreground px-4 py-3 rounded-full text-base font-semibold text-center"
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
