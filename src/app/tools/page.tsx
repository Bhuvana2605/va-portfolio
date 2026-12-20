import type { Metadata } from "next";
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
      <ToolsSection showBorderBottom={false} isPageHero />
      <ContactSection />
    </div>
  );
}
