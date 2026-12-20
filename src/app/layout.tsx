import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { portfolioConfig } from "@/data/portfolio";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#3F1521",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.siteUrl),
  title: {
    default:
      "Bhuvana Sri Chikoti | AI-Powered Virtual Assistant & Business Operations Specialist",
    template: "%s | Bhuvana Sri Chikoti",
  },
  description:
    "Remote Virtual Assistant, Executive Assistant and Business Operations Specialist helping founders and growing teams streamline executive support, client management and AI-assisted workflows.",
  keywords: [
    "Virtual Assistant",
    "Executive Virtual Assistant",
    "Remote Virtual Assistant",
    "Administrative Support",
    "Business Operations Specialist",
    "AI Virtual Assistant",
    "Client Management",
    "Executive Support",
    "Operations Assistant",
    "Workflow Automation",
    "Bhuvana Sri Chikoti",
  ],
  authors: [{ name: portfolioConfig.profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioConfig.siteUrl,
    siteName: portfolioConfig.profile.name,
    title:
      "Bhuvana Sri Chikoti | AI-Powered Virtual Assistant & Business Operations Specialist",
    description:
      "Executive support, client operations, SOP documentation and AI-assisted workflows — demonstrated through detailed case studies and a live operations platform.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Bhuvana Sri Chikoti | AI-Powered Virtual Assistant & Business Operations Specialist",
    description:
      "Executive support, client management and AI-enabled business operations portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[var(--color-cosmic-latte)] text-[var(--color-deep-black)] min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
