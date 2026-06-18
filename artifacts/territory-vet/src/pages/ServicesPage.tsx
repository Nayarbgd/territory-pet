import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTABanner } from "@/components/CTABanner";
import { SectionTitle } from "@/components/SectionTitle";

export default function ServicesPage() {
  const services = [
    {
      id: "consultations",
      title: "Consultations",
      desc: "Expert veterinary consultations tailored to every pet. Whether it's a routine wellness check or a complex health concern, our team of highly skilled vets listens carefully and provides thorough, personalised care. Every pet is a unique member of your family — and we treat them that way."
    },
    {
      id: "surgeries",
      title: "Pet Surgeries",
      desc: "We perform a wide range of surgical procedures including eye surgery, bone fractures, castration, spay surgery, C-section, amputation, orthopedic surgeries, cherry eye, entropion and ectropion correction, cataract surgery, cryptorchidism, ear hematoma, and exploratory surgery. Every procedure is performed with the highest safety standards."
    },
    {
      id: "vaccinations",
      title: "Vaccinations",
      desc: "Vaccinations are one of the most important things you can do for your pet. Our vets will assess your pet's lifestyle and health to recommend a tailored vaccination schedule — protecting them from dangerous and preventable diseases."
    },
    {
      id: "house-calls",
      title: "House Calls",
      desc: "We understand that transporting a pet isn't always easy. Our vets are available to visit you at home across Dubai — providing the same quality of care in a familiar, stress-free environment for your pet."
    },
    {
      id: "diagnostics",
      title: "X-Rays & Diagnostics",
      desc: "Our clinic is equipped with digital X-ray, ultrasound imaging, blood work analysis, urinalysis, and stool culture testing. Fast, accurate diagnostics mean faster answers and better care for your pet."
    },
    {
      id: "hospitalization",
      title: "Hospitalization",
      desc: "When your pet needs extended monitoring or treatment, our in-patient hospitalization unit provides continuous care in a calm, safe environment. Our team monitors vitals, administers treatment, and keeps you updated throughout."
    },
    {
      id: "emergency",
      title: "Emergency Care",
      desc: "Emergencies don't wait — and neither do we. Our dedicated emergency team and fully equipped ICU are ready to handle accidents, toxic ingestion, breathing difficulties, and all critical situations around the clock."
    },
    {
      id: "parasite-control",
      title: "Flea & Tick Control",
      desc: "We offer comprehensive flea and tick control programs to protect your pets year-round — treating both the animal and advising on home environment management."
    },
    {
      id: "travel",
      title: "Microchipping & Travel Certificates",
      desc: "We offer microchip implantation and official travel certificates so your pet can travel safely and legally. Required documentation for UAE travel and international relocation handled in-clinic."
    },
    {
      id: "boarding",
      title: "Pet Hotel (Boarding)",
      desc: "Safe, comfortable boarding for your pet when you're away. Our pet hotel provides attentive care, regular feeding, and daily interaction in a clean, supervised environment."
    }
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <SectionTitle 
            eyebrow="Our Services"
            title="Comprehensive Care for Every Animal"
            subtitle="From routine wellness to complex surgery — all under one roof in JVC, Dubai."
            centered
          />
        </div>
      </section>

      {/* Services List */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="space-y-0">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                className={`flex flex-col md:flex-row ${
                  index % 2 !== 0 ? "md:flex-row-reverse" : ""
                } border-b border-border last:border-0`}
              >
                <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                  <div className="text-[#F0A500] font-mono text-sm font-bold mb-4 tracking-widest">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-card-foreground mb-6">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed font-light">
                    {service.desc}
                  </p>
                </div>
                <div className="md:w-1/2 bg-muted hidden md:flex items-center justify-center p-12">
                   {/* Abstract representation of the service instead of actual photos for this build */}
                   <div className="w-full h-full min-h-[300px] rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 relative overflow-hidden">
                      <div className="absolute inset-0 bg-paw-pattern opacity-30"></div>
                      <span className="font-serif text-primary/20 text-8xl font-bold tracking-tighter">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
}
