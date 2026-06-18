import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}

export function CTABanner({
  title = "Ready to give your pet the care they deserve?",
  subtitle = "Book a consultation or call us — we're here for you and your furry family.",
  buttonText = "Book a Consultation",
  buttonLink = "/contact"
}: CTABannerProps) {
  return (
    <section className="bg-primary text-white py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
          {title}
        </h2>
        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          {subtitle}
        </p>
        <Link href={buttonLink}>
          <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-10 py-7 text-lg font-semibold transition-transform hover:scale-105">
            {buttonText}
          </Button>
        </Link>
      </div>
    </section>
  );
}
