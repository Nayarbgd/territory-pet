import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle } from "@/components/SectionTitle";
import { Heart, Rabbit, Activity, ScanLine, Home, Building2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-28 md:pt-40 pb-12 md:pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <SectionTitle 
            eyebrow="About Territory"
            title="A Team That Truly Cares."
            centered
          />
        </div>
      </section>

      {/* Mission Block */}
      <section className="py-16 md:py-24 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight italic">
                "We're here to make the world a better place for your furry friends."
              </blockquote>
            </div>
            <div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6 font-light">
                Territory is a full-service veterinary hospital dedicated to comprehensive medical, surgical, and dental care for small animals and exotic pets. 
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                Located in Jumeirah Village Circle, Dubai, we combine clinical expertise with genuine warmth — because we believe great pet care starts with great relationships. Our team of experienced veterinarians and support staff are committed to providing the highest global standards of care, from your pet's first vaccine to their most complex surgery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-12 md:mb-16 text-card-foreground">What We Offer</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12">
            {[
              { icon: Heart, label: "Small Animals" },
              { icon: Rabbit, label: "Exotic Pets" },
              { icon: Activity, label: "Surgery" },
              { icon: ScanLine, label: "Diagnostics" },
              { icon: Home, label: "House Calls" },
              { icon: Building2, label: "Boarding" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4 md:mb-6 transition-transform group-hover:-translate-y-2 group-hover:shadow-md">
                  <item.icon size={28} strokeWidth={1.5} className="md:hidden" />
                  <item.icon size={36} strokeWidth={1.5} className="hidden md:block" />
                </div>
                <h3 className="font-bold text-card-foreground text-base md:text-xl">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            <div className="flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl mb-8 text-card-foreground">Location & Hours</h2>
              
              <div className="space-y-6 md:space-y-8">
                <div>
                  <h4 className="font-bold text-card-foreground uppercase tracking-widest text-sm mb-2 text-[#F0A500]">Address</h4>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    Reef Residence, Shop 5, Street 5<br />
                    Al Barsha South Fourth<br />
                    Jumeirah Village Circle, Dubai, UAE
                  </p>
                </div>
                
                <div>
                  <h4 className="font-bold text-card-foreground uppercase tracking-widest text-sm mb-2 text-[#F0A500]">Contact</h4>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    Phone: <a href="tel:+971561104747" className="text-primary hover:underline">+971 56 110 4747</a><br />
                    Website: territory-uae.com
                  </p>
                </div>
                
                <div>
                  <h4 className="font-bold text-card-foreground uppercase tracking-widest text-sm mb-2 text-[#F0A500]">Hours</h4>
                  <ul className="text-base md:text-lg text-muted-foreground space-y-2">
                    <li className="flex flex-col sm:flex-row sm:justify-between sm:max-w-xs gap-1">
                      <span>Saturday – Thursday:</span>
                      <span className="font-medium text-card-foreground">9:00 AM – 9:00 PM</span>
                    </li>
                    <li className="flex flex-col sm:flex-row sm:justify-between sm:max-w-xs gap-1">
                      <span>Friday:</span>
                      <span className="font-medium text-card-foreground">10:00 AM – 6:00 PM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-sm h-[280px] sm:h-[360px] lg:h-auto border border-border">
              <iframe 
                src="https://maps.google.com/maps?q=25.0500,55.2100&z=15&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: "280px", display: "block" }} 
                allowFullScreen 
                loading="lazy" 
                title="Territory Pet Clinic JVC Dubai" 
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
