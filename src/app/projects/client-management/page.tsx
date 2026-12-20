import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { Reveal } from "@/components/EditorialMotion";

export const metadata: Metadata = {
  title: "Client Management & Administrative Operations Case Study",
  description:
    "Google Sheets and Google Forms client management case study for Studio North (simulated agency), covering client database, automated onboarding, deliverables tracking, invoice administration and live KPI dashboard.",
};

export default function ClientManagementCaseStudy() {
  const cs = portfolioConfig.caseStudies.clientManagement;
  const { dashboard, database, onboardingTracker, onboardingForms, deliverables, invoices } =
    cs.screenshots;

  return (
    <>
      {/* Project Header */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)] hover:text-[var(--color-deep-black)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Featured Projects
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="font-serif italic text-xl text-[var(--color-sangria)]">
                  Project 02
                </span>
                <span className="h-px w-8 bg-[var(--color-sangria)]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-coffee-muted)]">
                  {cs.category}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-deep-black)]">
                {cs.title}
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--color-coffee-muted)]">
                {cs.overview}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[var(--color-coffee-bean)]/18 pt-6 lg:pt-0 lg:pl-8 space-y-4 text-sm">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                  Role
                </p>
                <p className="mt-1 font-medium text-[var(--color-deep-black)]">{cs.role}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                  Project Context
                </p>
                <p className="mt-1 text-[var(--color-coffee-bean)]">{cs.context}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                  Tools Used
                </p>
                <p className="mt-1 font-medium text-[var(--color-coffee-bean)]">
                  {cs.tools.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-start gap-3 border-l-2 border-[var(--color-sangria)] bg-[var(--color-blue-mist)]/70 px-5 py-4 text-xs sm:text-sm leading-relaxed text-[var(--color-coffee-bean)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--color-sangria)] mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-semibold">Simulated Dataset Notice:</strong>{" "}
              {cs.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Business Challenge */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Business Challenge"
                title="Eliminating fragmented client records and manual reporting."
              />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ul className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[var(--color-coffee-bean)]">
                {cs.challenge.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-sangria)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Prominent Client Operations Dashboard */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Executive Overview"
              title="Client Operations Dashboard"
              description="The consolidated management sheet pulling real-time data from all four operational trackers into eight KPIs, four visual charts and an automated Items Requiring Attention panel."
            />
          </Reveal>

          <div className="mt-10">
            <ScreenshotGallery
              primary={[dashboard[0]]}
              supporting={[dashboard[1]]}
              layout="full"
              supportingLabel="Inspect dashboard with underlying summary helper tables"
            />
          </div>
        </div>
      </section>

      {/* Client Master Database */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="01 · Centralised Records"
              title="Client Master Database"
              description="A structured repository for 10 fictional client accounts capturing contact information, service packages, monthly retainers, contract dates, account managers, billing days and dropdown-validated statuses."
            />
          </Reveal>

          <div className="mt-10">
            <ScreenshotGallery primary={[database]} layout="full" />
          </div>
        </div>
      </section>

      {/* Client Onboarding System */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="02 · Standardised Intake"
              title="Client Onboarding System"
              description="A three-section Google Form connected directly to Google Sheets feeds a six-step checkbox onboarding tracker with automatic completion percentages, formula-driven statuses and clear next actions."
            />
          </Reveal>

          <div className="mt-10 space-y-12">
            <ScreenshotGallery primary={[onboardingTracker]} layout="full" />

            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--color-deep-black)] mb-6">
                Connected Google Forms Questionnaire (Sections 1–3)
              </h3>
              <ScreenshotGallery primary={onboardingForms} layout="three-col" />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Tracker & Invoice Tracker */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 space-y-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="03 · Execution Monitoring"
                title="Deliverables & Deadline Tracker"
                description="Tracks 18 simulated tasks across seven client accounts with VLOOKUP client names, ownership, approval stages, remaining-day math and automatic overdue alerts."
              />
            </Reveal>
            <div className="mt-10">
              <ScreenshotGallery primary={[deliverables]} layout="full" />
            </div>
          </div>

          <div className="pt-12 border-t border-[var(--color-coffee-bean)]/15">
            <Reveal>
              <SectionHeading
                eyebrow="04 · Financial Administration"
                title="Invoice & Payment Tracker"
                description="Monitors 13 fictional invoices across November and December 2026 billing cycles—automatically classifying Paid, Unpaid, Partially Paid and Overdue balances with days-overdue calculations."
              />
            </Reveal>
            <div className="mt-10">
              <ScreenshotGallery primary={[invoices]} layout="full" />
            </div>
          </div>
        </div>
      </section>

      {/* Simulated Dataset Metrics */}
      <section className="bg-[var(--color-coffee-bean)] text-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            theme="dark"
            eyebrow="Project Scope & Simulated Dataset"
            title="All figures represent fictional simulation data."
            description="Built and tested with sample updates to verify live formula updates across the workbook. These are not actual client retainers or real revenue."
          />

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {cs.simulatedMetrics.map((metric) => (
              <div
                key={metric.label}
                className="border-t border-[var(--color-whispy-blue)]/35 pt-4"
              >
                <p className="font-serif text-3xl sm:text-4xl font-medium text-[var(--color-cosmic-latte)]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--color-whispy-blue)]">
                  {metric.label}
                </p>
                {metric.note ? (
                  <p className="mt-1 text-xs text-[var(--color-cosmic-latte)]/70">
                    {metric.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-[var(--color-cosmic-latte)]/15">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)] mb-6">
              Simulated Financial Figures (Fictional Sample Data)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {cs.simulatedFinancials.map((item) => (
                <div
                  key={item.label}
                  className="bg-[var(--color-coffee-soft)] border border-[var(--color-cosmic-latte)]/12 p-5"
                >
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-[var(--color-cosmic-latte)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-whispy-blue)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[var(--color-cosmic-latte)]/70">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spreadsheet Automation Breakdown */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            eyebrow="Spreadsheet Automation"
            title="Formulas & data controls behind the system."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cs.automationFeatures.map((item) => (
              <div
                key={item.formula}
                className="border-t-2 border-[var(--color-sangria)] bg-[var(--color-latte-pure)] border-x border-b border-x-[var(--color-coffee-bean)]/10 border-b-[var(--color-coffee-bean)]/10 p-5"
              >
                <p className="font-mono text-xs font-bold tracking-wide text-[var(--color-sangria)]">
                  {item.formula}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-coffee-bean)]">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Outcome */}
      <section className="bg-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Skills Demonstrated" title="Operational strengths." />
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium text-[var(--color-coffee-bean)]">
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
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[var(--color-coffee-bean)]/15 pt-8 lg:pt-0 lg:pl-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-sangria)]">
                Project Outcome
              </p>
              <p className="mt-4 font-serif text-xl sm:text-2xl leading-relaxed text-[var(--color-deep-black)]">
                {cs.outcome}
              </p>
              <p className="mt-6 text-xs leading-relaxed text-[var(--color-coffee-muted)]">
                <strong className="font-semibold text-[var(--color-coffee-bean)]">Disclaimer:</strong>{" "}
                {cs.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyNav
        prev={{
          label: "Previous Case Study · 01",
          title: "Executive Support & Business Administration",
          href: "/projects/executive-support",
        }}
        next={{
          label: "Next Case Study · 03",
          title: "CatalystOps AI",
          href: "/projects/catalystops-ai",
        }}
      />
    </>
  );
}
