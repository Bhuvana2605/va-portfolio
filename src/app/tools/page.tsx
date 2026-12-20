import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Tools & Skills",
  description:
    "Executive productivity, operations & project management, AI automation and content communication tools organised by business workflow.",
};

export default function ToolsPage() {
  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" />
      </div>
      <ToolsSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
