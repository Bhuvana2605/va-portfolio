import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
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
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" />
      </div>
      <ExperienceSection isPageHero />
      <ContactSection />
    </div>
  );
}
