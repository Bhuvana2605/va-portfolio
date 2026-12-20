import type { Metadata } from "next";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Relevant operations, community management, team coordination and multi-brand administrative support experience.",
};

export default function ExperiencePage() {
  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      <ExperienceSection isPageHero />
      <ContactSection />
    </div>
  );
}
