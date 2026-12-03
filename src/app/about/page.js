import AboutFounder from "@/components/about/AboutFounder";
import AboutHero from "../../components/about/AboutHero";
import PhilosophySection from "@/components/about/PhilosophySection";
import ChallengeSection from "@/components/about/ChallengeSection";
import ContactCTASection from "@/components/home/ContactCTASection";
import TalentReadinessSection from "@/components/about/TalentReadinessSection";

export const metadata = {
  title: "About Us | Executive Search & Leadership Expertise",
  description:
    "Discover Credoe Talent Solutions, our leadership philosophy, founder's vision, and talent readiness approach to helping organizations identify exceptional executive talent.",
  alternates: {
    canonical: "https://www.credoetalent.com/about",
  },
  openGraph: {
    title: "About Credoe Talent Solutions | Leadership & Executive Search",
    description:
      "Learn about Credoe Talent Solutions, our leadership philosophy, executive search expertise, and approach to identifying exceptional talent.",
    url: "https://www.credoetalent.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutFounder />
      <PhilosophySection />
      <ChallengeSection />
      <TalentReadinessSection />
      <ContactCTASection />
    </main>
  );
}
