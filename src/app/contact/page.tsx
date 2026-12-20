import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bhuvana Sri Chikoti for remote Virtual Assistant, Executive Assistant, Administrative Support and Business Operations collaborations.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-coffee-bean)]">
      <ContactSection />
    </div>
  );
}
