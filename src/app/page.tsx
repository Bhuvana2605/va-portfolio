import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Globe, MapPin } from "lucide-react";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";
import { Reveal } from "@/components/EditorialMotion";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const { profile, hero } = portfolioConfig;
  const hasProfileImage = !isPlaceholder(profile.profileImagePath);
  const hasResume = !isPlaceholder(profile.resumePath);

  return (
    <div className="bg-[var(--color-cosmic-latte)]">
      {/* 1. HERO SECTION */}
      <section className="border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="inline-block w-8 h-px bg-[var(--color-sangria)]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-sangria)]">
                  {hero.eyebrow}
                </span>
              </div>

              <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.35rem] font-medium leading-[1.04] tracking-[-0.025em] text-[var(--color-deep-black)]">
                {hero.headlineLine1}
                <br />
                <span className="italic font-normal text-[var(--color-sangria)]">
                  {hero.headlineLine2}
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.7] text-[var(--color-coffee-muted)]">
                {hero.introduction}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 bg-[var(--color-sangria)] px-6 py-3.5 text-sm font-semibold text-[var(--color-blush-ink)] hover:bg-[var(--color-sangria-deep)] transition-colors"
                >
                  {hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-[var(--color-coffee-bean)]/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-[var(--color-coffee-bean)] hover:bg-[var(--color-coffee-bean)] hover:text-[var(--color-cosmic-latte)] transition-colors"
                >
                  {hero.secondaryCta}
                </Link>

                {hasResume ? (
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--color-coffee-bean)] underline decoration-[var(--color-sangria)]/50 underline-offset-4 hover:text-[var(--color-sangria)] transition-colors"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {hero.resumeCta}
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--color-coffee-bean)] underline decoration-[var(--color-sangria)]/50 underline-offset-4 hover:text-[var(--color-sangria)] transition-colors"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {hero.resumeCta}
                  </Link>
                )}
              </div>

              <div className="mt-10 pt-6 border-t border-[var(--color-coffee-bean)]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide text-[var(--color-coffee-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-sangria)]" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-[var(--color-sangria)]" aria-hidden="true" />
                  Remote &amp; International Freelance
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Subtle duotone outline offset */}
                <div
                  className="absolute -bottom-3 -right-3 h-full w-full border border-[var(--color-vintage-wine)]/45"
                  aria-hidden="true"
                />

                {hasProfileImage ? (
                  <div className="relative border border-[var(--color-vintage-wine)] bg-[var(--color-vintage-wine)] p-2">
                    <Image
                      src={profile.profileImagePath}
                      alt={profile.profileImageAlt}
                      width={520}
                      height={620}
                      priority
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative bg-[var(--color-vintage-wine)] text-[var(--color-powder-blue)] p-8 sm:p-10 border border-[var(--color-vintage-wine)]">
                    <div className="flex items-start justify-between border-b border-[var(--color-powder-blue)]/25 pb-6">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-powder-blue)]">
                        Portfolio Dossier
                      </span>
                      <span className="font-serif italic text-sm text-[var(--color-powder-blue)]">
                        Ed. 2026
                      </span>
                    </div>

                    <div className="py-10 flex flex-col items-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center border border-[var(--color-powder-blue)]/45">
                        <span className="font-serif text-4xl italic font-medium tracking-[-0.02em] text-[var(--color-powder-blue)]">
                          {profile.initials}
                        </span>
                      </div>
                      <p className="mt-6 font-serif text-2xl font-medium tracking-[-0.01em] text-[var(--color-powder-blue)]">
                        {profile.name}
                      </p>
                      <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-[var(--color-powder-blue)]/85">
                        Executive &amp; Operations Support
                      </p>
                    </div>

                    <div className="border-t border-[var(--color-powder-blue)]/25 pt-5 space-y-2.5 text-xs text-[var(--color-powder-blue)]">
                      <div className="flex justify-between gap-4">
                        <span className="uppercase tracking-[0.14em] opacity-80">Focus</span>
                        <span className="text-right font-medium">EA · Ops · Client Mgmt · AI</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="uppercase tracking-[0.14em] opacity-80">Education</span>
                        <span className="text-right font-medium">
                          B.Tech CSE, {profile.education.graduationYear}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="uppercase tracking-[0.14em] opacity-80">Base</span>
                        <span className="text-right font-medium">{profile.location}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ToolsSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
