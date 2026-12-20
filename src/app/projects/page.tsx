import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Executive Support & Business Administration, Client Management & Administrative Operations and CatalystOps AI case studies with real screenshots.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      <ProjectsSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
