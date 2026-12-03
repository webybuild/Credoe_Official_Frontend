import ClientSuccessSection from "@/components/home/ClientSuccessSection";
import ContactCTASection from "@/components/home/ContactCTASection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import ProcessSection from "@/components/home/ProcessSection";
import ResourcesComingSoon from "@/components/home/ResourcesComingSoon";
// import ResourcesSection from "@/components/home/ResourcesSection";
import ServiceSection from "@/components/home/ServiceSection";

export const metadata = {
  title: "Executive Search & Leadership Recruitment | Credoe Talent",
  description:
    "Find exceptional executive and leadership talent with Credoe Talent Solutions. We provide strategic executive search, leadership recruitment, and talent assessment solutions for growing organizations.",
  alternates: {
    canonical: "https://www.credoetalent.com/",
  },
  openGraph: {
    title: "Executive Search & Leadership Recruitment | Credoe Talent",
    description:
      "Strategic executive search, leadership recruitment, and talent assessment solutions to help organizations find exceptional leaders.",
    url: "https://www.credoetalent.com/",
    type: "website",
  },
};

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
