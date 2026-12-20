import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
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
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" />
      </div>
      <ProjectsSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
