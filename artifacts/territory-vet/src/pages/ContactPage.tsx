import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle } from "@/components/SectionTitle";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <section className="pt-28 md:pt-40 pb-16 md:pb-24 bg-background flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <SectionTitle 
            title="Get in Touch"
            subtitle="We're here for you and your pet — reach out any time."
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 md:mt-16 bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-sm border border-border">
            <div className="p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between">
              <div className="space-y-8 md:space-y-10">
                <div className="flex items-start">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0 mr-4 md:mr-6">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-card-foreground text-lg md:text-xl mb-2">Visit Us</h4>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                      Reef Residence, Shop 5, Street 5<br />
                      Al Barsha South Fourth, JVC<br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0 mr-4 md:mr-6">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-card-foreground text-lg md:text-xl mb-2">Call Us</h4>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-4">
                      <a href="tel:+971561104747" className="hover:text-primary transition-colors">+971 56 110 4747</a>
                    </p>
                    <div className="bg-[#F0A500]/10 border border-[#F0A500]/20 rounded-xl p-4">
                      <p className="text-sm font-medium text-card-foreground">
                        <span className="text-[#F0A500] font-bold">Note:</span> For urgent cases, call us directly. Our emergency line is always open.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0 mr-4 md:mr-6">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-card-foreground text-lg md:text-xl mb-2">Opening Hours</h4>
                    <ul className="text-muted-foreground text-base md:text-lg space-y-1">
                      <li>Saturday – Thursday: 9:00 AM – 9:00 PM</li>
                      <li>Friday: 10:00 AM – 6:00 PM</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 md:mt-12 pt-8 md:pt-10 border-t border-border">
                <a 
                  href="https://maps.google.com/maps?q=Territory+Pet+Clinic+JVC+Dubai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button className="w-full sm:w-auto rounded-full px-8 py-5 md:py-6 bg-primary hover:bg-primary/90 text-white font-medium text-base md:text-lg min-h-[52px]">
                    Get Directions
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="h-[280px] sm:h-[360px] lg:h-auto w-full bg-muted">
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
