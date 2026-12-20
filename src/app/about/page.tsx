import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Bhuvana Sri Chikoti — a Computer Science graduate combining organisational clarity, operations experience and AI-assisted workflows.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" />
      </div>
      <AboutSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
