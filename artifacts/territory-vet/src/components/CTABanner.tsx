import { Button } from "@/components/ui/button";

const WA_URL = "https://wa.me/971561104747?text=" + encodeURIComponent("Hi! 👋 I'd like to book a consultation at Territory — A Pet Clinic. Can you help me?");

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export function CTABanner({
  title = "Ready to give your pet the care they deserve?",
  subtitle = "Book a consultation or call us — we're here for you and your furry family.",
  buttonText = "Book a Consultation",
}: CTABannerProps) {
  return (
    <section className="bg-primary text-white py-16 md:py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5 md:mb-6 leading-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          {subtitle}
        </p>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer">
          <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-semibold transition-transform hover:scale-105 min-h-[56px]">
            {buttonText}
          </Button>
        </a>
      </div>
    </section>
  );
}
