import type { Metadata } from "next";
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
      <AboutSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
