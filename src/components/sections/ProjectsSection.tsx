import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/EditorialMotion";

interface ProjectsSectionProps {
  showBorderBottom?: boolean;
  isPageHero?: boolean;
}

export function ProjectsSection({
  showBorderBottom = true,
  isPageHero = false,
}: ProjectsSectionProps) {
  const [project01, project02, project03] = portfolioConfig.featuredProjects;
  const hasCatalystLiveUrl = !isPlaceholder(project03.liveUrl);

  return (
    <section
      className={`bg-[var(--color-cosmic-latte)] ${
        showBorderBottom ? "border-b border-[var(--color-coffee-bean)]/12" : ""
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isPageHero ? "pt-14 pb-20 sm:pt-20 sm:pb-24" : "py-20 sm:py-24"
        }`}
      >
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Real systems, real screenshots and a deployed operations platform."
            description="Explore how I structure executive schedules, client administration workbooks and AI-assisted event operations. Click into any project for the full walkthrough and verified documentation."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-[var(--color-coffee-bean)]/15 border-t border-[var(--color-coffee-bean)]/15">
          {/* PROJECT 01 — Asymmetric Executive Support Entry */}
          <Reveal className="py-14 lg:py-16">
            <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <Link
                  href={project01.href}
                  className="group block overflow-hidden border border-[var(--color-vintage-wine)]/35 bg-[var(--color-powder-blue)] transition-colors hover:border-[var(--color-vintage-wine)]"
                >
                  <div className="flex items-center justify-between border-b border-[var(--color-vintage-wine)]/20 bg-[var(--color-vintage-wine)] px-3.5 py-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-powder-blue)]">
                      Google Calendar · Weekly Executive Schedule
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-powder-blue)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <Image
                    src={project01.previewImage!.src}
                    alt={project01.previewImage!.alt}
                    width={project01.previewImage!.width}
                    height={project01.previewImage!.height}
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="w-full h-auto block"
                  />
                </Link>

                {project01.secondaryPreviewImage ? (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <Link
                      href={project01.href}
                      className="sm:col-span-8 block overflow-hidden border border-[var(--color-vintage-wine)]/35 bg-[var(--color-powder-blue)] transition-colors hover:border-[var(--color-vintage-wine)]"
                    >
                      <Image
                        src={project01.secondaryPreviewImage.src}
                        alt={project01.secondaryPreviewImage.alt}
                        width={project01.secondaryPreviewImage.width}
                        height={project01.secondaryPreviewImage.height}
                        sizes="(max-width: 640px) 100vw, 420px"
                        className="w-full h-auto block"
                      />
                    </Link>
                    <div className="sm:col-span-4 text-xs leading-relaxed text-[var(--color-coffee-bean)] border-l-2 border-[var(--color-sage-deep)] pl-3.5">
                      <p className="font-semibold uppercase tracking-[0.12em] text-[var(--color-sangria)]">
                        Inside This System
                      </p>
                      <p className="mt-1 text-[var(--color-coffee-muted)]">
                        Calendar, Gmail triage, 13-task Notion workspace, meeting minutes,
                        weekly report &amp; 3 documented SOPs.
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-coffee-bean)]/12 pb-3">
                  <span className="font-serif italic text-3xl text-[var(--color-sangria)]">
                    {project01.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-coffee-muted)] text-right">
                    {project01.type}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium leading-[1.15] text-[var(--color-deep-black)]">
                  {project01.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--color-coffee-muted)]">
                  {project01.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[var(--color-coffee-bean)]">
                  {project01.capabilities.slice(0, 6).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-sangria)]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-4 border-t border-[var(--color-coffee-bean)]/12 text-xs font-medium text-[var(--color-coffee-muted)]">
                  {project01.tools.join(" · ")}
                </p>

                <div className="mt-7">
                  <Link
                    href={project01.href}
                    className="inline-flex items-center gap-2 bg-[var(--color-sangria)] px-5 py-3 text-sm font-semibold text-[var(--color-blush-ink)] hover:bg-[var(--color-sangria-deep)] transition-colors"
                  >
                    View Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 02 — Flipped Client Operations Entry */}
          <Reveal className="py-14 lg:py-16">
            <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-coffee-bean)]/12 pb-3">
                  <span className="font-serif italic text-3xl text-[var(--color-sangria)]">
                    {project02.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-coffee-muted)] text-right">
                    {project02.type}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium leading-[1.15] text-[var(--color-deep-black)]">
                  {project02.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--color-coffee-muted)]">
                  {project02.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[var(--color-coffee-bean)]">
                  {project02.capabilities.slice(0, 6).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-sangria)]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-4 border-t border-[var(--color-coffee-bean)]/12 text-xs font-medium text-[var(--color-coffee-muted)]">
                  {project02.tools.join(" · ")}
                </p>

                <div className="mt-7">
                  <Link
                    href={project02.href}
                    className="inline-flex items-center gap-2 bg-[var(--color-vintage-wine)] px-5 py-3 text-sm font-semibold text-[var(--color-powder-blue)] hover:bg-[var(--color-sangria-deep)] transition-colors"
                  >
                    View Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <Link
                  href={project02.href}
                  className="group block w-full overflow-hidden border border-[var(--color-vintage-wine)]/35 bg-[var(--color-powder-blue)] transition-colors hover:border-[var(--color-vintage-wine)]"
                >
                  <div className="flex items-center justify-between border-b border-[var(--color-vintage-wine)]/20 bg-[var(--color-vintage-wine)] px-3.5 py-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-powder-blue)]">
                      Google Sheets · Client Operations Dashboard (Simulated Data)
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-powder-blue)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <Image
                    src={project02.previewImage!.src}
                    alt={project02.previewImage!.alt}
                    width={project02.previewImage!.width}
                    height={project02.previewImage!.height}
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="w-full h-auto block"
                  />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 03 — CatalystOps AI Featured Plate */}
          <Reveal className="pt-14 lg:pt-16">
            <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="relative">
                  <div
                    className="absolute -bottom-2.5 -left-2.5 h-full w-full border border-[var(--color-vintage-wine)]/45"
                    aria-hidden="true"
                  />
                  <div className="relative bg-[var(--color-vintage-wine)] text-[var(--color-powder-blue)] p-8 sm:p-10 border border-[var(--color-vintage-wine)]">
                    {project03.optionalPreviewImage &&
                    !isPlaceholder(project03.optionalPreviewImage) ? (
                      <div className="overflow-hidden border border-[var(--color-powder-blue)]/30">
                        <Image
                          src={project03.optionalPreviewImage}
                          alt="CatalystOps AI application preview"
                          width={1200}
                          height={720}
                          className="w-full h-auto block"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between border-b border-[var(--color-powder-blue)]/25 pb-4">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-powder-blue)]">
                            Live Deployed Application
                          </span>
                          <span
                            className="h-2.5 w-2.5 rounded-full bg-[var(--color-powder-blue)]"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="py-10">
                          <p className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] leading-none text-[var(--color-powder-blue)]">
                            CatalystOps
                            <span className="italic opacity-85"> AI</span>
                          </p>
                          <p className="mt-4 text-sm leading-relaxed text-[var(--color-powder-blue)]/90 max-w-md">
                            Event records, collaborative tasks, reusable operational templates,
                            partnership outreach and scheduling—centralised into one AI-assisted
                            workspace.
                          </p>

                          <div className="mt-7 grid grid-cols-2 gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-powder-blue)]">
                            <span className="border-t border-[var(--color-powder-blue)]/25 pt-2">
                              Event Dashboard
                            </span>
                            <span className="border-t border-[var(--color-powder-blue)]/25 pt-2">
                              Task Tracker
                            </span>
                            <span className="border-t border-[var(--color-powder-blue)]/25 pt-2">
                              Template Library
                            </span>
                            <span className="border-t border-[var(--color-powder-blue)]/25 pt-2">
                              Outreach CRM
                            </span>
                          </div>
                        </div>

                        <div className="border-t border-[var(--color-powder-blue)]/25 pt-4 text-xs font-medium text-[var(--color-powder-blue)]/85">
                          Inspired by real operations experience at DevCatalyst
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-coffee-bean)]/12 pb-3">
                  <span className="font-serif italic text-3xl text-[var(--color-sangria)]">
                    {project03.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-coffee-muted)] text-right">
                    {project03.type}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-medium leading-[1.12] text-[var(--color-deep-black)]">
                  {project03.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--color-coffee-muted)]">
                  {project03.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[var(--color-coffee-bean)]">
                  {project03.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-sangria)]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {hasCatalystLiveUrl ? (
                    <a
                      href={project03.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[var(--color-sangria)] px-5 py-3 text-sm font-semibold text-[var(--color-blush-ink)] hover:bg-[var(--color-sangria-deep)] transition-colors"
                    >
                      Try Live Application
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  <Link
                    href={project03.href}
                    className="inline-flex items-center gap-2 border border-[var(--color-coffee-bean)]/30 px-5 py-3 text-sm font-semibold text-[var(--color-coffee-bean)] hover:bg-[var(--color-coffee-bean)] hover:text-[var(--color-cosmic-latte)] transition-colors"
                  >
                    View Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
