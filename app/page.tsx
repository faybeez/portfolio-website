import { Hero } from "@/components/Hero";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ExperiencePreview } from "@/components/ExperiencePreview";
import { WritingPreview } from "@/components/WritingPreview";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjectsSection />
      <AboutSection />
      {/* <ExpertiseSection /> */}
      <ExperiencePreview />
      <WritingPreview />
      <ContactSection />
    </>
  );
}
