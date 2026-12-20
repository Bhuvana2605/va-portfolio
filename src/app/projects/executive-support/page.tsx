import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { Reveal } from "@/components/EditorialMotion";

export const metadata: Metadata = {
  title: "Executive Support & Business Administration Case Study",
  description:
    "Detailed virtual assistant case study for Studio North (simulated marketing agency), demonstrating Google Calendar management, Gmail inbox automation, Notion task databases, meeting documentation, weekly reporting and SOPs.",
};

export default function ExecutiveSupportCaseStudy() {
  const cs = portfolioConfig.caseStudies.executiveSupport;
  const { calendar, inbox, notion, meetings, reportingAndSops } = cs.screenshots;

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
                  Project 01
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

          {/* Honest Simulation Callout */}
          <div className="mt-10 flex items-start gap-3 border-l-2 border-[var(--color-sangria)] bg-[var(--color-blue-mist)]/70 px-5 py-4 text-xs sm:text-sm leading-relaxed text-[var(--color-coffee-bean)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--color-sangria)] mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-semibold">Independent Business Simulation:</strong>{" "}
              {cs.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Challenge & Solution Overview */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Business Challenge"
                title="Keeping leadership focused amid constant moving parts."
              />
              <ul className="mt-6 space-y-3 text-sm sm:text-base leading-relaxed text-[var(--color-coffee-bean)]">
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

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="h-full border border-[var(--color-whispy-blue)] bg-[var(--color-latte-pure)] p-7 sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-sangria)]">
                  Solution Overview
                </p>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[var(--color-deep-black)]">
                  One connected executive operating rhythm.
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--color-coffee-bean)]">
                  {cs.solutionSummary}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--color-coffee-bean)]/15 pt-5 text-xs font-medium text-[var(--color-coffee-bean)]">
                  <div>
                    <span className="text-[var(--color-sangria)] font-serif italic text-base">01</span>
                    <p className="mt-1">Time-blocked Google Calendar &amp; conflict resolution</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-sangria)] font-serif italic text-base">02</span>
                    <p className="mt-1">Labelled Gmail triage, filters &amp; response drafts</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-sangria)] font-serif italic text-base">03</span>
                    <p className="mt-1">Centralised Notion task &amp; approvals hub</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-sangria)] font-serif italic text-base">04</span>
                    <p className="mt-1">Meeting notes, weekly report &amp; 3 core SOPs</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 01. Executive Calendar Management */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="01 · Scheduling Systems"
              title="Executive Calendar Management"
              description="Structured weekly planning balancing recurring executive routines, client commitments, internal alignment, time blocking and protected founder focus time—including a documented conflict resolution exercise."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pb-8 mb-8 border-b border-[var(--color-coffee-bean)]/12 text-xs text-[var(--color-coffee-bean)]">
            {[
              "Recurring meetings",
              "Business appointments",
              "Protected focus blocks",
              "Meeting coordination",
              "Conflict resolution",
              "Colour categorisation",
            ].map((item) => (
              <div key={item} className="border-l-2 border-[var(--color-sangria)] pl-3 font-medium">
                {item}
              </div>
            ))}
          </div>

          <ScreenshotGallery primary={calendar} layout="featured-split" />
        </div>
      </section>

      {/* 02. Email & Inbox Management */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="02 · Communication Triage"
              title="Email & Inbox Management"
              description="A structured Gmail inbox built with eight custom business labels, automated filter rules, a four-level priority system, six reusable templates and prepared draft responses awaiting approval. Click any screenshot to inspect labels and rules up close."
            />
          </Reveal>

          <div className="mt-10">
            <ScreenshotGallery
              primary={inbox.slice(0, 2)}
              supporting={inbox.slice(2)}
              layout="two-col"
              supportingLabel="View urgent thread & prepared drafts screenshots"
            />
          </div>

          <div className="mt-8 border-t border-[var(--color-coffee-bean)]/15 pt-5 text-xs text-[var(--color-coffee-muted)]">
            <strong className="font-semibold text-[var(--color-coffee-bean)]">Privacy note:</strong>{" "}
            Additional template menu and inline reply screenshots were intentionally withheld from
            publication because they displayed a personal Gmail address in the compose bar. All
            published inbox screenshots contain only fictional Studio North communications.
          </div>
        </div>
      </section>

      {/* 03. Executive Task Management (Notion) */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="03 · Centralised Workspace"
              title="Executive Task Management in Notion"
              description="A single 13-task Notion database connected to five purpose-built views—All Tasks, Kanban Task Board, Founder Approvals, Follow-ups and Task Calendar—so ownership, pending sign-offs and deadlines remain visible without duplication."
            />
          </Reveal>

          <div className="mt-10">
            <ScreenshotGallery
              primary={notion.slice(0, 2)}
              supporting={notion.slice(2)}
              layout="two-col"
              supportingLabel="Explore Task Board, Founder Approvals, Follow-ups & Calendar views"
            />
          </div>
        </div>
      </section>

      {/* 04. Meeting & Administrative Documentation */}
      <section className="bg-[var(--color-cosmic-latte)] border-b border-[var(--color-coffee-bean)]/12">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="04 · Documentation & Governance"
              title="Meetings, Weekly Reports & Standard Operating Procedures"
              description="Two full meeting agenda and minutes sets (external client proposal and internal team planning), a weekly executive status report, three repeatable SOPs and organised Google Drive storage."
            />
          </Reveal>

          <div className="mt-12 space-y-14">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[var(--color-deep-black)] mb-6">
                Meeting Agendas &amp; Minutes
              </h3>
              <ScreenshotGallery
                primary={meetings.slice(0, 3)}
                supporting={meetings.slice(3)}
                layout="three-col"
                supportingLabel="View minutes, action items & internal team planning"
              />
            </div>

            <div className="pt-10 border-t border-[var(--color-coffee-bean)]/15">
              <h3 className="font-serif text-2xl font-medium text-[var(--color-deep-black)] mb-6">
                Weekly Executive Report, SOPs &amp; Drive Organisation
              </h3>
              <ScreenshotGallery
                primary={[
                  reportingAndSops[0],
                  reportingAndSops[4],
                  reportingAndSops[7],
                ]}
                supporting={reportingAndSops.filter((_, idx) => ![0, 4, 7].includes(idx))}
                layout="three-col"
                supportingLabel="View all report pages, SOP procedures & Drive folder"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Scope & Implementation Metrics */}
      <section className="bg-[var(--color-coffee-bean)] text-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            theme="dark"
            eyebrow="Project Scope"
            title="Implementation inventory — simulated workspace metrics."
            description="These figures document the scope of the completed simulation system, not live client outcomes."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {cs.scopeMetrics.map((metric) => (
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
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-cosmic-latte)]/70">
                    {metric.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Project Outcome */}
      <section className="bg-[var(--color-cosmic-latte)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Skills Demonstrated" title="Capabilities applied." />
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
        next={{
          label: "Next Case Study · 02",
          title: "Client Management & Administrative Operations",
          href: "/projects/client-management",
        }}
      />
    </>
  );
}
