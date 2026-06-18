import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { SectionTitle } from "@/components/SectionTitle";
import { CTABanner } from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Heart,
  Building2,
  Car,
  Star,
  Stethoscope,
  Activity,
  Shield,
  Home,
  ScanLine,
  Zap,
  ArrowRight,
  ClipboardList,
  FlaskConical,
  Smile,
  Scissors,
} from "lucide-react";

const WA_URL = "https://wa.me/971561104747?text=" + encodeURIComponent("Hi! 👋 I'd like to book a consultation at Territory — A Pet Clinic. Can you help me?");

const serviceStrip = [
  { icon: ClipboardList, label: "Wellness Exams" },
  { icon: Shield, label: "Vaccinations & Preventive Care" },
  { icon: FlaskConical, label: "Diagnostics & Lab Work" },
  { icon: Smile, label: "Dental Care" },
  { icon: Scissors, label: "Grooming Services" },
  { icon: Activity, label: "Surgery & More" },
];

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-foreground overflow-hidden min-h-screen flex flex-col">
        <div className="absolute inset-0 z-0 bg-paw-pattern" />

        {/* Decorative circular badge — desktop only */}
        <div className="hidden lg:flex absolute top-28 right-10 z-20 w-24 h-24 items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 96 96" className="w-24 h-24 text-white/30 animate-spin" style={{ animationDuration: "20s" }}>
            <defs>
              <path id="circlePath" d="M 48,48 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
            </defs>
            <text fontSize="9" fill="currentColor" letterSpacing="3" fontFamily="Inter, sans-serif">
              <textPath href="#circlePath">COMPASSION · TRUST · CARE · </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white/30">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>
          </div>
        </div>

        {/* Main hero content — grows to fill, pb-28 reserves space for the absolute strip */}
        <div className="flex-1 flex items-center relative z-10 pt-24 pb-28">
          <div className="w-full px-6 md:px-12 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-0 items-end min-h-[50vh]">

              {/* LEFT: Text content */}
              <div className="flex flex-col justify-center text-center lg:text-left pb-12 lg:pb-20">

                {/* Info strip */}
                <div className="flex items-center gap-2 text-white/60 text-xs sm:text-sm font-sans mb-6 md:mb-8 justify-center lg:justify-start flex-wrap">
                  <span>Reef Residence – JVC, Dubai</span>
                  <span className="w-px h-4 bg-white/30" />
                  <a href="tel:+971561104747" className="hover:text-white/90 transition-colors">+971 56 110 4747</a>
                </div>

                {/* Headline */}
                <h1 className="font-serif leading-[1.05] mb-5 md:mb-6">
                  <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white">Expert Care.</span>
                  <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F0A500]">Happy Pets.</span>
                </h1>

                {/* Subheadline */}
                <p className="text-base md:text-lg text-white/70 mb-7 md:mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
                  Professional pet care in Dubai with a personal touch. Because they deserve the best.
                </p>

                {/* Mini trust icons */}
                <div className="flex items-center gap-5 sm:gap-8 mb-8 md:mb-10 justify-center lg:justify-start">
                  {[
                    { icon: Stethoscope, label: "Experienced Veterinarians" },
                    { icon: Heart, label: "Compassionate Care" },
                    { icon: Building2, label: "Modern Facilities" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex flex-col items-center gap-1.5">
                      <Icon size={20} className="text-white/60" />
                      <span className="text-xs text-white/60 font-sans text-center leading-tight max-w-[70px]">{label}</span>
                    </div>
                  ))}
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    <Button className="w-full rounded-full px-8 py-6 bg-primary hover:bg-primary/90 text-white font-medium text-lg">
                      Book a Consultation
                    </Button>
                  </a>
                  <Link href="/services" className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full rounded-full px-8 py-6 bg-transparent hover:bg-white/10 text-white border-2 border-white/30 font-medium text-lg">
                      Our Services
                    </Button>
                  </Link>
                </div>
              </div>

              {/* RIGHT: Dog image — bottom-aligned, flush */}
              <div className="hidden lg:flex items-end justify-center h-full relative overflow-hidden">
                <div className="relative flex items-end justify-center" style={{ maxHeight: "82vh" }}>
                  <img
                    src="/hero-dog.png"
                    alt="Happy dog at Territory Pet Clinic Dubai"
                    className="select-none block"
                    style={{
                      maxHeight: "82vh",
                      width: "auto",
                      filter: [
                        "brightness(0.88)",
                        "contrast(1.06)",
                        "saturate(0.78)",
                        "drop-shadow(0px 28px 48px rgba(10, 22, 60, 0.72))",
                        "drop-shadow(0px 8px 20px rgba(30, 60, 120, 0.35))",
                      ].join(" "),
                    }}
                  />
                  {/* Bottom fade — blends dog into hero bg */}
                  <div
                    className="absolute inset-x-0 bottom-0 pointer-events-none z-10"
                    style={{
                      height: "28%",
                      background: "linear-gradient(to top, hsl(220 52% 11%) 0%, transparent 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom services strip — absolutely pinned so it's always fully visible */}
        <div className="absolute bottom-14 left-4 right-4 md:left-8 md:right-8 z-20">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-full md:rounded-full rounded-2xl px-6 py-4 overflow-x-auto scrollbar-hide">
              <div className="flex items-center min-w-max md:min-w-0 md:justify-between gap-0">
                {serviceStrip.map(({ icon: Icon, label }, i) => (
                  <div key={label} className="flex items-center">
                    <div className="flex flex-col items-center gap-1 px-5 md:px-6">
                      <Icon size={16} className="text-white/90" />
                      <span className="text-xs text-white/80 font-sans whitespace-nowrap">{label}</span>
                    </div>
                    {i < serviceStrip.length - 1 && (
                      <div className="w-px h-8 bg-white/25 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-10 md:py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: Heart,
                title: "Small Animals & Exotics",
                desc: "Dogs, cats, rabbits, birds, reptiles and more"
              },
              {
                icon: Building2,
                title: "Full-Service Hospital",
                desc: "Surgery, ICU, diagnostics and boarding"
              },
              {
                icon: Car,
                title: "House Calls Available",
                desc: "Our vets come to you across Dubai"
              },
              {
                icon: Star,
                title: "Trusted by Dubai Pet Owners",
                desc: "Serving JVC and beyond"
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted flex items-center justify-center text-primary mb-3 md:mb-4">
                  <item.icon size={20} className="md:hidden" />
                  <item.icon size={24} className="hidden md:block" />
                </div>
                <h3 className="font-bold text-card-foreground text-sm md:text-base mb-1">{item.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="Everything Your Pet Needs" 
            subtitle="From routine check-ups to complex surgeries — we handle it all."
            centered
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
            <ServiceCard 
              icon={Stethoscope}
              title="Consultations"
              description="Expert veterinary consultations for every stage of your pet's life."
            />
            <ServiceCard 
              icon={Activity}
              title="Surgeries"
              description="Eye, orthopedic, dental, spay, neuter, C-section and more."
            />
            <ServiceCard 
              icon={Shield}
              title="Vaccinations"
              description="Protect your pet with up-to-date vaccines tailored to their needs."
            />
            <ServiceCard 
              icon={Home}
              title="House Calls"
              description="Can't make it in? Our vets come to you — anywhere in Dubai."
            />
            <ServiceCard 
              icon={ScanLine}
              title="X-Rays & Diagnostics"
              description="On-site imaging, blood work, urinalysis and full diagnostics."
            />
            <ServiceCard 
              icon={Zap}
              title="Emergency Care"
              description="24/7 emergency team and ICU ready when every second counts."
            />
          </div>
          
          <div className="text-center">
            <Link href="/services">
              <Button variant="link" className="text-primary font-bold text-lg inline-flex items-center hover:no-underline hover:text-primary/80 group">
                See All Services
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Territory Section */}
      <section className="py-16 md:py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="Why Pet Owners Choose Territory" 
            lightText
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-10 md:mt-12 border-t border-white/10 pt-10 md:pt-12">
            <div>
              <h3 className="text-xl md:text-2xl font-serif mb-3 md:mb-4 text-[#F0A500]">Exotic Pet Specialists</h3>
              <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
                We treat rabbits, birds, reptiles, and other exotic animals alongside dogs and cats.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-serif mb-3 md:mb-4 text-[#F0A500]">House Calls in Dubai</h3>
              <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
                We come to you when bringing your pet in is difficult. Available across Dubai.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-serif mb-3 md:mb-4 text-[#F0A500]">Modern Facilities</h3>
              <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
                Fully equipped with digital X-ray, ultrasound, surgery suites, and an ICU.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="What Pet Owners Say" 
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-10 md:mt-12">
            <TestimonialCard 
              quote="Territory took amazing care of our cat after an emergency. The team was calm, professional and so kind. We couldn't be more grateful."
              name="Sarah M."
              petType="Cat owner, JVC"
              stars={5}
            />
            <TestimonialCard 
              quote="They came to our home for our rabbit's check-up. I was amazed — professional, gentle, and thorough. Highly recommend."
              name="Khalid R."
              petType="Rabbit owner, Dubai Marina"
              stars={5}
            />
            <TestimonialCard 
              quote="Best vet clinic we've found in Dubai. They really take time to explain everything and the clinic is spotless."
              name="Priya N."
              petType="Dog owner, JLT"
              stars={5}
            />
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
}
