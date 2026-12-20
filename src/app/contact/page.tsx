import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bhuvana Sri Chikoti for remote Virtual Assistant, Executive Assistant, Administrative Support and Business Operations collaborations.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-vintage-wine)]">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <BackButton label="Back" fallbackHref="/" tone="dark" />
      </div>
      <ContactSection />
    </div>
  );
}
