import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_URL = "https://wa.me/971561104747?text=" + encodeURIComponent("Hi! 👋 I'd like to book a consultation at Territory — A Pet Clinic. Can you help me?");

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "SERVICES", href: "/services" },
    { label: "BLOG", href: "/blog" },
    { label: "ABOUT", href: "/about" },
    { label: "CONTACT", href: "/contact" },
  ];

  function handleNavClick() {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-sm py-3"
          : "bg-white/90 backdrop-blur-md py-4 md:py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={handleNavClick}>
            <div className="flex flex-col cursor-pointer">
              <span className="font-serif text-xl md:text-2xl tracking-tight text-primary leading-none">
                territory
              </span>
              <span className="font-sans text-[10px] md:text-xs text-muted-foreground tracking-widest mt-1">
                A PET CLINIC
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-primary ${
                    location === link.href
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white font-medium">
                Book a Consultation
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[57px] bg-white z-40 overflow-y-auto">
          <div className="flex flex-col p-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className={`text-base font-medium tracking-wide transition-colors py-4 border-b border-border last:border-0 min-h-[56px] flex items-center ${
                  location === link.href ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="w-full block" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full rounded-full py-6 bg-primary hover:bg-primary/90 text-white font-medium text-lg min-h-[56px]">
                  Book a Consultation
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
