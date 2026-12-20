import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Info } from "lucide-react";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { Reveal } from "@/components/EditorialMotion";

export const metadata: Metadata = {
  title: "CatalystOps AI — Event Operations Platform Case Study",
  description:
    "CatalystOps AI is an AI-powered event operations, collaborative task management, reusable template library and partnership outreach platform inspired by real operations experience at DevCatalyst.",
};

export default function CatalystOpsCaseStudy() {
  const cs = portfolioConfig.caseStudies.catalystOps;
  const hasLiveUrl = !isPlaceholder(cs.liveUrl);

  // Only render optional screenshots that have actually been supplied
  const suppliedScreenshots = cs.optionalScreenshots.filter(
    (slot) => slot.src && !isPlaceholder(slot.src)
  );

  return (
    <>
      {/* Project Header */}
      <section className="bg-[var(--color-coffee-bean)] text-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)] hover:text-[var(--color-cosmic-latte)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Featured Projects
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="font-serif italic text-xl text-[var(--color-whispy-blue)]">
                  Project 03
                </span>
                <span className="h-px w-8 bg-[var(--color-whispy-blue)]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)]">
                  {cs.category}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.05] tracking-[-0.02em] text-[var(--color-cosmic-latte)]">
                CatalystOps{" "}
                <span className="italic font-normal text-[var(--color-whispy-blue)]">AI</span>
              </h1>
              <p className="mt-3 font-serif text-xl sm:text-2xl text-[var(--color-whispy-blue)]">
                {cs.subtitle}
              </p>
              <p className="mt-5 text-sm sm:text-base text-[var(--color-cosmic-latte)]/80">
                {cs.context}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              {hasLiveUrl ? (
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-powder-blue)] px-6 py-3.5 text-sm font-semibold text-[var(--color-vintage-wine)] hover:opacity-90 transition-opacity"
                >
                  Launch Live Application
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="inline-flex flex-col lg:items-end gap-2 border border-[var(--color-cosmic-latte)]/25 bg-[var(--color-coffee-soft)] px-5 py-4 text-left lg:text-right">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-whispy-blue)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Demo Link Pending
                  </span>
                  <p className="text-xs text-[var(--color-cosmic-latte)]/80 max-w-xs">
                    The deployed Vercel URL can be configured directly inside the central portfolio
                    config file.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 flex items-start gap-3 border-l-2 border-[var(--color-whispy-blue)] bg-[var(--color-coffee-soft)] px-5 py-4 text-xs sm:text-sm leading-relaxed text-[var(--color-cosmic-latte)]/90">
            <Info className="h-4 w-4 shrink-0 text-[var(--color-whispy-blue)] mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[var(--color-cosmic-latte)]">
                Portfolio Disclosure:
              </strong>{" "}
              {cs.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Business Problem */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow="Business Problem" title="Bringing scattered workflows together." />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <p className="font-serif text-xl sm:text-2xl leading-relaxed text-[var(--color-deep-black)]">
                {cs.businessProblem}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Solution Modules */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Solution Architecture"
              title="Six coordinated operational modules."
              description="Centralising planning records, tasks, repeatable checklists, partner outreach, schedules and AI-assisted preparation into one focused workspace."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {cs.modules.map((mod, idx) => (
              <Reveal key={mod.index} delay={idx * 0.04}>
                <div className="border-t-2 border-[var(--color-sangria)] pt-5">
                  <span className="font-serif italic text-xl text-[var(--color-sangria)]">
                    {mod.index}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--color-deep-black)]">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-coffee-bean)]">
                    {mod.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Operational Templates */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Process Reuse"
              title="Reusable Operational Templates"
              description="Developed around real event operations workflows—demonstrating how static checklists and documents can be transformed into repeatable digital templates without exposing confidential originals."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cs.reusableTemplates.map((tpl) => (
              <div
                key={tpl.name}
                className="border border-[var(--color-coffee-bean)]/15 bg-[var(--color-latte-pure)] p-6"
              >
                <h3 className="font-serif text-xl font-medium text-[var(--color-deep-black)]">
                  {tpl.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-coffee-muted)]">
                  {tpl.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Screenshots — Automatically Hidden When Empty */}
      {suppliedScreenshots.length > 0 ? (
        <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <SectionHeading
              eyebrow="Application Views"
              title="Inside CatalystOps AI."
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {suppliedScreenshots.map((slot) => (
                <figure key={slot.id} className="space-y-3">
                  <div className="overflow-hidden border border-[var(--color-coffee-bean)]/18 bg-white">
                    <Image
                      src={slot.src}
                      alt={slot.alt}
                      width={slot.width ?? 1440}
                      height={slot.height ?? 900}
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption>
                    <h4 className="font-serif text-lg font-medium text-[var(--color-deep-black)]">
                      {slot.label}
                    </h4>
                    <p className="text-sm text-[var(--color-coffee-muted)]">{slot.description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Prominent Live Application Section */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="border border-[var(--color-coffee-bean)]/18 bg-[var(--color-coffee-bean)] text-[var(--color-cosmic-latte)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)]">
                Live Demonstration
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium">
                Experience CatalystOps AI
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-whispy-blue)]">
                Explore the deployed application to see how event planning, task management,
                operational templates and partnership coordination can be managed through a single
                workspace.
              </p>
            </div>

            <div className="shrink-0">
              {hasLiveUrl ? (
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-powder-blue)] px-6 py-4 text-sm font-semibold text-[var(--color-vintage-wine)] hover:opacity-90 transition-opacity"
                >
                  Launch Live Application
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="border border-[var(--color-cosmic-latte)]/30 bg-[var(--color-coffee-soft)] px-6 py-4 text-center">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-whispy-blue)]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Deployment Link Unavailable
                  </span>
                  <p className="mt-1.5 text-xs text-[var(--color-cosmic-latte)]/75">
                    Add your live Vercel URL in configuration to enable this button.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Demonstrated */}
      <section className="bg-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Skills Demonstrated" title="From operations to product." />
            </div>
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm sm:text-base font-medium text-[var(--color-coffee-bean)]">
                {cs.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-sangria)]"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 pt-6 border-t border-[var(--color-coffee-bean)]/12 text-xs leading-relaxed text-[var(--color-coffee-muted)]">
                <strong className="font-semibold text-[var(--color-coffee-bean)]">Disclaimer:</strong>{" "}
                {cs.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyNav
        prev={{
          label: "Previous Case Study · 02",
          title: "Client Management & Administrative Operations",
          href: "/projects/client-management",
        }}
      />
    </>
  );
}
