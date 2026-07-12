import { Hero } from "@/components/hero/hero";
import { BasicDetails } from "@/components/basic-details/basic-details";
import { AIAssistantPanel } from "@/components/ai-assistant/ai-assistant-panel";
import { ProjectsSection } from "@/components/projects/projects-section";
import { SkillsConstellation } from "@/components/skills/skills-constellation";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { AchievementsSection } from "@/components/achievements/achievements-section";
import { ResearchSection } from "@/components/research/research-section";
import { ContactSection } from "@/components/contact/contact-section";
import { SectionDivider } from "@/components/animations/section-divider";

export default function HomePage() {
  return (
    <>
      <Hero />

      <SectionDivider />
      <BasicDetails />

      <SectionDivider />
      <AIAssistantPanel />

      <SectionDivider />
      <ProjectsSection />

      <SectionDivider />
      <SkillsConstellation />

      <SectionDivider />
      <ExperienceTimeline />

      <SectionDivider />
      <AchievementsSection />

      <SectionDivider />
      <ResearchSection />

      <SectionDivider />
      <ContactSection />
    </>
  );
}
