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
  ArrowRight
} from "lucide-react";

const WA_URL = "https://wa.me/971561104747?text=" + encodeURIComponent("Hi! 👋 I'd like to book a consultation at Territory — A Pet Clinic. Can you help me?");

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:py-40 bg-foreground overflow-hidden flex items-center min-h-[90vh]">
        <div className="absolute inset-0 z-0 bg-paw-pattern" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center mb-6">
                <span className="text-[#F0A500] uppercase tracking-widest text-sm font-bold">
                  Veterinary Care in Dubai
                </span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.1]">
                Your Pet Deserves the Best Care.
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Full-service veterinary hospital for small animals and exotic pets — in the heart of Jumeirah Village Circle.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-12">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="w-full rounded-full px-8 py-6 bg-primary hover:bg-primary/90 text-white font-medium text-lg border-2 border-primary">
                    Book a Consultation
                  </Button>
                </a>
                <Link href="/services" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full rounded-full px-8 py-6 bg-transparent hover:bg-white/10 text-white border-2 border-white/30 font-medium text-lg">
                    Our Services
                  </Button>
                </Link>
              </div>

              <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-[#F0A500] mr-3"></span>
                JVC, Dubai · Open Daily
              </div>
            </div>

            <div className="hidden lg:block relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://placehold.co/600x700/1A6FA0/E6F2FA?text=Territory" 
                alt="Veterinarian examining a dog at Territory Pet Clinic"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
              <div key={i} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary mb-4">
                  <item.icon size={24} />
                </div>
                <h3 className="font-bold text-card-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="Everything Your Pet Needs" 
            subtitle="From routine check-ups to complex surgeries — we handle it all."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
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
      <section className="py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="Why Pet Owners Choose Territory" 
            lightText
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12 border-t border-white/10 pt-12">
            <div>
              <h3 className="text-2xl font-serif mb-4 text-[#F0A500]">Exotic Pet Specialists</h3>
              <p className="text-white/80 leading-relaxed text-lg font-light">
                We treat rabbits, birds, reptiles, and other exotic animals alongside dogs and cats.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-4 text-[#F0A500]">House Calls in Dubai</h3>
              <p className="text-white/80 leading-relaxed text-lg font-light">
                We come to you when bringing your pet in is difficult. Available across Dubai.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-4 text-[#F0A500]">Modern Facilities</h3>
              <p className="text-white/80 leading-relaxed text-lg font-light">
                Fully equipped with digital X-ray, ultrasound, surgery suites, and an ICU.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle 
            title="What Pet Owners Say" 
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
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
