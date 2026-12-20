import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Executive & administrative support, client management, business operations, research & outreach, AI workflow automation and social media admin support.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" />
      </div>
      <ServicesSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
