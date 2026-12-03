import ClientSuccessSection from "@/components/home/ClientSuccessSection";
import ContactCTASection from "@/components/home/ContactCTASection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import ProcessSection from "@/components/home/ProcessSection";
import ResourcesComingSoon from "@/components/home/ResourcesComingSoon";
// import ResourcesSection from "@/components/home/ResourcesSection";
import ServiceSection from "@/components/home/ServiceSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050A18] text-white">
      <HeroSection />
      <ServiceSection />
      <ClientSuccessSection />
      <ProcessSection />
      {/* <ResourcesSection /> */}
      <ResourcesComingSoon />
      <FAQSection />
      <ContactCTASection />
    </main>
  );
}
