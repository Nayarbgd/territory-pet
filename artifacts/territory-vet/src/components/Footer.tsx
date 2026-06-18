import { Link } from "wouter";
import { Phone, Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2 flex flex-col items-start">
            <div className="flex flex-col mb-4">
              <span className="font-serif text-3xl tracking-tight text-white leading-none">
                territory
              </span>
              <span className="font-sans text-sm text-white/70 tracking-widest mt-1">
                A PET CLINIC
              </span>
            </div>
            <p className="text-white/80 max-w-sm mb-6 leading-relaxed">
              Full-service veterinary care · Jumeirah Village Circle, Dubai
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-xl text-white mb-2">Quick Links</h4>
            <Link href="/services" className="text-white/80 hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/blog" className="text-white/80 hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/about" className="text-white/80 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white/80 hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-xl text-white mb-2">Contact</h4>
            <a href="tel:+971561104747" className="flex items-center text-white/80 hover:text-white transition-colors">
              <Phone size={18} className="mr-3 text-primary" />
              +971 56 110 4747
            </a>
            <div className="flex items-start text-white/80">
              <MapPin size={18} className="mr-3 mt-1 shrink-0 text-primary" />
              <span>
                Reef Residence, Shop 5<br />
                Street 5, Al Barsha South Fourth<br />
                JVC, Dubai, UAE
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
          <p>© 2026 Territory — A Pet Clinic. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Clinical warmth, expert care.</p>
        </div>
      </div>
    </footer>
  );
}
